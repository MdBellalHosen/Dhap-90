import "server-only";

import { and, asc, count, desc, eq, isNotNull, isNull, lte } from "drizzle-orm";
import { cache } from "react";

import { getDb } from "@/db";
import { mistakes, questionGroups, questions, tests, testSections } from "@/db/schema";
import { findExercises } from "@/features/lessons/find";
import { questionText } from "@/features/tests/gaps";
import { rightAnswer } from "@/features/tests/result/items";
import { appToday } from "@/lib/dates";

export const countDue = cache(async (userId: number): Promise<number> => {
  const [row] = await getDb()
    .select({ due: count() })
    .from(mistakes)
    .where(and(eq(mistakes.userId, userId), isNull(mistakes.fixedAt), lte(mistakes.dueOn, appToday())));
  return row?.due ?? 0;
});

const joined = () =>
  getDb()
    .select({ mistake: mistakes, question: questions, group: questionGroups, section: testSections, test: tests })
    .from(mistakes)
    .leftJoin(questions, eq(questions.id, mistakes.questionId))
    .leftJoin(questionGroups, eq(questionGroups.id, questions.groupId))
    .leftJoin(testSections, eq(testSections.id, questionGroups.sectionId))
    .leftJoin(tests, eq(tests.id, testSections.testId));

/** The whole log, what is due first. */
export async function getMistakes(userId: number) {
  const rows = await joined()
    .where(and(eq(mistakes.userId, userId), isNull(mistakes.fixedAt)))
    .orderBy(asc(mistakes.dueOn), desc(mistakes.timesWrong), asc(mistakes.id));
  const [fixed] = await getDb()
    .select({ total: count() })
    .from(mistakes)
    .where(and(eq(mistakes.userId, userId), isNotNull(mistakes.fixedAt)));

  const exercises = await findExercises(rows.flatMap(({ mistake }) => mistake.exerciseKey ?? []));
  return {
    fixed: fixed?.total ?? 0,
    open: rows.map(({ mistake, question, group, test }) => {
      const found = mistake.exerciseKey ? exercises.get(mistake.exerciseKey) : undefined;
      return {
        ...mistake,
        type: group?.type ?? null,
        text:
          question && group
            ? questionText({ ...group, questions: [question] }, question.number)
            : (found?.exercise.prompt.replace(/___/g, "______") ?? mistake.note),
        /** The test or the lesson it comes from. */
        test: test ? { en: test.titleEn, bn: test.titleBn } : (found?.title ?? null),
      };
    }),
  };
}

export type OpenMistake = Awaited<ReturnType<typeof getMistakes>>["open"][number];

export async function getMistake(userId: number, id: number) {
  if (!Number.isInteger(id) || id < 1 || id > 2_147_483_647) return null;
  const [row] = await joined().where(and(eq(mistakes.userId, userId), eq(mistakes.id, id)));
  if (!row) return null;
  const { mistake, question, group, section, test } = row;
  if (mistake.exerciseKey) {
    const exercises = await findExercises([mistake.exerciseKey]);
    return { mistake, source: null, lesson: exercises.get(mistake.exerciseKey) ?? null };
  }
  if (!question || !group || !section || !test) return { mistake, source: null, lesson: null };
  // "Choose TWO" needs the other right letter as well.
  const all = await getDb().select().from(questions).where(eq(questions.groupId, group.id)).orderBy(asc(questions.number));
  return {
    mistake,
    lesson: null,
    source: { question, group: { ...group, questions: all }, section, test: { en: test.titleEn, bn: test.titleBn } },
  };
}

export type MistakeSource = NonNullable<NonNullable<Awaited<ReturnType<typeof getMistake>>>["source"]>;

export function sourceAnswer({ section, group, question }: MistakeSource): string {
  return rightAnswer({ ...section, groups: [group] }, question.number);
}

/** The next one to do today, after this one. */
export async function nextDue(userId: number, after: number): Promise<number | null> {
  const rows = await getDb()
    .select({ id: mistakes.id })
    .from(mistakes)
    .where(and(eq(mistakes.userId, userId), isNull(mistakes.fixedAt), lte(mistakes.dueOn, appToday())))
    .orderBy(asc(mistakes.dueOn), desc(mistakes.timesWrong), asc(mistakes.id));
  return rows.find((row) => row.id !== after)?.id ?? null;
}
