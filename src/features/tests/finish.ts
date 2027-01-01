import "server-only";

import { and, eq, inArray, sql } from "drizzle-orm";
import { z } from "zod";

import { getDb } from "@/db";
import type { Db } from "@/db/connect";
import {
  answers,
  attempts,
  bandTables,
  mistakes,
  questionGroups,
  questions,
  submissions,
  testSections,
  users,
} from "@/db/schema";
import { firstDue } from "@/features/mistakes/schedule";
import { tickTask } from "@/features/plan/tick";
import { getPrompts } from "@/features/prompts/queries";
import { wordsOf } from "@/features/scoring/rules";
import { appToday } from "@/lib/dates";

import { bandFor, type BandRow, trackFor } from "./bands";
import { canonical, isWritten, markGroup, markWritten } from "./marking";
import { getPaper } from "./queries";
import type { Exam, Paper } from "./types";

/** What the browser sends while a test is running and when it is handed in. */
export const progressInput = z.object({
  responses: z.record(z.string().regex(/^\d{1,2}$/), z.string().max(120)),
  partSeconds: z.record(z.string().regex(/^\d{1,2}$/), z.number().min(0).max(86_400)),
  revision: z.number().int().min(0).max(2_000_000_000),
});
export type Progress = z.infer<typeof progressInput>;

/** The same for Writing: the texts of the two tasks, by task number. */
export const essayInput = progressInput.extend({
  responses: z.record(z.string().regex(/^[12]$/), z.string().max(20_000)),
});

export const inputFor = (paper: Paper) => (paper === "writing" ? essayInput : progressInput);

/** The day of the plan that a whole test belongs to. */
export function dayOfTest(testId: string): number | null {
  const weekly = /^weekly-(\d+)$/.exec(testId)?.[1];
  if (weekly) return Number(weekly) * 7;
  return { "full-1": 28, "full-2": 56, "full-3": 84, "full-4": 90 }[testId] ?? null;
}

/** Only a whole paper of 40 questions has a band. */
function bandOf(rows: BandRow[], paper: Paper, exam: Exam, raw: number, max: number): number | null {
  if (max !== 40) return null;
  if (paper === "listening") return bandFor(rows, "listening", raw);
  if (paper === "reading") return bandFor(rows, exam === "general" ? "reading_general" : "reading_academic", raw);
  return null;
}

/** Marks a sitting. Handing it in twice changes nothing. Returns false when there is no such sitting. */
export async function finishAttempt(userId: number, id: number, sent: Progress): Promise<boolean> {
  return getDb().transaction(async (tx) => {
    const [attempt] = await tx
      .select()
      .from(attempts)
      .where(and(eq(attempts.id, id), eq(attempts.userId, userId)))
      .for("update");
    if (!attempt) return false;
    if (attempt.submittedAt) return true;
    if (attempt.paper === "writing" || attempt.paper === "speaking") {
      await handInWork(tx, attempt, sent);
      return true;
    }

    // An old tab may hand in less than another one has saved.
    const progress = sent.revision >= attempt.revision ? sent : attempt;
    const { responses, partSeconds } = progress;
    const sections = await getPaper(tx, attempt);
    const marked = sections.flatMap((section) =>
      section.groups.flatMap((group) => {
        const marks = markGroup(
          {
            type: group.type,
            questions: group.questions.map((question) => ({
              number: question.number,
              accepted: [...question.accepted, ...question.extraAccepted],
            })),
          },
          responses,
        );
        return group.questions.map((question) => ({ skill: section.skill, question, ...marks.get(question.number)! }));
      }),
    );
    if (marked.length === 0) throw new Error(`Attempt ${id} has no questions`);

    const raw = marked.filter((mark) => mark.correct).length;
    const max = marked.length;
    const rows = await tx.select().from(bandTables);

    await tx
      .insert(answers)
      .values(
        marked.map((mark) => ({
          attemptId: id,
          questionId: mark.question.id,
          value: mark.value,
          correct: mark.correct,
          reason: mark.reason,
        })),
      );
    await tx
      .update(attempts)
      .set({
        responses,
        partSeconds,
        revision: progress.revision,
        submittedAt: new Date(),
        raw,
        max,
        band: bandOf(rows, attempt.paper, attempt.exam, raw, max),
      })
      .where(eq(attempts.id, id));

    if (attempt.paper === "placement") {
      const placement = JSON.stringify({ track: trackFor(raw), placementRaw: raw });
      await tx
        .update(users)
        .set({ settings: sql`${users.settings} || ${placement}::jsonb` })
        .where(eq(users.id, userId));
      return true;
    }

    await tickTest(tx, attempt);

    // A blank is not a mistake to learn from: the result page shows those.
    const wrong = marked.filter((mark) => !mark.correct && mark.reason !== "blank");
    if (wrong.length > 0) {
      const dueOn = firstDue(appToday());
      await tx
        .insert(mistakes)
        .values(
          wrong.map((mark) => ({
            userId,
            questionId: mark.question.id,
            skill: mark.skill === "listening" ? ("listening" as const) : ("reading" as const),
            lastValue: mark.value,
            reason: mark.reason,
            dueOn,
          })),
        )
        .onConflictDoUpdate({
          target: [mistakes.userId, mistakes.questionId],
          set: {
            lastValue: sql`excluded.last_value`,
            reason: sql`excluded.reason`,
            step: 0,
            dueOn,
            timesWrong: sql`${mistakes.timesWrong} + 1`,
            fixedAt: null,
          },
        });
    }
    return true;
  });
}

type Tx = Parameters<Parameters<Db["transaction"]>[0]>[0];
type AttemptRow = typeof attempts.$inferSelect;

/** A whole paper under exam conditions is a task of its day: Weekly Test 3 belongs to Day 21. */
async function tickTest(tx: Tx, attempt: AttemptRow) {
  const day = dayOfTest(attempt.testId);
  if (day !== null && attempt.mode === "test" && !attempt.parts) {
    await tickTask(tx, attempt.userId, day, attempt.paper, true);
  }
}

/** Writing and Speaking are kept as they are. The scoring comes afterwards, and may take a minute. */
async function handInWork(tx: Tx, attempt: AttemptRow, sent: Progress) {
  const progress = sent.revision >= attempt.revision ? sent : attempt;
  const list = await getPrompts(tx, attempt.prompts ?? []);
  const base = { userId: attempt.userId, attemptId: attempt.id, state: "pending" as const };
  if (attempt.paper === "writing") {
    const rows = list.map((prompt) => {
      const text = progress.responses[prompt.part]?.trim() ?? "";
      return { ...base, skill: "writing" as const, promptId: prompt.id, text, wordCount: wordsOf(text).length };
    });
    await tx.insert(submissions).values(rows.map((row) => (row.text ? row : { ...row, state: "none" as const })));
  } else {
    await tx.insert(submissions).values({ ...base, skill: "speaking", text: "", wordCount: 0 });
  }
  await tx
    .update(attempts)
    .set({
      responses: progress.responses,
      partSeconds: progress.partSeconds,
      revision: progress.revision,
      submittedAt: new Date(),
    })
    .where(eq(attempts.id, attempt.id));
  await tickTest(tx, attempt);
}

/** "My answer is also right": adds or removes an accepted answer and marks every sitting again. */
export async function setAlsoRight(userId: number, questionId: string, value: string, right: boolean): Promise<void> {
  const same = canonical(value);
  if (!same) return;

  await getDb().transaction(async (tx) => {
    const [row] = await tx
      .select({ question: questions, type: questionGroups.type, skill: testSections.skill })
      .from(questions)
      .innerJoin(questionGroups, eq(questionGroups.id, questions.groupId))
      .innerJoin(testSections, eq(testSections.id, questionGroups.sectionId))
      .where(eq(questions.id, questionId))
      .for("update", { of: questions });
    if (!row || !isWritten(row.type)) return;

    const others = row.question.extraAccepted.filter((answer) => canonical(answer) !== same);
    const extraAccepted = right ? [...others, value.trim()] : others;
    await tx.update(questions).set({ extraAccepted }).where(eq(questions.id, questionId));

    const accepted = [...row.question.accepted, ...extraAccepted];
    const given = await tx
      .select({ id: answers.id, attemptId: answers.attemptId, value: answers.value, correct: answers.correct })
      .from(answers)
      .where(eq(answers.questionId, questionId));
    const changed = new Set<number>();
    for (const answer of given) {
      const mark = markWritten(answer.value, accepted);
      if (mark.correct === answer.correct) continue;
      changed.add(answer.attemptId);
      await tx.update(answers).set(mark).where(eq(answers.id, answer.id));
    }

    if (changed.size > 0) {
      const rows = await tx.select().from(bandTables);
      const totals = await tx
        .select({
          id: attempts.id,
          paper: attempts.paper,
          exam: attempts.exam,
          raw: sql<number>`(count(*) filter (where ${answers.correct}))::int`,
          max: sql<number>`count(*)::int`,
        })
        .from(attempts)
        .innerJoin(answers, eq(answers.attemptId, attempts.id))
        .where(inArray(attempts.id, [...changed]))
        .groupBy(attempts.id);
      for (const total of totals) {
        await tx
          .update(attempts)
          .set({ raw: total.raw, band: bandOf(rows, total.paper, total.exam, total.raw, total.max) })
          .where(eq(attempts.id, total.id));
      }
    }

    const mine = and(eq(mistakes.userId, userId), eq(mistakes.questionId, questionId));
    if (right) {
      const [mistake] = await tx.select().from(mistakes).where(mine);
      if (mistake && markWritten(mistake.lastValue, accepted).correct) await tx.delete(mistakes).where(mine);
    } else {
      await tx
        .insert(mistakes)
        .values({
          userId,
          questionId,
          skill: row.skill === "listening" ? "listening" : "reading",
          lastValue: value,
          reason: markWritten(value, accepted).reason,
          dueOn: firstDue(appToday()),
        })
        .onConflictDoNothing();
    }
  });
}
