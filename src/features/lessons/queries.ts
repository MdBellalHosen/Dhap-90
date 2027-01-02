import "server-only";

import { and, asc, eq, isNull, or } from "drizzle-orm";
import { cache } from "react";

import { getDb } from "@/db";
import { studyLessons } from "@/db/schema";

import type { Exam } from "@/features/tests/types";

import type { Lesson } from "./types";

/** Every lesson of this version of the exam, without its text. */
export const getLessons = cache(async (exam: Exam) => {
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
    .where(and(isNull(studyLessons.archivedAt), or(isNull(studyLessons.exam), eq(studyLessons.exam, exam))))
    .orderBy(asc(studyLessons.position), asc(studyLessons.id));
  return rows.map(({ titleEn, titleBn, ...row }) => ({ ...row, title: { en: titleEn, bn: titleBn } }));
});

export type LessonSummary = Awaited<ReturnType<typeof getLessons>>[number];

export const getLesson = cache(async (id: string): Promise<Lesson | null> => {
  const [row] = await getDb().select().from(studyLessons).where(and(eq(studyLessons.id, id), isNull(studyLessons.archivedAt)));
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

/** The exercises of every grammar lesson of the app, for the level check. */
export const getGrammarExercises = cache(async () => {
  const rows = await getDb()
    .select({ id: studyLessons.id, body: studyLessons.body })
    .from(studyLessons)
    .where(and(eq(studyLessons.kind, "grammar"), isNull(studyLessons.archivedAt), isNull(studyLessons.userId)));
  return rows.map((row) => ({ id: row.id, exercises: row.body.exercises }));
});
