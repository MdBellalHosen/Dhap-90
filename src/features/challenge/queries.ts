import "server-only";

import { COLLOCATIONS } from "@content/labs/collocations";
import { PARAPHRASE } from "@content/labs/paraphrase";
import { and, eq, isNull, or } from "drizzle-orm";
import { cache } from "react";

import { getDb } from "@/db";
import { studyLessons } from "@/db/schema";
import { getPlan } from "@/features/plan/queries";
import { getResults } from "@/features/results/queries";
import { appToday } from "@/lib/dates";

import { challengeOf, streakOf } from "./challenge";

/** Whether today's five are done, and for how many days in a row. */
export const getStreak = cache(async (user: number) => {
  const today = appToday();
  const results = await getResults(user, "challenge");
  return { done: results.has(today), days: streakOf(results.keys(), today) };
});

/** Only grammar that the plan has already reached: at least that of the first week. */
export async function getChallenge(user: number) {
  const [plan, rows] = await Promise.all([
    getPlan(user),
    getDb()
      .select({ dayNo: studyLessons.dayNo, body: studyLessons.body })
      .from(studyLessons)
      .where(and(eq(studyLessons.kind, "grammar"), isNull(studyLessons.archivedAt), or(isNull(studyLessons.userId), eq(studyLessons.userId, user)))),
  ]);
  const reached = Math.max(7, ...plan.filter((day) => day.date <= appToday()).map((day) => day.dayNo));
  const lessons = rows.filter((row) => (row.dayNo ?? 0) <= reached).map((row) => row.body);
  return challengeOf(appToday(), {
    grammar: lessons.flatMap((lesson) => lesson.exercises),
    slips: lessons.flatMap((lesson) => lesson.slips),
    collocations: COLLOCATIONS.flatMap((topic) => topic.items),
    paraphrase: PARAPHRASE,
  });
}
