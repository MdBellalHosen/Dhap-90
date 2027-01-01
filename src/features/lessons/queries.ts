import "server-only";

import { and, asc, eq } from "drizzle-orm";
import { cache } from "react";

import { getDb } from "@/db";
import { studyLessons, submissions } from "@/db/schema";

import type { Lesson } from "./types";

/** Every lesson without its text. */
export const getLessons = cache(async () => {
  const rows = await getDb()
    .select({
      id: studyLessons.id,
      kind: studyLessons.kind,
      dayNo: studyLessons.dayNo,
      slot: studyLessons.slot,
      titleEn: studyLessons.titleEn,
      titleBn: studyLessons.titleBn,
      minutes: studyLessons.minutes,
    })
    .from(studyLessons)
    .orderBy(asc(studyLessons.position));
  return rows.map(({ titleEn, titleBn, ...row }) => ({ ...row, title: { en: titleEn, bn: titleBn } }));
});

export type LessonSummary = Awaited<ReturnType<typeof getLessons>>[number];

export const getLesson = cache(async (id: string): Promise<Lesson | null> => {
  const [row] = await getDb().select().from(studyLessons).where(eq(studyLessons.id, id));
  if (!row) return null;
  const { body, titleEn, titleBn, kind, dayNo, slot, minutes } = row;
  return { ...body, id, kind, dayNo, slot, minutes, title: { en: titleEn, bn: titleBn } };
});

/** What Bangla speakers often get wrong, from every grammar lesson. */
export const getSlips = cache(async () => {
  const rows = await getDb()
    .select({ id: studyLessons.id, titleEn: studyLessons.titleEn, titleBn: studyLessons.titleBn, body: studyLessons.body })
    .from(studyLessons)
    .orderBy(asc(studyLessons.position));
  return rows
    .filter((row) => row.body.slips.length > 0)
    .map((row) => ({ id: row.id, title: { en: row.titleEn, bn: row.titleBn }, slips: row.body.slips }));
});

export async function getSubmission(userId: number, lessonId: string) {
  const [row] = await getDb()
    .select()
    .from(submissions)
    .where(and(eq(submissions.userId, userId), eq(submissions.lessonId, lessonId)));
  return row ?? null;
}
