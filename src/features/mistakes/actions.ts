"use server";

import { and, eq, sql } from "drizzle-orm";
import { refresh } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";

import { getDb } from "@/db";
import { mistakes } from "@/db/schema";
import { markExercise } from "@/features/lessons/marking";
import type { FormState } from "@/features/plan/actions";
import { isWritten, markChoice, markWritten, type Reason } from "@/features/tests/marking";
import { requireUser } from "@/lib/auth/session";
import { appToday } from "@/lib/dates";
import type { Text } from "@/lib/i18n";

import { getMistake, nextDue, sourceAnswer } from "./queries";
import { afterReview, firstDue, WAITS } from "./schedule";

export type Checked = {
  correct: boolean;
  reason: Reason | null;
  right: string;
  explain: Text;
  evidence: string;
  /** Null when the mistake is now fixed. */
  dueOn: string | null;
  next: number | null;
};

const checkInput = z.object({ id: z.number().int().positive(), value: z.string().trim().min(1).max(300) });

async function move(userId: number, id: number, step: number, right: boolean, value?: { text: string; reason: Reason | null }) {
  const after = afterReview(step, right, appToday());
  await getDb()
    .update(mistakes)
    .set({
      step: after.step,
      dueOn: after.dueOn,
      fixedAt: after.fixed ? new Date() : null,
      ...(right ? {} : { timesWrong: sql`${mistakes.timesWrong} + 1` }),
      ...(!right && value ? { lastValue: value.text, reason: value.reason } : {}),
    })
    .where(and(eq(mistakes.id, id), eq(mistakes.userId, userId)));
  return after.fixed ? null : after.dueOn;
}

/** Marks one old mistake and decides when it comes back. */
export async function checkMistake(id: number, value: string): Promise<Checked | null> {
  const user = await requireUser();
  const input = checkInput.parse({ id, value });
  const found = await getMistake(user.id, input.id);
  if (!found?.source) return null;
  const { mistake, source } = found;
  const accepted = [...source.question.accepted, ...source.question.extraAccepted];
  const mark = isWritten(source.group.type) ? markWritten(input.value, accepted) : markChoice(input.value, accepted);

  const dueOn = await move(user.id, mistake.id, mistake.step, mark.correct, { text: input.value, reason: mark.reason });
  const next = await nextDue(user.id, mistake.id);
  refresh();
  return {
    ...mark,
    right: sourceAnswer(source),
    explain: source.question.explain,
    evidence: source.question.evidence,
    dueOn,
    next,
  };
}

const alsoInput = z.object({ step: z.number().int().min(0).max(WAITS.length - 1) }).nullable();

/**
 * The same for a question from a lesson, which the page has marked already.
 * `also` means "my answer is right too": it takes the wrong mark back, from the step the mistake had before.
 */
export async function checkExercise(id: number, value: string, also: { step: number } | null = null): Promise<Pick<Checked, "dueOn" | "next"> | null> {
  const user = await requireUser();
  const input = checkInput.parse({ id, value });
  const found = await getMistake(user.id, input.id);
  if (!found?.lesson) return null;
  const { exercise } = found.lesson;
  const mark = markExercise(exercise, input.value);
  const before = exercise.kind === "choose" ? null : alsoInput.parse(also);
  const right = mark.correct || before !== null;
  const dueOn = await move(user.id, input.id, before?.step ?? found.mistake.step, right, {
    text: input.value,
    reason: mark.reason,
  });
  if (before) {
    await getDb()
      .update(mistakes)
      .set({ timesWrong: sql`greatest(${mistakes.timesWrong} - 1, 1)` })
      .where(and(eq(mistakes.id, input.id), eq(mistakes.userId, user.id)));
  }
  const next = await nextDue(user.id, input.id);
  refresh();
  return { dueOn, next };
}

/** For typed entries, where the learner judges the answer. */
export async function judgeMistake(form: FormData): Promise<void> {
  const user = await requireUser();
  const id = z.coerce.number().int().positive().parse(form.get("id"));
  const found = await getMistake(user.id, id);
  if (!found) redirect("/mistakes");
  await move(user.id, id, found.mistake.step, form.get("right") === "yes");
  const next = await nextDue(user.id, id);
  redirect(next === null ? "/mistakes" : `/mistakes/${next}`);
}

export async function removeMistake(form: FormData): Promise<void> {
  const user = await requireUser();
  const id = z.coerce.number().int().positive().parse(form.get("id"));
  await getDb()
    .delete(mistakes)
    .where(and(eq(mistakes.id, id), eq(mistakes.userId, user.id)));
  refresh();
}

const addInput = z.object({
  skill: z.enum(["listening", "reading", "writing", "speaking", "grammar"]),
  note: z.string().trim().min(1).max(500),
  rightAnswer: z.string().trim().min(1).max(500),
});

export async function addMistake(_previous: FormState, form: FormData): Promise<FormState> {
  const user = await requireUser();
  const input = addInput.safeParse(Object.fromEntries(form));
  if (!input.success) {
    return {
      error: {
        en: "Write both the mistake and the right version, in 500 letters or fewer each.",
        bn: "ভুলটা আর ঠিক রূপ, দুটোই লিখুন। প্রতিটা সর্বোচ্চ ৫০০ অক্ষর।",
      },
    };
  }
  await getDb()
    .insert(mistakes)
    .values({ userId: user.id, ...input.data, dueOn: firstDue(appToday()) });
  refresh();
  return { saved: true };
}
