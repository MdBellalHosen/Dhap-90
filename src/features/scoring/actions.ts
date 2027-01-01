"use server";

import { and, eq, isNotNull, lt, sql } from "drizzle-orm";
import { refresh } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";

import { getDb } from "@/db";
import { recordings, submissions } from "@/db/schema";
import { getLesson } from "@/features/lessons/queries";
import type { FormState } from "@/features/plan/actions";
import { requireUser } from "@/lib/auth/session";

import { getEssay } from "./queries";
import { wordsOf } from "./rules";

const versionInput = z.object({ id: z.coerce.number().int().positive(), text: z.string().trim().min(1).max(20_000) });

/** Keeps a rewritten essay beside the old one, and sends it to be scored. */
export async function saveVersion(_previous: FormState, form: FormData): Promise<FormState> {
  const user = await requireUser();
  const input = versionInput.safeParse(Object.fromEntries(form));
  const found = input.success ? await getEssay(user.id, input.data.id) : null;
  if (!input.success || !found) return { error: { en: "Write your text first.", bn: "আগে লেখাটা লিখুন।" } };
  if (input.data.text === found.essay.text) {
    return { error: { en: "Nothing has changed yet.", bn: "এখনও কিছু বদলানো হয়নি।" } };
  }
  const [row] = await getDb()
    .insert(submissions)
    .values({
      userId: user.id,
      skill: "writing",
      promptId: found.promptId,
      versionOf: found.versions[0]!.id,
      text: input.data.text,
      wordCount: wordsOf(input.data.text).length,
      state: "pending",
    })
    .returning({ id: submissions.id });
  redirect(`/essays/${row!.id}`);
}

/** Makes sure the work of a lesson is there to be looked at. Returns its number. */
export async function lessonWork(lessonId: string): Promise<number | null> {
  const user = await requireUser();
  const lesson = await getLesson(z.string().min(1).max(60).parse(lessonId));
  if (!lesson?.task) return null;
  const own = and(eq(submissions.userId, user.id), eq(submissions.lessonId, lesson.id));
  if (lesson.task.mode === "speak") {
    await getDb()
      .insert(submissions)
      .values({ userId: user.id, lessonId: lesson.id, skill: "speaking", text: "", wordCount: 0, state: "pending" })
      .onConflictDoUpdate({ target: [submissions.userId, submissions.lessonId], set: { state: "pending", stateAt: sql`now()` } });
  } else {
    await getDb().update(submissions).set({ state: "pending", stateAt: sql`now()` }).where(own);
  }
  const [row] = await getDb().select({ id: submissions.id }).from(submissions).where(own);
  return row?.id ?? null;
}

const MONTH = sql`now() - interval '30 days'`;

/** The free database is small. Words, scores and feedback stay; only the sound goes. */
export async function deleteOldSound(): Promise<void> {
  const user = await requireUser();
  await getDb()
    .update(recordings)
    .set({ data: null, size: 0 })
    .where(and(eq(recordings.userId, user.id), isNotNull(recordings.data), lt(recordings.createdAt, MONTH)));
  refresh();
}

export async function deleteSound(form: FormData): Promise<void> {
  const user = await requireUser();
  const attemptId = z.coerce.number().int().positive().parse(form.get("attempt"));
  await getDb()
    .update(recordings)
    .set({ data: null, size: 0 })
    .where(and(eq(recordings.userId, user.id), eq(recordings.attemptId, attemptId)));
  refresh();
}
