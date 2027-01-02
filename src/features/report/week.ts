import "server-only";

import { and, count, eq, gt, isNotNull, lte, ne, type SQL, sql } from "drizzle-orm";
import type { AnyPgColumn } from "drizzle-orm/pg-core";

import { getDb } from "@/db";
import {
  answers,
  attempts,
  mistakes,
  practiceResults,
  questionGroups,
  questions,
  recordings,
  submissions,
  talks,
  testSections,
  users,
  wordReviews,
} from "@/db/schema";
import { getPlan } from "@/features/plan/queries";
import { getScores } from "@/features/scores/queries";
import type { ExamSkill, QuestionType, Skill } from "@/features/tests/types";
import { addDays, type DateString } from "@/lib/dates";

/* Seven days of study, counted from what is already in the database. Nothing here is guessed. */

export type WeekDay = {
  date: DateString;
  /** Something was done, whether the plan asked for it or not. */
  active: boolean;
  /** Minutes the plan gives to the tasks that are ticked. */
  minutes: number;
  plan: { dayNo: number; done: boolean }[];
};

export type WeekScore = { key: string; skill: ExamSkill; band: number; before: number | null; href: string | null };

export type Week = {
  from: DateString;
  to: DateString;
  days: WeekDay[];
  plan: { done: number; due: number; minutes: number };
  lessons: number;
  practice: number;
  words: number;
  essays: number;
  /** Minutes of the learner's own voice: interviews, lessons and talks. */
  spoken: number;
  tests: { listening: number; reading: number };
  scores: WeekScore[];
  types: { skill: Skill; type: QuestionType; right: number; total: number }[];
  mistakes: { made: number; fixed: number };
};

const zone = () => process.env.APP_TIMEZONE?.trim() || "Asia/Dhaka";
const dayOf = (column: AnyPgColumn): SQL<string> => sql<string>`to_char(${column} at time zone ${zone()}, 'YYYY-MM-DD')`;

/** The seven days that end with `to`. */
export async function getWeek(userId: number, to: DateString): Promise<Week> {
  const db = getDb();
  const from = addDays(to, -6);
  const within = (column: AnyPgColumn) => sql`${dayOf(column)} between ${from} and ${to}`;

  const [plan, scores, [user], practice, finished, types, made, fixed, works, said, talked, reviewed] = await Promise.all([
    getPlan(userId),
    getScores(userId),
    db.select({ settings: users.settings }).from(users).where(eq(users.id, userId)),
    db
      .select({ kind: practiceResults.kind, key: practiceResults.key, day: practiceResults.doneOn })
      .from(practiceResults)
      .where(and(eq(practiceResults.userId, userId), gt(practiceResults.doneOn, addDays(from, -1)), lte(practiceResults.doneOn, to))),
    db
      .select({ paper: attempts.paper, day: dayOf(attempts.submittedAt) })
      .from(attempts)
      .where(and(eq(attempts.userId, userId), isNotNull(attempts.submittedAt), within(attempts.submittedAt))),
    db
      .select({
        skill: testSections.skill,
        type: questionGroups.type,
        total: count(answers.id),
        right: sql<number>`(count(*) filter (where ${answers.correct}))::int`,
      })
      .from(answers)
      .innerJoin(attempts, eq(attempts.id, answers.attemptId))
      .innerJoin(questions, eq(questions.id, answers.questionId))
      .innerJoin(questionGroups, eq(questionGroups.id, questions.groupId))
      .innerJoin(testSections, eq(testSections.id, questionGroups.sectionId))
      .where(and(eq(attempts.userId, userId), ne(attempts.paper, "placement"), within(attempts.submittedAt)))
      .groupBy(testSections.skill, questionGroups.type),
    db.select({ n: count() }).from(mistakes).where(and(eq(mistakes.userId, userId), within(mistakes.createdAt))),
    db.select({ n: count() }).from(mistakes).where(and(eq(mistakes.userId, userId), within(mistakes.fixedAt))),
    db
      .select({ skill: submissions.skill, day: dayOf(submissions.createdAt) })
      .from(submissions)
      .where(and(eq(submissions.userId, userId), sql`${submissions.wordCount} > 0 or ${submissions.skill} = 'speaking'`, within(submissions.createdAt))),
    db
      .select({ seconds: sql<number>`coalesce(sum(${recordings.seconds}), 0)::float8` })
      .from(recordings)
      .where(and(eq(recordings.userId, userId), within(recordings.createdAt))),
    db
      .select({ turns: talks.turns, day: dayOf(talks.finishedAt) })
      .from(talks)
      .where(and(eq(talks.userId, userId), isNotNull(talks.finishedAt), within(talks.finishedAt))),
    db
      .select({ day: dayOf(wordReviews.lastAt), n: count() })
      .from(wordReviews)
      .where(and(eq(wordReviews.userId, userId), within(wordReviews.lastAt)))
      // By its place in the list: the zone would be another parameter, and then it is not the same expression.
      .groupBy(sql`1`),
  ]);

  const short = user?.settings.dayLength === "short";
  const active = new Set([...practice, ...finished, ...works, ...talked, ...reviewed].map((row) => row.day));
  const days = Array.from({ length: 7 }, (_, i): WeekDay => {
    const date = addDays(from, i);
    const here = plan.filter((day) => day.date === date);
    const minutes = here
      .flatMap((day) => day.tasks.filter((task) => day.tasksDone.includes(task.key)))
      .reduce((sum, task) => sum + (short ? task.shortMinutes : task.minutes), 0);
    return { date, active: active.has(date) || minutes > 0, minutes, plan: here.map(({ dayNo, done }) => ({ dayNo, done })) };
  });

  const planned = days.flatMap((day) => day.plan);
  return {
    from,
    to,
    days,
    plan: {
      done: planned.filter((day) => day.done).length,
      due: planned.length,
      minutes: days.reduce((sum, day) => sum + day.minutes, 0),
    },
    lessons: new Set(practice.filter((row) => row.kind === "lesson").map((row) => row.key)).size,
    practice: practice.filter((row) => row.kind !== "lesson").length,
    words: reviewed.reduce((sum, row) => sum + row.n, 0),
    essays: works.filter((row) => row.skill === "writing").length,
    spoken: Math.round(
      ((said[0]?.seconds ?? 0) + talked.flatMap((row) => row.turns).reduce((sum, turn) => sum + turn.seconds, 0)) / 60,
    ),
    tests: {
      listening: finished.filter((row) => row.paper === "listening").length,
      reading: finished.filter((row) => row.paper === "reading").length,
    },
    scores: scores.flatMap((score, i): WeekScore[] => {
      if (score.band === null || score.date < from || score.date > to) return [];
      const before = scores.slice(i + 1).find((one) => one.skill === score.skill && one.band !== null)?.band ?? null;
      return [
        {
          key: score.key,
          skill: score.skill,
          band: score.band,
          before,
          href: score.from.kind === "app" ? `/attempts/${score.from.attempt}/result` : null,
        },
      ];
    }),
    types,
    mistakes: { made: made[0]?.n ?? 0, fixed: fixed[0]?.n ?? 0 },
  };
}
