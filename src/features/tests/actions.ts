"use server";

import { and, eq, isNull } from "drizzle-orm";
import { refresh } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";

import { getDb } from "@/db";
import { attempts } from "@/db/schema";
import { requireUser } from "@/lib/auth/session";

import { setAlsoRight } from "./finish";
import { getPaper } from "./queries";
import type { Mode, QuestionPaper } from "./types";

const startInput = z.object({
  testId: z.string().min(1).max(60),
  paper: z.enum(["listening", "reading", "placement", "drill"]),
  mode: z.enum(["test", "practice"]),
  parts: z.array(z.coerce.number().int().min(1).max(9)),
});

/** Opens a new sitting. In a test the clock starts later, when the learner is ready. */
export async function startAttempt(form: FormData): Promise<void> {
  const user = await requireUser();
  const input = startInput.parse({
    testId: form.get("testId"),
    paper: form.get("paper"),
    mode: form.get("mode"),
    parts: form.getAll("part"),
  });
  const paper: QuestionPaper = input.paper;
  const mode: Mode = paper === "drill" ? "practice" : paper === "placement" ? "test" : input.mode;
  const parts = input.parts.length > 0 ? [...new Set(input.parts)].sort((a, b) => a - b) : null;

  const db = getDb();
  const sections = await getPaper(db, input.testId, paper, parts);
  if (sections.length === 0) redirect("/tests");

  const [row] = await db
    .insert(attempts)
    .values({
      userId: user.id,
      testId: input.testId,
      paper,
      mode,
      parts,
      startedAt: mode === "practice" ? new Date() : null,
    })
    .returning({ id: attempts.id });
  redirect(`/attempts/${row!.id}`);
}

/** Throws away a sitting that was not handed in. */
export async function discardAttempt(form: FormData): Promise<void> {
  const user = await requireUser();
  const id = z.coerce.number().int().positive().parse(form.get("id"));
  await getDb()
    .delete(attempts)
    .where(and(eq(attempts.id, id), eq(attempts.userId, user.id), isNull(attempts.submittedAt)));
  refresh();
}

const alsoRightInput = z.object({
  questionId: z.string().min(1).max(80),
  value: z.string().trim().min(1).max(120),
  right: z.enum(["yes", "no"]),
});

export async function changeAccepted(form: FormData): Promise<void> {
  const user = await requireUser();
  const input = alsoRightInput.parse(Object.fromEntries(form));
  await setAlsoRight(user.id, input.questionId, input.value, input.right === "yes");
  refresh();
}
