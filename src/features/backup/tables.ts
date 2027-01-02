import "server-only";

import { and, eq, getTableColumns, inArray, isNotNull, isNull, or, sql } from "drizzle-orm";
import type { PgTable } from "drizzle-orm/pg-core";

import type { Db } from "@/db/connect";
import {
  aiScores,
  answers,
  attempts,
  bandTables,
  bookScores,
  calibrationEssays,
  changeLog,
  chatMessages,
  mistakes,
  mockRuns,
  planDays,
  practiceResults,
  questionGroups,
  questions,
  recordings,
  studyLessons,
  submissions,
  talks,
  tests,
  testSections,
  users,
  wordReviews,
  words,
} from "@/db/schema";

import type { Row } from "./file";

/* What a backup holds: everything the learner made, and nothing that the seed puts back by itself. */

type Conn = Db | Parameters<Parameters<Db["transaction"]>[0]>[0];

const ownTests = (db: Conn, user: number) => db.select({ id: tests.id }).from(tests).where(eq(tests.userId, user));
const ownSections = (db: Conn, user: number) =>
  db.select({ id: testSections.id }).from(testSections).where(inArray(testSections.testId, ownTests(db, user)));
const ownGroups = (db: Conn, user: number) =>
  db.select({ id: questionGroups.id }).from(questionGroups).where(inArray(questionGroups.sectionId, ownSections(db, user)));
const ownAttempts = (db: Conn, user: number) => db.select({ id: attempts.id }).from(attempts).where(eq(attempts.userId, user));
const ownWork = (db: Conn, user: number) => db.select({ id: submissions.id }).from(submissions).where(eq(submissions.userId, user));

/** The sound stays out: it would make the file many times larger. The words that were said are in it. */
const { data: _sound, ...recordingColumns } = getTableColumns(recordings);
void _sound;

/** Rows of the learner, in an order in which they can be put back: what others point to comes first. */
export const SAVED = {
  tests: { table: tests, rows: (db: Conn, user: number) => db.select().from(tests).where(eq(tests.userId, user)) },
  testSections: {
    table: testSections,
    rows: (db: Conn, user: number) => db.select().from(testSections).where(inArray(testSections.testId, ownTests(db, user))),
  },
  questionGroups: {
    table: questionGroups,
    rows: (db: Conn, user: number) => db.select().from(questionGroups).where(inArray(questionGroups.sectionId, ownSections(db, user))),
  },
  questions: {
    table: questions,
    rows: (db: Conn, user: number) => db.select().from(questions).where(inArray(questions.groupId, ownGroups(db, user))),
  },
  studyLessons: { table: studyLessons, rows: (db: Conn, user: number) => db.select().from(studyLessons).where(eq(studyLessons.userId, user)) },
  words: { table: words, rows: (db: Conn, user: number) => db.select().from(words).where(eq(words.userId, user)) },
  planDays: { table: planDays, rows: (db: Conn, user: number) => db.select().from(planDays).where(eq(planDays.userId, user)) },
  wordReviews: { table: wordReviews, rows: (db: Conn, user: number) => db.select().from(wordReviews).where(eq(wordReviews.userId, user)) },
  practiceResults: {
    table: practiceResults,
    rows: (db: Conn, user: number) => db.select().from(practiceResults).where(eq(practiceResults.userId, user)),
  },
  bookScores: { table: bookScores, rows: (db: Conn, user: number) => db.select().from(bookScores).where(eq(bookScores.userId, user)) },
  mockRuns: { table: mockRuns, rows: (db: Conn, user: number) => db.select().from(mockRuns).where(eq(mockRuns.userId, user)) },
  attempts: { table: attempts, rows: (db: Conn, user: number) => db.select().from(attempts).where(eq(attempts.userId, user)) },
  answers: {
    table: answers,
    rows: (db: Conn, user: number) => db.select().from(answers).where(inArray(answers.attemptId, ownAttempts(db, user))),
  },
  mistakes: { table: mistakes, rows: (db: Conn, user: number) => db.select().from(mistakes).where(eq(mistakes.userId, user)) },
  submissions: {
    table: submissions,
    rows: (db: Conn, user: number) => db.select().from(submissions).where(eq(submissions.userId, user)).orderBy(submissions.id),
  },
  recordings: {
    table: recordings,
    rows: (db: Conn, user: number) => db.select(recordingColumns).from(recordings).where(eq(recordings.userId, user)),
  },
  aiScores: {
    table: aiScores,
    rows: (db: Conn, user: number) => db.select().from(aiScores).where(inArray(aiScores.submissionId, ownWork(db, user))),
  },
  calibrationEssays: {
    table: calibrationEssays,
    rows: (db: Conn, user: number) => db.select().from(calibrationEssays).where(eq(calibrationEssays.userId, user)),
  },
  chatMessages: {
    table: chatMessages,
    rows: (db: Conn, user: number) => db.select().from(chatMessages).where(eq(chatMessages.userId, user)),
  },
  talks: { table: talks, rows: (db: Conn, user: number) => db.select().from(talks).where(eq(talks.userId, user)) },
  changeLog: { table: changeLog, rows: (db: Conn, user: number) => db.select().from(changeLog).where(eq(changeLog.userId, user)) },
} satisfies Record<string, { table: PgTable; rows: (db: Conn, user: number) => PromiseLike<Row[]> }>;

export type SavedName = keyof typeof SAVED;
export const SAVED_NAMES = Object.keys(SAVED) as SavedName[];

/** What was changed in content that comes with the app. It is put back into rows that are there already. */
export const CHANGED = {
  settings: (db: Conn, user: number) => db.select({ settings: users.settings }).from(users).where(eq(users.id, user)),
  changedQuestions: (db: Conn, user: number) =>
    db
      .select({
        id: questions.id,
        prompt: questions.prompt,
        accepted: questions.accepted,
        extraAccepted: questions.extraAccepted,
        explain: questions.explain,
        edited: questions.edited,
      })
      .from(questions)
      .innerJoin(questionGroups, eq(questionGroups.id, questions.groupId))
      .innerJoin(testSections, eq(testSections.id, questionGroups.sectionId))
      .innerJoin(tests, eq(tests.id, testSections.testId))
      .where(and(sql`${tests.userId} is distinct from ${user}`, or(questions.edited, sql`cardinality(${questions.extraAccepted}) > 0`))),
  changedLessons: (db: Conn) =>
    db
      .select({ id: studyLessons.id, titleEn: studyLessons.titleEn, titleBn: studyLessons.titleBn, body: studyLessons.body })
      .from(studyLessons)
      .where(and(isNull(studyLessons.userId), eq(studyLessons.edited, true))),
  changedWords: (db: Conn) =>
    db
      .select({
        id: words.id,
        bn: words.bn,
        meaning: words.meaning,
        example: words.example,
        exampleBn: words.exampleBn,
        goesWith: words.goesWith,
      })
      .from(words)
      .where(and(isNull(words.userId), eq(words.edited, true))),
  bandTables: (db: Conn) =>
    db
      .select({ paper: bandTables.paper, band: bandTables.band, rawMin: bandTables.rawMin, rawMax: bandTables.rawMax })
      .from(bandTables)
      .where(isNotNull(bandTables.band)),
} satisfies Record<string, (db: Conn, user: number) => PromiseLike<Row[]>>;

export type ChangedName = keyof typeof CHANGED;
