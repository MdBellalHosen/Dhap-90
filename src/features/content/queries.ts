import "server-only";

import { and, asc, count, desc, eq, isNotNull, isNull, ne, or, sql } from "drizzle-orm";

import { getDb } from "@/db";
import { prompts, questionGroups, questions, studyLessons, tests, testSections, words } from "@/db/schema";
import type { Text } from "@/lib/i18n";

export type ItemType = "lesson" | "test" | "word";
export type Item = { type: ItemType; id: string; title: Text; href: string | null; away: boolean };

/** How much is in the app, without what the learner has put away. */
export async function countContent() {
  const db = getDb();
  const [[lessons], [allWords], [allTests], [allQuestions], [tasks]] = await Promise.all([
    db.select({ n: count() }).from(studyLessons).where(isNull(studyLessons.archivedAt)),
    db.select({ n: count() }).from(words).where(isNull(words.archivedAt)),
    db.select({ n: count() }).from(tests).where(and(isNull(tests.archivedAt), ne(tests.kind, "bank"))),
    db.select({ n: count() }).from(questions),
    db.select({ n: count() }).from(prompts),
  ]);
  return { lessons: lessons!.n, words: allWords!.n, tests: allTests!.n, questions: allQuestions!.n, tasks: tasks!.n };
}

/** Lessons and tests the learner made in the chat, and everything of their own that is put away. */
export async function getOwnItems(user: number): Promise<Item[]> {
  const db = getDb();
  const [lessons, ownTests, ownWords] = await Promise.all([
    db.select().from(studyLessons).where(eq(studyLessons.userId, user)).orderBy(asc(studyLessons.titleEn)),
    db.select().from(tests).where(eq(tests.userId, user)).orderBy(asc(tests.titleEn)),
    // Own words have a page of their own. Here are only those that are put away.
    db.select().from(words).where(and(eq(words.userId, user), isNotNull(words.archivedAt))).orderBy(asc(words.en)),
  ]);
  return [
    ...lessons.map((one) => ({
      type: "lesson" as const,
      id: one.id,
      title: { en: one.titleEn, bn: one.titleBn },
      href: one.archivedAt ? null : `/lessons/${one.id}`,
      away: one.archivedAt !== null,
    })),
    ...ownTests.map((one) => ({
      type: "test" as const,
      id: one.id,
      title: { en: one.titleEn, bn: one.titleBn },
      href: one.archivedAt ? null : "/tests",
      away: one.archivedAt !== null,
    })),
    ...ownWords.map((one) => ({ type: "word" as const, id: one.id, title: { en: one.en, bn: one.en }, href: null, away: true })),
  ];
}

export type Changed = {
  type: "lesson" | "word" | "question";
  id: string;
  title: Text;
  href: string | null;
  /** Answers that the learner said are also right. */
  also: string[];
  edited: boolean;
};

/** What the learner changed in the content that comes with the app, or in their own. */
export async function getChanged(): Promise<Changed[]> {
  const db = getDb();
  const [lessons, changedWords, changedQuestions] = await Promise.all([
    db.select().from(studyLessons).where(eq(studyLessons.edited, true)).orderBy(asc(studyLessons.position)),
    db.select().from(words).where(and(eq(words.edited, true), isNull(words.archivedAt))).orderBy(asc(words.en)),
    db
      .select({ question: questions, test: { en: tests.titleEn, bn: tests.titleBn }, section: testSections.title })
      .from(questions)
      .innerJoin(questionGroups, eq(questionGroups.id, questions.groupId))
      .innerJoin(testSections, eq(testSections.id, questionGroups.sectionId))
      .innerJoin(tests, eq(tests.id, testSections.testId))
      .where(or(questions.edited, sql`cardinality(${questions.extraAccepted}) > 0`))
      .orderBy(asc(tests.position), asc(questions.number), desc(questions.id)),
  ]);
  return [
    ...lessons.map((one) => ({
      type: "lesson" as const,
      id: one.id,
      title: { en: one.titleEn, bn: one.titleBn },
      href: one.archivedAt ? null : `/lessons/${one.id}`,
      also: [],
      edited: true,
    })),
    ...changedWords.map((one) => ({
      type: "word" as const,
      id: one.id,
      title: { en: one.en, bn: one.en },
      href: `/words?q=${encodeURIComponent(one.en)}`,
      also: [],
      edited: true,
    })),
    ...changedQuestions.map(({ question, test, section }) => ({
      type: "question" as const,
      id: question.id,
      title: {
        en: `${test.en}, ${section}, question ${question.number}`,
        bn: `${test.bn}, ${section}, প্রশ্ন ${question.number}`,
      },
      href: null,
      also: question.extraAccepted,
      edited: question.edited,
    })),
  ];
}
