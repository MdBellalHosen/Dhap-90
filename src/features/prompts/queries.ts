import "server-only";

import { asc, eq, inArray } from "drizzle-orm";
import { cache } from "react";

import { getDb } from "@/db";
import type { Db } from "@/db/connect";
import { prompts, tests } from "@/db/schema";

import type { Prompt } from "./types";

type Conn = Db | Parameters<Parameters<Db["transaction"]>[0]>[0];

const toPrompt = (row: typeof prompts.$inferSelect): Prompt => ({
  id: row.id,
  skill: row.skill,
  part: row.part,
  form: row.form,
  topic: row.topic,
  title: { en: row.titleEn, bn: row.titleBn },
  body: row.body,
  audio: row.audio,
});

/** In the order of the ids. */
export async function getPrompts(db: Conn, ids: string[]): Promise<Prompt[]> {
  if (ids.length === 0) return [];
  const rows = await db.select().from(prompts).where(inArray(prompts.id, ids));
  return ids.flatMap((id) => rows.filter((row) => row.id === id).map(toPrompt));
}

export const getPrompt = cache(async (id: string): Promise<Prompt | null> => {
  const [row] = await getDb().select().from(prompts).where(eq(prompts.id, id));
  return row ? toPrompt(row) : null;
});

/** Tasks for practice. Those of a test stay out, so the test is still new on its day. */
export const getBank = cache(async (skill: "writing" | "speaking"): Promise<Prompt[]> => {
  const [rows, used] = await Promise.all([
    getDb().select().from(prompts).where(eq(prompts.skill, skill)).orderBy(asc(prompts.part), asc(prompts.position)),
    getDb().select({ writing: tests.writing, general: tests.writingGeneral, speaking: tests.speaking }).from(tests),
  ]);
  const taken = new Set(used.flatMap((test) => [...test.writing, ...test.general, ...test.speaking]));
  return rows.filter((row) => !taken.has(row.id)).map(toPrompt);
});
