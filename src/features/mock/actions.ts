"use server";

import { and, eq, inArray, isNull } from "drizzle-orm";
import { refresh } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";

import { getDb } from "@/db";
import { answers, attempts, mockRuns } from "@/db/schema";
import { examOf } from "@/features/settings/types";
import { markGroup } from "@/features/tests/marking";
import { PAPERS, versionOf } from "@/features/tests/mock";
import { getAttempt, getPaper, getTests } from "@/features/tests/queries";
import type { ExamSkill } from "@/features/tests/types";
import { requireUser } from "@/lib/auth/session";

import { getRun } from "./queries";
import { CAUSES } from "./types";

type User = Awaited<ReturnType<typeof requireUser>>;

/** Opens one paper of a run, under exam conditions. */
async function openPaper(user: User, run: { id: number; testId: string }, paper: ExamSkill): Promise<never> {
  const test = (await getTests()).find((one) => one.id === run.testId);
  if (!test) redirect("/mock");
  const exam = versionOf(test, paper, examOf(user.settings));
  const prompts = paper === "writing" ? (exam === "general" ? test.writingGeneral : test.writing) : paper === "speaking" ? test.speaking : null;
  const [row] = await getDb()
    .insert(attempts)
    .values({ userId: user.id, testId: test.id, paper, exam, mode: "test", prompts, runId: run.id })
    .returning({ id: attempts.id });
  redirect(`/attempts/${row!.id}`);
}

export async function startRun(form: FormData): Promise<void> {
  const user = await requireUser();
  const testId = z.string().min(1).max(60).parse(form.get("testId"));
  const test = (await getTests()).find((one) => one.id === testId && one.kind === "full");
  if (!test) redirect("/mock");
  const [run] = await getDb().insert(mockRuns).values({ userId: user.id, testId }).returning({ id: mockRuns.id, testId: mockRuns.testId });
  await openPaper(user, run!, "listening");
}

const runId = z.coerce.number().int().positive();

/** The next paper, or the one that was left open. */
export async function nextPaperOf(form: FormData): Promise<void> {
  const user = await requireUser();
  const run = await getRun(user.id, runId.parse(form.get("run")));
  if (!run) redirect("/mock");
  const next = PAPERS.find((paper) => !run.papers[paper]?.submittedAt);
  if (!next) redirect(`/mock/run/${run.id}`);
  const open = run.papers[next];
  if (open) redirect(`/attempts/${open.id}`);
  await openPaper(user, run, next);
}

/** Ends a run that will not be finished. Papers that were handed in stay, as single tests. */
export async function dropRun(form: FormData): Promise<void> {
  const user = await requireUser();
  const id = runId.parse(form.get("run"));
  await getDb().transaction(async (tx) => {
    await tx.delete(attempts).where(and(eq(attempts.runId, id), eq(attempts.userId, user.id), isNull(attempts.submittedAt)));
    await tx.delete(mockRuns).where(and(eq(mockRuns.id, id), eq(mockRuns.userId, user.id)));
  });
  redirect("/mock");
}

const secondInput = z.object({
  attempt: z.number().int().positive(),
  responses: z.record(z.string().regex(/^\d{1,2}$/), z.string().max(120)),
});

/** The second try at the lost questions: kept beside the first answer, and it never changes the score. */
export async function saveSecond(input: z.infer<typeof secondInput>): Promise<void> {
  const user = await requireUser();
  const { attempt: id, responses } = secondInput.parse(input);
  const attempt = await getAttempt(user.id, id);
  if (!attempt?.submittedAt) redirect("/tests");
  const db = getDb();
  const given = await db.select().from(answers).where(and(eq(answers.attemptId, id), eq(answers.correct, false)));
  const lost = new Map(given.map((answer) => [answer.questionId, answer]));
  const sections = await getPaper(db, attempt);
  const marks = sections.flatMap((section) =>
    section.groups.flatMap((group) => {
      const marked = markGroup(
        {
          type: group.type,
          questions: group.questions.map((question) => ({
            number: question.number,
            accepted: [...question.accepted, ...question.extraAccepted],
          })),
        },
        responses,
      );
      return group.questions.flatMap((question) => {
        const answer = lost.get(question.id);
        const mark = marked.get(question.number);
        return answer && mark ? [{ id: answer.id, second: mark.value, right: mark.correct }] : [];
      });
    }),
  );
  await db.transaction(async (tx) => {
    for (const mark of marks) await tx.update(answers).set({ second: mark.second, secondRight: mark.right }).where(eq(answers.id, mark.id));
  });
  redirect(`/attempts/${id}/result`);
}

const causeInput = z.object({
  attempt: z.coerce.number().int().positive(),
  question: z.string().min(1).max(80),
  cause: z.enum(CAUSES).nullable(),
});

/** Why a mark was lost. Chosen by the learner, one tap. */
export async function setCause(input: z.infer<typeof causeInput>): Promise<void> {
  const user = await requireUser();
  const { attempt, question, cause } = causeInput.parse(input);
  const mine = getDb().select({ id: attempts.id }).from(attempts).where(and(eq(attempts.id, attempt), eq(attempts.userId, user.id)));
  await getDb()
    .update(answers)
    .set({ cause })
    .where(and(inArray(answers.attemptId, mine), eq(answers.questionId, question), eq(answers.correct, false)));
  refresh();
}
