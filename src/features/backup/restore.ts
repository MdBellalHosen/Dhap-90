import "server-only";

import { and, eq, getTableColumns, getTableName, inArray, isNull, sql } from "drizzle-orm";
import type { PgColumn } from "drizzle-orm/pg-core";

import { getDb } from "@/db";
import type { Db } from "@/db/connect";
import { bandTables, lessons, prompts, questionGroups, questions, studyLessons, testSections, tests, users, words } from "@/db/schema";

import type { BackupFile, Row } from "./file";
import { SAVED, SAVED_NAMES, type SavedName } from "./tables";

type Tx = Parameters<Parameters<Db["transaction"]>[0]>[0];

/** Which table a column points to. Rows whose other half is gone from the app are left out. */
const POINTS_TO: Partial<Record<SavedName, Record<string, "tests" | "questions" | "words" | "studyLessons" | "prompts" | SavedName>>> = {
  testSections: { testId: "tests" },
  questionGroups: { sectionId: "testSections" },
  questions: { groupId: "questionGroups" },
  wordReviews: { wordId: "words" },
  mockRuns: { testId: "tests" },
  attempts: { testId: "tests", runId: "mockRuns" },
  answers: { attemptId: "attempts", questionId: "questions" },
  mistakes: { questionId: "questions" },
  submissions: { lessonId: "studyLessons", attemptId: "attempts", promptId: "prompts", versionOf: "submissions" },
  recordings: { attemptId: "attempts", lessonId: "studyLessons" },
  aiScores: { submissionId: "submissions" },
};

const TEXT_IDS = { tests, questions, words, studyLessons, prompts, testSections, questionGroups };

/** Takes the columns the table has, and turns times back into times. A missing one gets its default. */
function clean(columns: Record<string, PgColumn>, row: Row): Row {
  const out: Row = {};
  for (const [key, column] of Object.entries(columns)) {
    const value = row[key];
    if (value === undefined) continue;
    out[key] = value !== null && column.dataType === "date" ? new Date(String(value)) : value;
  }
  return out;
}

async function removeAll(tx: Tx, user: number) {
  // The other way round, so that nothing points to a row that has just gone.
  for (const name of [...SAVED_NAMES].reverse()) {
    const { table } = SAVED[name];
    const columns = getTableColumns(table) as Record<string, PgColumn>;
    // Answers, scores and the parts of tests have no owner of their own.
    if (columns.userId) {
      if (name === "tests") await removeOwnTests(tx, user);
      await tx.delete(table).where(eq(columns.userId, user));
    }
  }
}

async function removeOwnTests(tx: Tx, user: number) {
  const mine = tx.select({ id: tests.id }).from(tests).where(eq(tests.userId, user));
  const sections = tx.select({ id: testSections.id }).from(testSections).where(inArray(testSections.testId, mine));
  const groups = tx.select({ id: questionGroups.id }).from(questionGroups).where(inArray(questionGroups.sectionId, sections));
  await tx.delete(questions).where(inArray(questions.groupId, groups));
  await tx.delete(questionGroups).where(inArray(questionGroups.sectionId, sections));
  await tx.delete(testSections).where(inArray(testSections.testId, mine));
}

/** Puts a backup in the place of what is there now. Either all of it arrives, or nothing changes. */
export async function restoreBackup(user: number, file: BackupFile): Promise<{ left: number }> {
  return getDb().transaction(async (tx) => {
    await removeAll(tx, user);

    const known = new Map<string, Set<unknown>>();
    for (const [name, table] of Object.entries(TEXT_IDS)) {
      known.set(name, new Set((await tx.select({ id: table.id }).from(table)).map((row) => row.id)));
    }
    const days = new Map((await tx.select({ id: lessons.id, dayNo: lessons.dayNo }).from(lessons)).map((row) => [row.dayNo, row.id]));
    let left = 0;

    for (const name of SAVED_NAMES) {
      const { table } = SAVED[name];
      const columns = getTableColumns(table) as Record<string, PgColumn>;
      const ids = known.get(name) ?? new Set();
      known.set(name, ids);
      const rows: Row[] = [];
      for (const one of file.tables[name] ?? []) {
        const row = clean(columns, one);
        const complete = Object.entries(POINTS_TO[name] ?? {}).every(([key, to]) => row[key] == null || known.get(to)?.has(row[key]));
        if (columns.userId) row.userId = user;
        // The days of the plan have other numbers in another database.
        if (name === "planDays") row.lessonId = days.get(row.dayNo as number);
        if (!complete || (name === "planDays" && !row.lessonId)) {
          left += 1;
          continue;
        }
        ids.add(row.id);
        rows.push(row);
      }
      // PostgreSQL takes 65,535 values in one statement.
      for (let i = 0; i < rows.length; i += 500) await tx.insert(table).values(rows.slice(i, i + 500) as never);
      if (columns.id?.columnType === "PgSerial") {
        const sequence = sql`pg_get_serial_sequence(${getTableName(table)}, 'id')`;
        await tx.execute(sql`select setval(${sequence}, greatest((select coalesce(max(id), 0) from ${table}), 1))`);
      }
    }

    await putBackChanges(tx, user, file);
    return { left };
  });
}

/** Corrections to content that comes with the app. Later corrections to other rows stay as they are. */
async function putBackChanges(tx: Tx, user: number, file: BackupFile) {
  const rows = (name: string) => file.tables[name] ?? [];
  const pick = (columns: Record<string, PgColumn>, { id: _id, ...row }: Row) => {
    void _id;
    return clean(columns, row);
  };

  await tx.update(questions).set({ extraAccepted: [] }).where(sql`cardinality(${questions.extraAccepted}) > 0 and ${questions.id} not like 'own-%'`);
  for (const row of rows("changedQuestions")) {
    // The text comes back only if the learner changed it. Otherwise a newer version of the app knows better.
    const { extraAccepted, ...text } = row;
    await tx
      .update(questions)
      .set(pick(getTableColumns(questions), row.edited ? row : { id: text.id, extraAccepted }))
      .where(eq(questions.id, String(row.id)));
  }
  for (const row of rows("changedLessons")) {
    await tx
      .update(studyLessons)
      .set({ ...pick(getTableColumns(studyLessons), row), edited: true })
      .where(and(eq(studyLessons.id, String(row.id)), isNull(studyLessons.userId)));
  }
  for (const row of rows("changedWords")) {
    await tx
      .update(words)
      .set({ ...pick(getTableColumns(words), row), edited: true })
      .where(and(eq(words.id, String(row.id)), isNull(words.userId)));
  }
  for (const row of rows("bandTables")) {
    await tx
      .update(bandTables)
      .set({ rawMin: Number(row.rawMin), rawMax: Number(row.rawMax) })
      .where(and(eq(bandTables.paper, row.paper as (typeof bandTables.$inferSelect)["paper"]), eq(bandTables.band, Number(row.band))));
  }
  const settings = rows("settings")[0]?.settings;
  if (settings && typeof settings === "object") {
    await tx.update(users).set({ settings }).where(eq(users.id, user));
  }
}
