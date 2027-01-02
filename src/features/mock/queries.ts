import "server-only";

import { and, asc, desc, eq, inArray } from "drizzle-orm";
import { cache } from "react";

import { getDb } from "@/db";
import { aiScores, answers, attempts, mockRuns, questionGroups, questions, submissions, tests, testSections } from "@/db/schema";
import { overallBand } from "@/features/tests/bands";
import { PAPERS } from "@/features/tests/mock";
import type { ExamSkill } from "@/features/tests/types";
import type { Text } from "@/lib/i18n";

import type { Judged, MarkedAnswer } from "./report";
import type { MockAdvice } from "./types";

type Paper = typeof attempts.$inferSelect;
export type MockRun = {
  id: number;
  testId: string;
  title: Text;
  startedAt: Date;
  advice: MockAdvice | null;
  adviceFor: string | null;
  /** The newest sitting of each paper in this run. */
  papers: Partial<Record<ExamSkill, Paper>>;
  /** Of the four papers, once all of them have a band. */
  overall: number | null;
};

const withPapers = (row: { run: typeof mockRuns.$inferSelect; titleEn: string; titleBn: string }, sittings: Paper[]): MockRun => {
  const papers: MockRun["papers"] = {};
  for (const one of sittings) if (one.runId === row.run.id) papers[one.paper as ExamSkill] = one;
  const bands = PAPERS.map((paper) => papers[paper]?.band ?? null);
  return {
    id: row.run.id,
    testId: row.run.testId,
    title: { en: row.titleEn, bn: row.titleBn },
    startedAt: row.run.startedAt,
    advice: row.run.advice,
    adviceFor: row.run.adviceFor,
    papers,
    overall: bands.every((band) => band !== null) ? overallBand(bands as [number, number, number, number]) : null,
  };
};

/** Every mock the learner has begun, newest first. */
export const getRuns = cache(async (userId: number): Promise<MockRun[]> => {
  const rows = await getDb()
    .select({ run: mockRuns, titleEn: tests.titleEn, titleBn: tests.titleBn })
    .from(mockRuns)
    .innerJoin(tests, eq(tests.id, mockRuns.testId))
    .where(eq(mockRuns.userId, userId))
    .orderBy(desc(mockRuns.startedAt));
  if (rows.length === 0) return [];
  const sittings = await getDb()
    .select()
    .from(attempts)
    .where(and(eq(attempts.userId, userId), inArray(attempts.runId, rows.map((row) => row.run.id))))
    .orderBy(asc(attempts.id));
  return rows.map((row) => withPapers(row, sittings));
});

export async function getRun(userId: number, id: number): Promise<MockRun | null> {
  if (!Number.isInteger(id) || id < 1 || id > 2_147_483_647) return null;
  return (await getRuns(userId)).find((run) => run.id === id) ?? null;
}

/** Each question of the marked papers, with what went wrong. */
export async function getMarked(attemptIds: number[]): Promise<MarkedAnswer[]> {
  if (attemptIds.length === 0) return [];
  const rows = await getDb()
    .select({ answer: answers, type: questionGroups.type, skill: testSections.skill, partNo: testSections.partNo })
    .from(answers)
    .innerJoin(questions, eq(questions.id, answers.questionId))
    .innerJoin(questionGroups, eq(questionGroups.id, questions.groupId))
    .innerJoin(testSections, eq(testSections.id, questionGroups.sectionId))
    .where(inArray(answers.attemptId, attemptIds));
  return rows.flatMap(({ answer, type, skill, partNo }) =>
    skill === "language"
      ? []
      : [{ skill, partNo, type, correct: answer.correct, reason: answer.reason, secondRight: answer.secondRight, cause: answer.cause }],
  );
}

export type WorkToScore = { id: number; attemptId: number; skill: "writing" | "speaking"; state: typeof submissions.$inferSelect.state; problem: Text | null };

/** The written and spoken work of these papers: its state, and the newest score of each piece. */
export async function getJudged(attemptIds: number[]): Promise<{ works: WorkToScore[]; judged: (Judged & { summary: Text })[] }> {
  if (attemptIds.length === 0) return { works: [], judged: [] };
  const works = await getDb().select().from(submissions).where(inArray(submissions.attemptId, attemptIds)).orderBy(asc(submissions.id));
  const scores = works.length
    ? await getDb()
        .select()
        .from(aiScores)
        .where(inArray(aiScores.submissionId, works.map((work) => work.id)))
        .orderBy(desc(aiScores.id))
    : [];
  return {
    works: works
      .filter((work) => work.state !== "none")
      .map((work) => ({ id: work.id, attemptId: work.attemptId!, skill: work.skill, state: work.state, problem: work.problem })),
    judged: works.flatMap((work) => {
      const score = scores.find((one) => one.submissionId === work.id);
      const part = Number(/^w([12])/.exec(work.promptId ?? "")?.[1] ?? 0);
      return score ? [{ skill: work.skill, part, criteria: score.criteria, summary: score.feedback.summary }] : [];
    }),
  };
}
