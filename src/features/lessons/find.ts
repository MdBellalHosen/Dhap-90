import "server-only";

import { inArray } from "drizzle-orm";

import { getDb } from "@/db";
import { studyLessons } from "@/db/schema";

import type { Exercise } from "./types";

export type FoundExercise = { exercise: Exercise; lessonId: string; title: { en: string; bn: string }; audio: string | null };

/** "g-01/3" is the third question of lesson g-01. */
export async function findExercises(keys: string[]): Promise<Map<string, FoundExercise>> {
  const found = new Map<string, FoundExercise>();
  if (keys.length === 0) return found;
  const ids = [...new Set(keys.map((key) => key.split("/")[0]!))];
  const rows = await getDb().select().from(studyLessons).where(inArray(studyLessons.id, ids));
  for (const key of keys) {
    const [id, no] = key.split("/");
    const lesson = rows.find((row) => row.id === id);
    const exercise = lesson?.body.exercises.find((one) => one.no === Number(no));
    if (!lesson || !exercise) continue;
    found.set(key, {
      exercise,
      lessonId: lesson.id,
      title: { en: lesson.titleEn, bn: lesson.titleBn },
      audio: lesson.body.audio,
    });
  }
  return found;
}
