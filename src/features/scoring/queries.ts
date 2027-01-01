import "server-only";

import { and, asc, desc, eq, or, sql } from "drizzle-orm";
import { cache } from "react";

import { getDb } from "@/db";
import { prompts, recordings, submissions } from "@/db/schema";

import { getScoresFor, type Score } from "./score";

export type Work = typeof submissions.$inferSelect & { score: Score | null };

async function withScores(rows: (typeof submissions.$inferSelect)[]): Promise<Work[]> {
  const scores = await getScoresFor(rows.map((row) => row.id));
  return rows.map((row) => ({ ...row, score: scores.get(row.id) ?? null }));
}

/** What was written or said in one sitting. */
export async function getWorks(attemptId: number): Promise<Work[]> {
  return withScores(
    await getDb().select().from(submissions).where(eq(submissions.attemptId, attemptId)).orderBy(asc(submissions.id)),
  );
}

const recordingList = {
  id: recordings.id,
  no: recordings.no,
  part: recordings.part,
  question: recordings.question,
  seconds: recordings.seconds,
  pauses: recordings.pauses,
  transcript: recordings.transcript,
  here: sql<boolean>`${recordings.data} is not null`,
};

/** Without the sound itself: the browser asks for that when it is played. */
export async function getRecordings(attemptId: number) {
  return getDb().select(recordingList).from(recordings).where(eq(recordings.attemptId, attemptId)).orderBy(asc(recordings.no));
}

export type RecordingInfo = Awaited<ReturnType<typeof getRecordings>>[number];

export async function getLessonWork(userId: number, lessonId: string) {
  const [rows, [recording]] = await Promise.all([
    getDb()
      .select()
      .from(submissions)
      .where(and(eq(submissions.userId, userId), eq(submissions.lessonId, lessonId))),
    getDb()
      .select(recordingList)
      .from(recordings)
      .where(and(eq(recordings.userId, userId), eq(recordings.lessonId, lessonId))),
  ]);
  const [work] = await withScores(rows);
  return { work: work ?? null, recording: recording ?? null };
}

/** One essay with all its versions, the first one first. */
export const getEssay = cache(async (userId: number, id: number) => {
  if (!Number.isInteger(id) || id < 1 || id > 2_147_483_647) return null;
  const [row] = await getDb()
    .select()
    .from(submissions)
    .where(and(eq(submissions.id, id), eq(submissions.userId, userId), eq(submissions.skill, "writing")));
  if (!row?.promptId) return null;
  const root = row.versionOf ?? row.id;
  const versions = await withScores(
    await getDb()
      .select()
      .from(submissions)
      .where(or(eq(submissions.id, root), eq(submissions.versionOf, root)))
      .orderBy(asc(submissions.id)),
  );
  return { essay: versions.find((one) => one.id === id)!, versions, promptId: row.promptId };
});

/** Every essay, the newest version of each, newest first. */
export const getEssays = cache(async (userId: number) => {
  const rows = await getDb()
    .select({ work: submissions, titleEn: prompts.titleEn, titleBn: prompts.titleBn, part: prompts.part })
    .from(submissions)
    .innerJoin(prompts, eq(prompts.id, submissions.promptId))
    .where(and(eq(submissions.userId, userId), eq(submissions.skill, "writing"), sql`${submissions.text} <> ''`))
    .orderBy(desc(submissions.id));
  const scores = await getScoresFor(rows.map((row) => row.work.id));
  const essays = new Map<number, { work: Work; title: { en: string; bn: string }; part: number; versions: number }>();
  for (const { work, titleEn, titleBn, part } of rows) {
    const root = work.versionOf ?? work.id;
    const known = essays.get(root);
    if (known) known.versions++;
    else {
      essays.set(root, {
        work: { ...work, score: scores.get(work.id) ?? null },
        title: { en: titleEn, bn: titleBn },
        part,
        versions: 1,
      });
    }
  }
  return [...essays.values()];
});

/** How much room the recordings take. */
export const getSoundSize = cache(async (userId: number): Promise<{ count: number; bytes: number }> => {
  const [row] = await getDb()
    .select({
      count: sql<number>`count(*)::int`,
      bytes: sql<number>`coalesce(sum(${recordings.size}), 0)::float8`,
    })
    .from(recordings)
    .where(and(eq(recordings.userId, userId), sql`${recordings.data} is not null`));
  return row ?? { count: 0, bytes: 0 };
});
