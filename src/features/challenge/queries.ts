import "server-only";

import { COLLOCATIONS } from "@content/labs/collocations";
import { PARAPHRASE } from "@content/labs/paraphrase";
import { and, eq, isNotNull, isNull, or } from "drizzle-orm";
import { cache } from "react";

import { getDb } from "@/db";
import { studyLessons } from "@/db/schema";
import { getPlan } from "@/features/plan/queries";
import { getResults } from "@/features/results/queries";
import { appToday } from "@/lib/dates";

import { challengeOf, daysOfWeek } from "./challenge";

/** Whether today's five are done, and on how many of the last seven days they were. */
export const getWeek = cache(async (user: number) => {
  const today = appToday();
  const results = await getResults(user, "challenge");
  return { done: results.has(today), days: daysOfWeek(results.keys(), today) };
});

/** Only grammar that the plan has already reached: at least that of the first week. */
export async function getChallenge(user: number) {
  const [plan, rows] = await Promise.all([
    getPlan(user),
    getDb()
      .select({ dayNo: studyLessons.dayNo, own: isNotNull(studyLessons.userId), body: studyLessons.body })
      .from(studyLessons)
      .where(and(eq(studyLessons.kind, "grammar"), isNull(studyLessons.archivedAt), or(isNull(studyLessons.userId), eq(studyLessons.userId, user)))),
  ]);
  const reached = Math.max(7, ...plan.filter((day) => day.date <= appToday()).map((day) => day.dayNo));
  // The lessons outside the plan are for after its first two months.
  const lessons = rows.filter((row) => row.own || (row.dayNo ?? 60) <= reached).map((row) => row.body);
  return challengeOf(appToday(), {
    grammar: lessons.flatMap((lesson) => lesson.exercises),
    slips: lessons.flatMap((lesson) => lesson.slips),
    collocations: COLLOCATIONS.flatMap((topic) => topic.items),
    paraphrase: PARAPHRASE,
  });
}
