import { readFileSync } from "node:fs";

import { and, eq, inArray, notExists, notInArray, sql } from "drizzle-orm";

import { TESTS } from "../content/index";
import type { Db } from "../src/db/connect";
import { answers, attempts, bandTables, mistakes, questionGroups, questions, tests, testSections } from "../src/db/schema";
import { BAND_ROWS } from "../src/features/tests/bands";
import { checkTest } from "../src/features/tests/check";

type Tx = Parameters<Parameters<Db["transaction"]>[0]>[0];

const timings = JSON.parse(readFileSync("content/audio/timings.json", "utf8")) as Record<
  string,
  { seconds: number; starts: (number | null)[] }
>;

export function testRows() {
  const problems = TESTS.flatMap(checkTest).filter((problem) => problem.level === "error");
  if (problems.length > 0) {
    throw new Error(`The tests have ${problems.length} errors. Run npm run content:check to see them.`);
  }

  const sectionRows: (typeof testSections.$inferInsert)[] = [];
  const groupRows: (typeof questionGroups.$inferInsert)[] = [];
  const questionRows: (typeof questions.$inferInsert)[] = [];

  for (const test of TESTS) {
    for (const [i, section] of test.sections.entries()) {
      const sectionId = `${test.id}/${section.skill}-${section.partNo}`;
      const listening = section.skill === "listening" ? section : null;
      const timing = listening ? timings[listening.audio] : undefined;
      if (listening && !timing) throw new Error(`${listening.audio} has no recording. Run npm run audio:make`);
      sectionRows.push({
        id: sectionId,
        testId: test.id,
        position: i,
        skill: section.skill,
        partNo: section.partNo,
        title: section.title,
        passage: section.skill === "reading" ? section.passage : null,
        audio: listening?.audio ?? null,
        audioSeconds: timing?.seconds ?? null,
        speakers: listening
          ? Object.fromEntries(Object.entries(listening.speakers).map(([key, speaker]) => [key, speaker.name]))
          : null,
        script: listening?.script ?? null,
        starts: timing?.starts ?? null,
      });
      for (const [j, group] of section.groups.entries()) {
        const groupId = `${sectionId}/${j + 1}`;
        groupRows.push({
          id: groupId,
          sectionId,
          position: j,
          type: group.type,
          instruction: group.instruction,
          wordLimit: group.limit ?? null,
          title: group.title ?? null,
          layout: group.layout,
          options: group.options ?? null,
        });
        for (const question of group.questions) {
          questionRows.push({
            id: `${test.id}/${section.skill}-${question.number}`,
            groupId,
            number: question.number,
            prompt: question.prompt ?? null,
            options: question.options ?? null,
            accepted: question.accepted,
            evidence: question.evidence,
            explain: question.explain,
          });
        }
      }
    }
  }
  return { sectionRows, groupRows, questionRows };
}

/** Adds the tests, or updates them. Attempts, answers and accepted extras are never touched. */
export async function seedTests(tx: Tx): Promise<string> {
  const { sectionRows, groupRows, questionRows } = testRows();

  await tx
    .insert(tests)
    .values(
      TESTS.map((test, position) => ({
        id: test.id,
        kind: test.kind,
        position,
        titleEn: test.title.en,
        titleBn: test.title.bn,
      })),
    )
    .onConflictDoUpdate({
      target: tests.id,
      set: {
        kind: sql`excluded.kind`,
        position: sql`excluded.position`,
        titleEn: sql`excluded.title_en`,
        titleBn: sql`excluded.title_bn`,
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
        prompt: sql`excluded.prompt`,
        options: sql`excluded.options`,
        accepted: sql`excluded.accepted`,
        evidence: sql`excluded.evidence`,
        explain: sql`excluded.explain`,
      },
    });

  await removeOld(tx, questionRows.map((row) => row.id), groupRows.map((row) => row.id), sectionRows.map((row) => row.id));

  await tx.insert(bandTables).values(BAND_ROWS).onConflictDoNothing();
  return `${TESTS.length} tests with ${questionRows.length} questions`;
}

/** What is no longer in content/ goes, unless the learner has already answered it. */
async function removeOld(tx: Tx, questionIds: string[], groupIds: string[], sectionIds: string[]) {
  const old = await tx.select({ id: questions.id }).from(questions).where(notInArray(questions.id, questionIds));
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
  await tx.delete(questionGroups).where(notInArray(questionGroups.id, groupIds));
  await tx.delete(testSections).where(notInArray(testSections.id, sectionIds));
  await tx.delete(tests).where(
    and(
      notInArray(
        tests.id,
        TESTS.map((test) => test.id),
      ),
      notExists(tx.select({ id: attempts.id }).from(attempts).where(eq(attempts.testId, tests.id))),
    ),
  );
}
