import { overallBand } from "./bands";
import type { FinishedAttempt } from "./queries";
import type { Exam, ExamSkill } from "./types";

export const PAPERS: ExamSkill[] = ["listening", "reading", "writing", "speaking"];

type Sitting = Pick<FinishedAttempt, "testId" | "paper" | "mode" | "parts"> & { exam?: Exam };

/** What a test holds for each version of the exam. */
export type Versions = { writingGeneral: string[]; sections: { skill: string; exam: Exam | null }[] };

/** The version of a paper that this learner takes: General Training where the test has it, Academic otherwise. */
export function versionOf(test: Versions, paper: string, exam: Exam): Exam {
  if (exam === "academic") return "academic";
  const has =
    paper === "writing"
      ? test.writingGeneral.length > 0
      : paper === "reading" && test.sections.some((section) => section.skill === "reading" && section.exam === "general");
  return has ? "general" : "academic";
}

/** Whether this learner sees a section: a test may have Reading sections for both versions. */
export function isShown(test: Versions, section: { skill: string; exam: Exam | null }, exam: Exam): boolean {
  return (section.exam === "general") === (versionOf(test, section.skill, exam) === "general");
}

type Wanted = { test: { id: string } & Versions; exam: Exam };

/** The day of the plan a full test belongs to. The others are extra, for after the plan or for more practice. */
export const FULL_TEST_DAYS: Partial<Record<string, number>> = { "full-1": 28, "full-2": 56, "full-3": 84, "full-4": 90 };

/** The newest whole paper under exam conditions. `finished` has the newest first. */
export function lastOf<T extends Sitting>(finished: T[], { test, exam }: Wanted, paper: ExamSkill): T | undefined {
  const version = versionOf(test, paper, exam);
  return finished.find(
    (one) =>
      one.testId === test.id &&
      one.paper === paper &&
      one.mode === "test" &&
      !one.parts &&
      (one.exam ?? "academic") === version,
  );
}

/** The overall band of a full test: only when all four papers have one. A new try at one skill counts at once. */
export function mockBand(finished: (Sitting & { band: number | null })[], wanted: Wanted): number | null {
  const bands = PAPERS.map((paper) => lastOf(finished, wanted, paper)?.band ?? null);
  return bands.every((band) => band !== null) ? overallBand(bands as [number, number, number, number]) : null;
}

/** The paper to take next in a full test, in the order of the exam. */
export function nextPaper(finished: Sitting[], wanted: Wanted): ExamSkill | null {
  return PAPERS.find((paper) => !lastOf(finished, wanted, paper)) ?? null;
}
