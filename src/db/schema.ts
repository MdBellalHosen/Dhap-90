import { sql } from "drizzle-orm";
import {
  boolean,
  date,
  index,
  integer,
  jsonb,
  pgTable,
  real,
  serial,
  text,
  timestamp,
  unique,
} from "drizzle-orm/pg-core";

import type { DayKind, PlanTask } from "@/features/plan/types";
import type { UserSettings } from "@/features/settings/types";
import type { BandRow } from "@/features/tests/bands";
import type { Reason, Responses } from "@/features/tests/marking";
import type {
  ExamSkill,
  Layout,
  Mode,
  Option,
  Paper,
  Paragraph,
  QuestionGroup,
  QuestionType,
  ScriptItem,
  Skill,
  TestKind,
} from "@/features/tests/types";
import type { Text } from "@/lib/i18n";

export const users = pgTable("users", {
  id: serial().primaryKey(),
  email: text().notNull(),
  settings: jsonb().$type<Partial<UserSettings>>().notNull().default({}),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const modules = pgTable("modules", {
  no: integer().primaryKey(),
  titleEn: text("title_en").notNull(),
  titleBn: text("title_bn").notNull(),
  exitEn: text("exit_en").notNull(),
  exitBn: text("exit_bn").notNull(),
});

/** One row for each of the 90 days: what there is to do, for any learner. */
export const lessons = pgTable("lessons", {
  id: serial().primaryKey(),
  dayNo: integer("day_no").notNull().unique(),
  kind: text().$type<DayKind>().notNull(),
  week: integer().notNull(),
  moduleNo: integer("module_no")
    .notNull()
    .references(() => modules.no),
  level: text().notNull(),
  titleEn: text("title_en").notNull(),
  titleBn: text("title_bn").notNull(),
  tasks: jsonb().$type<PlanTask[]>().notNull(),
});

/** One learner's progress through those days. */
export const planDays = pgTable(
  "plan_days",
  {
    id: serial().primaryKey(),
    userId: integer("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    lessonId: integer("lesson_id")
      .notNull()
      .references(() => lessons.id),
    dayNo: integer("day_no").notNull(),
    date: date({ mode: "string" }).notNull(),
    tasksDone: text("tasks_done")
      .array()
      .notNull()
      .default(sql`'{}'::text[]`),
    completedAt: timestamp("completed_at", { withTimezone: true }),
  },
  (t) => [unique().on(t.userId, t.dayNo), index().on(t.userId, t.date)],
);

export const loginAttempts = pgTable(
  "login_attempts",
  {
    id: serial().primaryKey(),
    ipHash: text("ip_hash").notNull(),
    at: timestamp({ withTimezone: true }).notNull().defaultNow(),
    ok: boolean().notNull().default(false),
  },
  (t) => [index().on(t.ipHash, t.at)],
);

/* Tests. The text comes from content/ through npm run db:seed. */

export const tests = pgTable("tests", {
  id: text().primaryKey(),
  kind: text().$type<TestKind>().notNull(),
  position: integer().notNull(),
  titleEn: text("title_en").notNull(),
  titleBn: text("title_bn").notNull(),
});

export const testSections = pgTable(
  "test_sections",
  {
    id: text().primaryKey(),
    testId: text("test_id")
      .notNull()
      .references(() => tests.id),
    position: integer().notNull(),
    skill: text().$type<Skill>().notNull(),
    partNo: integer("part_no").notNull(),
    title: text().notNull(),
    passage: jsonb().$type<Paragraph[]>(),
    audio: text(),
    audioSeconds: real("audio_seconds"),
    speakers: jsonb().$type<Record<string, string>>(),
    script: jsonb().$type<ScriptItem[]>(),
    /** When each item of the script begins, in seconds. */
    starts: jsonb().$type<(number | null)[]>(),
  },
  (t) => [index().on(t.testId)],
);

export const questionGroups = pgTable(
  "question_groups",
  {
    id: text().primaryKey(),
    sectionId: text("section_id")
      .notNull()
      .references(() => testSections.id),
    position: integer().notNull(),
    type: text().$type<QuestionType>().notNull(),
    instruction: jsonb().$type<Text>().notNull(),
    wordLimit: jsonb("word_limit").$type<QuestionGroup["limit"]>(),
    title: text(),
    layout: jsonb().$type<Layout>().notNull(),
    options: jsonb().$type<Option[]>(),
  },
  (t) => [index().on(t.sectionId)],
);

export const questions = pgTable(
  "questions",
  {
    id: text().primaryKey(),
    groupId: text("group_id")
      .notNull()
      .references(() => questionGroups.id),
    number: integer().notNull(),
    prompt: text(),
    options: jsonb().$type<Option[]>(),
    accepted: text().array().notNull(),
    /** Added with "My answer is also right". A new seed leaves these alone. */
    extraAccepted: text("extra_accepted")
      .array()
      .notNull()
      .default(sql`'{}'::text[]`),
    evidence: text().notNull(),
    explain: jsonb().$type<Text>().notNull(),
  },
  (t) => [index().on(t.groupId)],
);

export const attempts = pgTable(
  "attempts",
  {
    id: serial().primaryKey(),
    userId: integer("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    testId: text("test_id")
      .notNull()
      .references(() => tests.id),
    paper: text().$type<Paper>().notNull(),
    mode: text().$type<Mode>().notNull(),
    /** Part numbers, when only some parts of a paper are taken. */
    parts: integer().array(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    /** The clock runs from here, not from when the page was opened. */
    startedAt: timestamp("started_at", { withTimezone: true }),
    deadlineAt: timestamp("deadline_at", { withTimezone: true }),
    submittedAt: timestamp("submitted_at", { withTimezone: true }),
    responses: jsonb().$type<Responses>().notNull().default({}),
    /** Goes up with every change, so an old tab cannot undo newer answers. */
    revision: integer().notNull().default(0),
    /** Seconds spent on each part. */
    partSeconds: jsonb("part_seconds").$type<Record<string, number>>().notNull().default({}),
    raw: integer(),
    max: integer(),
    band: real(),
  },
  (t) => [index().on(t.userId, t.submittedAt)],
);

export const answers = pgTable(
  "answers",
  {
    id: serial().primaryKey(),
    attemptId: integer("attempt_id")
      .notNull()
      .references(() => attempts.id, { onDelete: "cascade" }),
    questionId: text("question_id")
      .notNull()
      .references(() => questions.id),
    value: text().notNull(),
    correct: boolean().notNull(),
    reason: text().$type<Reason>(),
  },
  (t) => [unique().on(t.attemptId, t.questionId), index().on(t.questionId)],
);

/** Filled once by the seed, then free to change by hand. */
export const bandTables = pgTable(
  "band_tables",
  {
    id: serial().primaryKey(),
    paper: text().$type<BandRow["paper"]>().notNull(),
    rawMin: integer("raw_min").notNull(),
    rawMax: integer("raw_max").notNull(),
    band: real().notNull(),
  },
  (t) => [unique().on(t.paper, t.band)],
);

/** The Error Log: a wrong answer from a test, or something the learner typed in. */
export const mistakes = pgTable(
  "mistakes",
  {
    id: serial().primaryKey(),
    userId: integer("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    questionId: text("question_id").references(() => questions.id),
    skill: text().$type<ExamSkill>().notNull(),
    lastValue: text("last_value").notNull().default(""),
    reason: text().$type<Reason>(),
    note: text().notNull().default(""),
    /** For typed entries: what the right answer was. */
    rightAnswer: text("right_answer").notNull().default(""),
    /** 0, 1 or 2: the wait is 2, 7, then 21 days. */
    step: integer().notNull().default(0),
    dueOn: date("due_on", { mode: "string" }).notNull(),
    timesWrong: integer("times_wrong").notNull().default(1),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    fixedAt: timestamp("fixed_at", { withTimezone: true }),
  },
  (t) => [unique().on(t.userId, t.questionId), index().on(t.userId, t.dueOn)],
);

/** Scores from tests in the learner's own books. */
export const bookScores = pgTable(
  "book_scores",
  {
    id: serial().primaryKey(),
    userId: integer("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    book: text().notNull(),
    testNo: integer("test_no").notNull(),
    skill: text().$type<ExamSkill>().notNull(),
    raw: integer(),
    band: real(),
    takenOn: date("taken_on", { mode: "string" }).notNull(),
  },
  (t) => [index().on(t.userId, t.takenOn)],
);
