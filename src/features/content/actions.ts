"use server";

import { and, desc, eq, inArray, isNull, sql } from "drizzle-orm";
import { refresh } from "next/cache";
import { z } from "zod";

import { getDb } from "@/db";
import { changeLog, questions, studyLessons, tests, words } from "@/db/schema";
import { runChange, saveWaiting, undoChange } from "@/features/chat/run";
import { setAlsoRight } from "@/features/tests/finish";
import { requireUser } from "@/lib/auth/session";

const item = z.object({ type: z.enum(["lesson", "test", "word"]), id: z.string().min(1).max(80) });
const changed = z.object({ type: z.enum(["lesson", "word", "question"]), id: z.string().min(1).max(80) });
const answer = z.object({ id: z.string().min(1).max(80), value: z.string().min(1).max(200) });

/** The same change as in the chat, so it stands in the list of changes and can be undone there too. */
export async function putAway(form: FormData): Promise<void> {
  const user = await requireUser();
  const { action } = await runChange(user, "archive_item", item.parse(Object.fromEntries(form)));
  if (action.state === "waiting") await saveWaiting(user, action);
  refresh();
}

/** Changes of one thing that still count, newest first. */
async function changesOf(user: number, actions: string[], side: "before" | "after", id: string) {
  const column = side === "before" ? changeLog.before : changeLog.after;
  return getDb()
    .select({ id: changeLog.id })
    .from(changeLog)
    .where(and(eq(changeLog.userId, user), isNull(changeLog.undoneAt), inArray(changeLog.action, actions), sql`${column}->>'id' = ${id}`))
    .orderBy(desc(changeLog.id));
}

export async function bringBack(form: FormData): Promise<void> {
  const user = await requireUser();
  const { type, id } = item.parse(Object.fromEntries(form));
  const [last] = await changesOf(user.id, ["archive_item"], "after", id);
  if (!last || !(await undoChange(user, last.id))) {
    const table = { lesson: studyLessons, test: tests, word: words }[type];
    await getDb().update(table).set({ archivedAt: null }).where(and(eq(table.id, id), eq(table.userId, user.id)));
  }
  refresh();
}

/** Takes back every change of one thing, the newest first, until it is as it came with the app. */
export async function toOriginal(form: FormData): Promise<void> {
  const user = await requireUser();
  const { type, id } = changed.parse(Object.fromEntries(form));
  const action = { lesson: "edit_lesson", word: "edit_word", question: "edit_question" }[type];
  for (const change of await changesOf(user.id, [action], "before", id)) await undoChange(user, change.id);
  // Without a note of what was there, the next db:seed writes the original again.
  const table = { lesson: studyLessons, word: words, question: questions }[type];
  await getDb().update(table).set({ edited: false }).where(eq(table.id, id));
  refresh();
}

export async function removeAnswer(form: FormData): Promise<void> {
  const user = await requireUser();
  const { id, value } = answer.parse(Object.fromEntries(form));
  await setAlsoRight(user.id, id, value, false);
  refresh();
}
