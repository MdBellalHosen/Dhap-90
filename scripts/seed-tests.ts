import { readFileSync } from "node:fs";

import { and, eq, inArray, isNull, like, ne, not, notExists, notInArray, sql } from "drizzle-orm";

import { TESTS } from "../content/index";
import type { Db } from "../src/db/connect";
import { answers, attempts, bandTables, mistakes, questionGroups, questions, tests, testSections } from "../src/db/schema";
import { BAND_ROWS } from "../src/features/tests/bands";
import { checkTest } from "../src/features/tests/check";
import { testRows } from "../src/features/tests/rows";
import { unlessEdited } from "./seed-learning";
import { checkTestPrompts } from "./seed-prompts";

type Tx = Parameters<Parameters<Db["transaction"]>[0]>[0];

const timings = JSON.parse(readFileSync("content/audio/timings.json", "utf8")) as Record<
  string,
  { seconds: number; starts: (number | null)[] }
>;

function allRows() {
  const problems = [
    ...TESTS.flatMap(checkTest).filter((problem) => problem.level === "error"),
    ...checkTestPrompts(TESTS),
  ];
  if (problems.length > 0) {
    throw new Error(`The tests have ${problems.length} errors. Run npm run content:check to see them.`);
  }
  return testRows(TESTS, timings);
}

/** Adds the tests, or updates them. Attempts, answers and accepted extras are never touched. */
export async function seedTests(tx: Tx): Promise<string> {
  const { sectionRows, groupRows, questionRows } = allRows();

  await tx
    .insert(tests)
    .values(
      TESTS.map((test, position) => ({
        id: test.id,
        kind: test.kind,
        position,
        titleEn: test.title.en,
        titleBn: test.title.bn,
        writing: test.writing ?? [],
        speaking: test.speaking ?? [],
        writingGeneral: test.general?.writing ?? [],
      })),
    )
    .onConflictDoUpdate({
      target: tests.id,
      set: {
        kind: sql`excluded.kind`,
        position: sql`excluded.position`,
        titleEn: sql`excluded.title_en`,
        titleBn: sql`excluded.title_bn`,
        writing: sql`excluded.writing`,
        speaking: sql`excluded.speaking`,
        writingGeneral: sql`excluded.writing_general`,
      },
    });

  await tx
    .insert(testSections)
    .values(sectionRows)
    .onConflictDoUpdate({
      target: testSections.id,
      set: {
        position: sql`excluded.position`,
        title: sql`excluded.title`,
        passage: sql`excluded.passage`,
        audio: sql`excluded.audio`,
        audioSeconds: sql`excluded.audio_seconds`,
        speakers: sql`excluded.speakers`,
        script: sql`excluded.script`,
        starts: sql`excluded.starts`,
      },
    });

  await tx
    .insert(questionGroups)
    .values(groupRows)
    .onConflictDoUpdate({
      target: questionGroups.id,
      set: {
        position: sql`excluded.position`,
        type: sql`excluded.type`,
        instruction: sql`excluded.instruction`,
        wordLimit: sql`excluded.word_limit`,
        title: sql`excluded.title`,
        layout: sql`excluded.layout`,
        options: sql`excluded.options`,
      },
    });

  await tx
    .insert(questions)
    .values(questionRows)
    .onConflictDoUpdate({
      target: questions.id,
      set: {
        groupId: sql`excluded.group_id`,
        number: sql`excluded.number`,
        prompt: unlessEdited(questions.edited, questions.prompt, "prompt"),
        options: sql`excluded.options`,
        accepted: unlessEdited(questions.edited, questions.accepted, "accepted"),
        evidence: sql`excluded.evidence`,
        explain: unlessEdited(questions.edited, questions.explain, "explain"),
      },
    });

  await removeOld(tx, questionRows.map((row) => row.id), groupRows.map((row) => row.id), sectionRows.map((row) => row.id));

  await tx.insert(bandTables).values(BAND_ROWS).onConflictDoNothing();
  return `${TESTS.length} tests with ${questionRows.length} questions`;
}

/** What is no longer in content/ goes, unless the learner has already answered it. */
async function removeOld(tx: Tx, questionIds: string[], groupIds: string[], sectionIds: string[]) {
  // Tests made in the chat have ids that begin with "own-".
  const old = await tx
    .select({ id: questions.id })
    .from(questions)
    .where(and(notInArray(questions.id, questionIds), not(like(questions.id, "own-%"))));
  if (old.length > 0) {
    const ids = old.map((row) => row.id);
    const [used] = await tx
      .select({ id: questions.id })
      .from(questions)
      .leftJoin(answers, eq(answers.questionId, questions.id))
      .leftJoin(mistakes, eq(mistakes.questionId, questions.id))
      .where(and(inArray(questions.id, ids), sql`(${answers.id} is not null or ${mistakes.id} is not null)`))
      .limit(1);
    if (used) {
      throw new Error(
        `${used.id} is gone from content/, but it has been answered. Put it back, or give the changed test a new id.`,
      );
    }
    await tx.delete(questions).where(inArray(questions.id, ids));
  }
  await tx
    .delete(questionGroups)
    .where(and(notInArray(questionGroups.id, groupIds), not(like(questionGroups.id, "own-%"))));
  await tx.delete(testSections).where(and(notInArray(testSections.id, sectionIds), not(like(testSections.id, "own-%"))));
  await tx.delete(tests).where(
    and(
      notInArray(
        tests.id,
        TESTS.map((test) => test.id),
      ),
      ne(tests.kind, "bank"),
      isNull(tests.userId),
      notExists(tx.select({ id: attempts.id }).from(attempts).where(eq(attempts.testId, tests.id))),
    ),
  );
}
