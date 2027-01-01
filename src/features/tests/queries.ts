import "server-only";

import { and, asc, count, desc, eq, inArray, isNotNull, isNull, ne, sql } from "drizzle-orm";
import { cache } from "react";

import { getDb } from "@/db";
import type { Db } from "@/db/connect";
import {
  answers,
  attempts,
  bandTables,
  questionGroups,
  questions,
  tests,
  testSections,
} from "@/db/schema";

import type { Exam, Option, Paper, QuestionType, Skill } from "./types";

type Conn = Db | Parameters<Parameters<Db["transaction"]>[0]>[0];

export type SectionSummary = {
  skill: Skill;
  exam: Exam | null;
  partNo: number;
  title: string;
  audioSeconds: number | null;
  questions: number;
  types: QuestionType[];
};

/** Every test with what is in it, but not the text of it. */
export const getTests = cache(async () => {
  const [testRows, groupRows] = await Promise.all([
    getDb()
      .select()
      .from(tests)
      .where(and(isNull(tests.archivedAt), ne(tests.kind, "bank")))
      .orderBy(asc(tests.position)),
    getDb()
      .select({
        testId: testSections.testId,
        sectionId: testSections.id,
        skill: testSections.skill,
        exam: testSections.exam,
        partNo: testSections.partNo,
        title: testSections.title,
        audioSeconds: testSections.audioSeconds,
        type: questionGroups.type,
        questions: count(questions.id),
      })
      .from(testSections)
      .innerJoin(questionGroups, eq(questionGroups.sectionId, testSections.id))
      .innerJoin(questions, eq(questions.groupId, questionGroups.id))
      .groupBy(testSections.id, questionGroups.id)
      .orderBy(asc(testSections.position), asc(questionGroups.position)),
  ]);

  return testRows.map((test) => {
    const sections = new Map<string, SectionSummary>();
    for (const row of groupRows) {
      if (row.testId !== test.id) continue;
      const section = sections.get(row.sectionId) ?? {
        skill: row.skill,
        exam: row.exam,
        partNo: row.partNo,
        title: row.title,
        audioSeconds: row.audioSeconds,
        questions: 0,
        types: [],
      };
      section.questions += row.questions;
      section.types.push(row.type);
      sections.set(row.sectionId, section);
    }
    return {
      id: test.id,
      kind: test.kind,
      title: { en: test.titleEn, bn: test.titleBn },
      own: test.userId !== null,
      writing: test.writing,
      writingGeneral: test.writingGeneral,
      speaking: test.speaking,
      sections: [...sections.values()],
    };
  });
});

export type TestSummary = Awaited<ReturnType<typeof getTests>>[number];

/** The sections one sitting covers, with answers and explanations. Never send this to a running test. */
export async function getPaper(
  db: Conn,
  { testId, paper, exam, parts }: { testId: string; paper: Paper; exam: Exam; parts: number[] | null },
) {
  const sections = await db
    .select()
    .from(testSections)
    .where(
      and(
        eq(testSections.testId, testId),
        paper === "listening" || paper === "reading" ? eq(testSections.skill, paper) : undefined,
        exam === "general" ? eq(testSections.exam, "general") : isNull(testSections.exam),
        parts ? inArray(testSections.partNo, parts) : undefined,
      ),
    )
    .orderBy(asc(testSections.position));
  if (sections.length === 0) return [];

  const ids = sections.map((section) => section.id);
  // One after the other: inside a transaction there is only one connection.
  const groups = await db
    .select()
    .from(questionGroups)
    .where(inArray(questionGroups.sectionId, ids))
    .orderBy(asc(questionGroups.position));
  const questionRows = await db
    .select({ question: questions })
    .from(questions)
    .innerJoin(questionGroups, eq(questionGroups.id, questions.groupId))
    .where(inArray(questionGroups.sectionId, ids))
    .orderBy(asc(questions.number));

  return sections.map((section) => ({
    ...section,
    groups: groups
      .filter((group) => group.sectionId === section.id)
      .map((group) => ({
        ...group,
        questions: questionRows.map((row) => row.question).filter((question) => question.groupId === group.id),
      })),
  }));
}

export type FullSection = Awaited<ReturnType<typeof getPaper>>[number];
export type FullGroup = FullSection["groups"][number];
export type FullQuestion = FullGroup["questions"][number];

/** What a running test may see: no answers, no transcript, no translation. */
export function withoutAnswers(sections: FullSection[]) {
  return sections.map((section) => ({
    id: section.id,
    skill: section.skill,
    partNo: section.partNo,
    title: section.title,
    passage: section.passage?.map((paragraph) => ({ label: paragraph.label, en: paragraph.en })) ?? null,
    audio: section.audio,
    audioSeconds: section.audioSeconds,
    groups: section.groups.map((group) => ({
      id: group.id,
      type: group.type,
      instruction: group.instruction,
      wordLimit: group.wordLimit,
      title: group.title,
      layout: group.layout,
      options: group.options,
      questions: group.questions.map((question) => ({
        number: question.number,
        prompt: question.prompt,
        options: question.options,
      })),
    })),
  }));
}

export type PlayerSection = ReturnType<typeof withoutAnswers>[number];
export type PlayerGroup = PlayerSection["groups"][number];
export type PlayerQuestion = { number: number; prompt: string | null; options: Option[] | null };

export async function getAttempt(userId: number, id: number) {
  if (!Number.isInteger(id) || id < 1 || id > 2_147_483_647) return null;
  const [row] = await getDb()
    .select({ attempt: attempts, test: tests })
    .from(attempts)
    .innerJoin(tests, eq(tests.id, attempts.testId))
    .where(and(eq(attempts.id, id), eq(attempts.userId, userId)));
  if (!row) return null;
  return { ...row.attempt, kind: row.test.kind, title: { en: row.test.titleEn, bn: row.test.titleBn } };
}

export type Attempt = NonNullable<Awaited<ReturnType<typeof getAttempt>>>;

export const getBandRows = cache(async () =>
  getDb()
    .select({
      paper: bandTables.paper,
      rawMin: bandTables.rawMin,
      rawMax: bandTables.rawMax,
      band: bandTables.band,
    })
    .from(bandTables)
    .orderBy(desc(bandTables.band)),
);

export async function getAnswers(attemptId: number) {
  return getDb().select().from(answers).where(eq(answers.attemptId, attemptId));
}

const attemptList = {
  id: attempts.id,
  testId: attempts.testId,
  paper: attempts.paper,
  exam: attempts.exam,
  mode: attempts.mode,
  parts: attempts.parts,
  prompts: attempts.prompts,
  startedAt: attempts.startedAt,
  deadlineAt: attempts.deadlineAt,
  createdAt: attempts.createdAt,
  submittedAt: attempts.submittedAt,
  raw: attempts.raw,
  max: attempts.max,
  band: attempts.band,
  titleEn: tests.titleEn,
  titleBn: tests.titleBn,
};

/** Finished sittings, newest first. */
export const getFinished = cache(async (userId: number) => {
  const rows = await getDb()
    .select(attemptList)
    .from(attempts)
    .innerJoin(tests, eq(tests.id, attempts.testId))
    .where(and(eq(attempts.userId, userId), isNotNull(attempts.submittedAt)))
    .orderBy(desc(attempts.submittedAt));
  return rows.map(({ titleEn, titleBn, ...row }) => ({
    ...row,
    submittedAt: row.submittedAt!,
    title: { en: titleEn, bn: titleBn },
  }));
});

export type FinishedAttempt = Awaited<ReturnType<typeof getFinished>>[number];

/** Started and not handed in, newest first. */
export const getUnfinished = cache(async (userId: number) => {
  const rows = await getDb()
    .select(attemptList)
    .from(attempts)
    .innerJoin(tests, eq(tests.id, attempts.testId))
    .where(and(eq(attempts.userId, userId), isNull(attempts.submittedAt)))
    .orderBy(desc(attempts.createdAt));
  return rows.map(({ titleEn, titleBn, ...row }) => ({ ...row, title: { en: titleEn, bn: titleBn } }));
});

/** Right and total for each question type, over every finished sitting but the placement test. */
export const getAccuracy = cache(async (userId: number) => {
  const rows = await getDb()
    .select({
      type: questionGroups.type,
      skill: testSections.skill,
      total: count(answers.id),
      right: sql<number>`(count(*) filter (where ${answers.correct}))::int`,
    })
    .from(answers)
    .innerJoin(attempts, eq(attempts.id, answers.attemptId))
    .innerJoin(questions, eq(questions.id, answers.questionId))
    .innerJoin(questionGroups, eq(questionGroups.id, questions.groupId))
    .innerJoin(testSections, eq(testSections.id, questionGroups.sectionId))
    .where(and(eq(attempts.userId, userId), isNotNull(attempts.submittedAt), ne(attempts.paper, "placement")))
    .groupBy(questionGroups.type, testSections.skill);
  return rows;
});

export type Accuracy = Awaited<ReturnType<typeof getAccuracy>>[number];
