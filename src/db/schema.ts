import { sql } from "drizzle-orm";
import {
  type AnyPgColumn,
  boolean,
  customType,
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

import type { ChatAction } from "@/features/chat/types";
import type { Clip, LessonBody, LessonKind, Slot } from "@/features/lessons/types";
import type { Cause, MockAdvice, Screen } from "@/features/mock/types";
import type { DayKind, PlanTask } from "@/features/plan/types";
import type { PromptBody, WritingForm } from "@/features/prompts/types";
import type { Criterion, Feedback, Fluency, ScoreState } from "@/features/scoring/types";
import type { UserSettings } from "@/features/settings/types";
import type { TalkFeedback, TalkTurn } from "@/features/talk/types";
import type { BandRow } from "@/features/tests/bands";
import type { Reason, Responses } from "@/features/tests/marking";
import type {
  Exam,
  ExamSkill,
  Layout,
  LogSkill,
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
import type { PartOfSpeech } from "@/features/words/types";
import type { Lang, Text } from "@/lib/i18n";

const bytea = customType<{ data: Buffer }>({ dataType: () => "bytea" });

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
  /** Ids in `prompts`, in the order of the exam. */
  writing: text().array().notNull().default(sql`'{}'::text[]`),
  speaking: text().array().notNull().default(sql`'{}'::text[]`),
  /** The Writing tasks for General Training, where they differ. */
  writingGeneral: text("writing_general").array().notNull().default(sql`'{}'::text[]`),
  /** Null for the tests that come with the app. */
  userId: integer("user_id").references(() => users.id, { onDelete: "cascade" }),
  archivedAt: timestamp("archived_at", { withTimezone: true }),
});

/** Writing tasks, Speaking topics and cue cards. */
export const prompts = pgTable(
  "prompts",
  {
    id: text().primaryKey(),
    skill: text().$type<"writing" | "speaking">().notNull(),
    part: integer().$type<1 | 2>().notNull(),
    position: integer().notNull(),
    form: text().$type<WritingForm>(),
    topic: text().notNull(),
    titleEn: text("title_en").notNull(),
    titleBn: text("title_bn").notNull(),
    body: jsonb().$type<PromptBody>().notNull(),
    audio: text(),
  },
  (t) => [index().on(t.skill, t.part)],
);

export const testSections = pgTable(
  "test_sections",
  {
    id: text().primaryKey(),
    testId: text("test_id")
      .notNull()
      .references(() => tests.id),
    position: integer().notNull(),
    skill: text().$type<Skill>().notNull(),
    /** Null when both versions of the exam share it, or only Academic has one. */
    exam: text().$type<Exam>(),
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
    /** Changed in the chat. A new seed then leaves the text alone. */
    edited: boolean().notNull().default(false),
  },
  (t) => [index().on(t.groupId)],
);

/** One go at a whole mock test. Its papers are the attempts that point to it. */
export const mockRuns = pgTable(
  "mock_runs",
  {
    id: serial().primaryKey(),
    userId: integer("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    testId: text("test_id")
      .notNull()
      .references(() => tests.id),
    startedAt: timestamp("started_at", { withTimezone: true }).notNull().defaultNow(),
    /** What the AI advised after the run. The numbers on the report come from the papers themselves. */
    advice: jsonb().$type<MockAdvice>(),
    /** What `advice` was made from: when a paper is scored later, it is out of date. */
    adviceFor: text("advice_for"),
  },
  (t) => [index().on(t.userId, t.startedAt)],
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
    /** Which version of Reading or Writing it was. Always "academic" for the papers both share. */
    exam: text().$type<Exam>().notNull().default("academic"),
    mode: text().$type<Mode>().notNull(),
    /** Part numbers, when only some parts of a paper are taken. */
    parts: integer().array(),
    /** Writing and Speaking: ids in `prompts`, in the order they are taken. */
    prompts: text().array(),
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
    runId: integer("run_id").references(() => mockRuns.id, { onDelete: "set null" }),
    /** What it was taken on: a result from a phone is not the same as one from a computer. */
    screen: text().$type<Screen>(),
  },
  (t) => [index().on(t.userId, t.submittedAt), index().on(t.runId)],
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
    /** A lost question tried again without a clock, before the answers were shown. */
    second: text(),
    secondRight: boolean("second_right"),
    /** Why it was lost, in the learner's own judgement. */
    cause: text().$type<Cause>(),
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
    /** From a lesson: "g-01/3" is the third exercise of lesson g-01. */
    exerciseKey: text("exercise_key"),
    skill: text().$type<LogSkill>().notNull(),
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
  (t) => [
    unique().on(t.userId, t.questionId),
    unique().on(t.userId, t.exerciseKey),
    index().on(t.userId, t.dueOn),
  ],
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

/* Learning. Lessons and words come from content/ through npm run db:seed. */

export const studyLessons = pgTable(
  "study_lessons",
  {
    id: text().primaryKey(),
    kind: text().$type<LessonKind>().notNull(),
    position: integer().notNull(),
    dayNo: integer("day_no"),
    slot: text().$type<Slot>(),
    /** Null when everybody learns it. */
    exam: text().$type<Exam>(),
    titleEn: text("title_en").notNull(),
    titleBn: text("title_bn").notNull(),
    minutes: integer().notNull(),
    body: jsonb().$type<LessonBody>().notNull(),
    edited: boolean().notNull().default(false),
    /** For a lesson made in the chat. */
    userId: integer("user_id").references(() => users.id, { onDelete: "cascade" }),
    archivedAt: timestamp("archived_at", { withTimezone: true }),
  },
  (t) => [index().on(t.dayNo)],
);

export const words = pgTable(
  "words",
  {
    id: text().primaryKey(),
    /** Null for the words that come with the app. */
    userId: integer("user_id").references(() => users.id, { onDelete: "cascade" }),
    position: integer().notNull().default(0),
    en: text().notNull(),
    pos: text().$type<PartOfSpeech>().notNull(),
    bn: text().notNull(),
    meaning: text().notNull().default(""),
    example: text().notNull().default(""),
    exampleBn: text("example_bn").notNull().default(""),
    goesWith: text("goes_with").notNull().default(""),
    ipa: text().notNull().default(""),
    dayNo: integer("day_no"),
    /** "people-1": the set of a word deck, for words outside the plan days. */
    setId: text("set_id"),
    audio: text(),
    clip: jsonb().$type<Clip>(),
    /** For own words: the test or page where the word was met. */
    source: text().notNull().default(""),
    edited: boolean().notNull().default(false),
    archivedAt: timestamp("archived_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index().on(t.dayNo), index().on(t.setId), index().on(t.userId)],
);

/** One learner's memory of one word. */
export const wordReviews = pgTable(
  "word_reviews",
  {
    id: serial().primaryKey(),
    userId: integer("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    wordId: text("word_id")
      .notNull()
      .references(() => words.id, { onDelete: "cascade" }),
    /** 0 to 5: the wait is 1, 3, 7, 14, 30, then 60 days. */
    step: integer().notNull().default(0),
    /** Null when the word is known for good. */
    dueOn: date("due_on", { mode: "string" }),
    right: integer().notNull().default(0),
    wrong: integer().notNull().default(0),
    /** The learner's own sentence with the word. */
    sentence: text().notNull().default(""),
    lastAt: timestamp("last_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [unique().on(t.userId, t.wordId), index().on(t.userId, t.dueOn)],
);

export type PracticeKind =
  | "lesson"
  | "dictation"
  | "numbers"
  | "speed"
  | "collocations"
  | "slips"
  | "paraphrase"
  | "bangla"
  | "sounds"
  | "shadowing"
  | "chart"
  | "tone"
  | "typing"
  | "challenge"
  | "talk"
  | "grammar_check"
  | "verbs"
  | "families"
  | "prove"
  | "find"
  | "five"
  | "same"
  | "unpack"
  | "small"
  | "traps"
  | "replay"
  | "ear"
  | "laps"
  | "minute"
  | "quick"
  | "describe";

/** Every finished lesson and short practice, one row each time. */
export const practiceResults = pgTable(
  "practice_results",
  {
    id: serial().primaryKey(),
    userId: integer("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    kind: text().$type<PracticeKind>().notNull(),
    key: text().notNull(),
    score: integer().notNull(),
    total: integer().notNull(),
    /** Speed reading and typing: words in a minute. */
    speed: integer(),
    doneOn: date("done_on", { mode: "string" }).notNull(),
    doneAt: timestamp("done_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index().on(t.userId, t.kind, t.key)],
);

/**
 * One piece of writing or speaking: a lesson's task, one task of a test, or a new version of an older one.
 * For speaking, one row covers the whole sitting and `text` is what was said.
 */
export const submissions = pgTable(
  "submissions",
  {
    id: serial().primaryKey(),
    userId: integer("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    skill: text().$type<"writing" | "speaking">().notNull().default("writing"),
    lessonId: text("lesson_id").references(() => studyLessons.id),
    attemptId: integer("attempt_id").references(() => attempts.id, { onDelete: "cascade" }),
    promptId: text("prompt_id").references(() => prompts.id),
    /** The first version of this essay. */
    versionOf: integer("version_of").references((): AnyPgColumn => submissions.id, { onDelete: "cascade" }),
    text: text().notNull(),
    wordCount: integer("word_count").notNull(),
    state: text().$type<ScoreState>().notNull().default("none"),
    /** Why the last try failed, in words the learner can use. */
    problem: jsonb().$type<Text>(),
    stateAt: timestamp("state_at", { withTimezone: true }).notNull().defaultNow(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [unique().on(t.userId, t.lessonId), unique().on(t.attemptId, t.promptId), index().on(t.versionOf)],
);

/** One spoken answer. Kept here and not in a file store, so the app needs no other service. */
export const recordings = pgTable(
  "recordings",
  {
    id: serial().primaryKey(),
    userId: integer("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    attemptId: integer("attempt_id").references(() => attempts.id, { onDelete: "cascade" }),
    lessonId: text("lesson_id").references(() => studyLessons.id),
    /** Counts through the whole sitting, from 1. */
    no: integer().notNull(),
    part: integer().notNull(),
    question: text().notNull(),
    mime: text().notNull(),
    seconds: real().notNull(),
    /** Silences of a second or more inside the answer, counted in the browser. */
    pauses: integer().notNull().default(0),
    size: integer().notNull(),
    /** Null after the learner has deleted the sound and kept the words. */
    data: bytea(),
    transcript: text(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [unique().on(t.attemptId, t.no), unique().on(t.userId, t.lessonId)],
);

/** Every score the AI gave. The newest counts. */
export const aiScores = pgTable(
  "ai_scores",
  {
    id: serial().primaryKey(),
    submissionId: integer("submission_id")
      .notNull()
      .references(() => submissions.id, { onDelete: "cascade" }),
    provider: text().notNull(),
    model: text().notNull(),
    /** Changes when the instructions to the AI change. */
    rules: text().notNull(),
    criteria: jsonb().$type<Criterion[]>().notNull(),
    /** The average of the criteria, before rounding. Null for lesson tasks, which get no band. */
    average: real(),
    /** After the correction from the Calibrate page. */
    offset: real().notNull().default(0),
    feedback: jsonb().$type<Feedback>().notNull(),
    fluency: jsonb().$type<Fluency>(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index().on(t.submissionId)],
);

/** A conversation with the AI examiner. The sound is never kept, only the words. */
export const talks = pgTable(
  "talks",
  {
    id: serial().primaryKey(),
    userId: integer("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    /** The topic or the cue card the theme comes from. */
    promptId: text("prompt_id").notNull(),
    theme: jsonb().$type<Text>().notNull(),
    /** Part 1 is about the learner, Part 3 about the world. */
    part: integer().$type<1 | 3>().notNull(),
    /** How many questions the learner asked for. */
    wanted: integer().notNull(),
    /** Questions with an answer. Goes up by one each time, so an answer that is sent twice counts once. */
    answered: integer().notNull().default(0),
    turns: jsonb().$type<TalkTurn[]>().notNull(),
    feedback: jsonb().$type<TalkFeedback>(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    finishedAt: timestamp("finished_at", { withTimezone: true }),
  },
  (t) => [index().on(t.userId, t.id)],
);

/** A browser that may show reminders. */
export const pushDevices = pgTable(
  "push_devices",
  {
    id: serial().primaryKey(),
    userId: integer("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    /** Where the browser's own service takes messages for it. */
    endpoint: text().notNull().unique(),
    p256dh: text().notNull(),
    auth: text().notNull(),
    /** "Chrome on Android", so the learner knows which one it is. */
    name: text().notNull(),
    lang: text().$type<Lang>().notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index().on(t.userId)],
);

/** Messages that were sent, so that none is sent twice. */
export const notices = pgTable(
  "notices",
  {
    id: serial().primaryKey(),
    userId: integer("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    kind: text().$type<"day" | "week">().notNull(),
    day: date({ mode: "string" }).notNull(),
    /** The time the learner chose, as an hour from 0 to 23. */
    hour: integer().notNull(),
    sentAt: timestamp("sent_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [unique().on(t.userId, t.kind, t.day, t.hour)],
);

/** What the app makes for itself once and then needs again: the keys that sign reminders. */
export const appKeys = pgTable("app_keys", {
  name: text().primaryKey(),
  value: jsonb().$type<unknown>().notNull(),
});

/** An essay whose band is known from an examiner, to measure the AI against. */
export const calibrationEssays = pgTable("calibration_essays", {
  id: serial().primaryKey(),
  userId: integer("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  part: integer().$type<1 | 2>().notNull(),
  question: text().notNull(),
  text: text().notNull(),
  known: real().notNull(),
  /** What the AI said the last time, and which one it was. */
  given: real(),
  model: text(),
  rules: text(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

/** One request to an AI service. No text is kept, only what it cost. */
export const aiCalls = pgTable(
  "ai_calls",
  {
    id: serial().primaryKey(),
    at: timestamp({ withTimezone: true }).notNull().defaultNow(),
    purpose: text().notNull(),
    provider: text().notNull(),
    model: text().notNull(),
    /** HTTP status, or 0 when no answer came. */
    status: integer().notNull(),
    ms: integer().notNull(),
    tokensIn: integer("tokens_in").notNull().default(0),
    tokensOut: integer("tokens_out").notNull().default(0),
  },
  (t) => [index().on(t.at)],
);

export const chatMessages = pgTable(
  "chat_messages",
  {
    id: serial().primaryKey(),
    userId: integer("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    role: text().$type<"user" | "assistant">().notNull(),
    content: text().notNull(),
    /** What the assistant did or offers to do. */
    actions: jsonb().$type<ChatAction[]>().notNull().default([]),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index().on(t.userId, t.id)],
);

/** Every change made in the chat, with what was there before. */
export const changeLog = pgTable(
  "change_log",
  {
    id: serial().primaryKey(),
    userId: integer("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    action: text().notNull(),
    label: jsonb().$type<Text>().notNull(),
    before: jsonb().$type<unknown>(),
    after: jsonb().$type<unknown>(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    undoneAt: timestamp("undone_at", { withTimezone: true }),
  },
  (t) => [index().on(t.userId, t.id)],
);
