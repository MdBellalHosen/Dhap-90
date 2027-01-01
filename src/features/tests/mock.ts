import { overallBand } from "./bands";
import type { FinishedAttempt } from "./queries";
import type { ExamSkill } from "./types";

export const PAPERS: ExamSkill[] = ["listening", "reading", "writing", "speaking"];

type Sitting = Pick<FinishedAttempt, "testId" | "paper" | "mode" | "parts">;

/** The newest whole paper under exam conditions. `finished` has the newest first. */
export function lastOf<T extends Sitting>(finished: T[], testId: string, paper: ExamSkill): T | undefined {
  return finished.find((one) => one.testId === testId && one.paper === paper && one.mode === "test" && !one.parts);
}

/** The overall band of a full test: only when all four papers have one. A new try at one skill counts at once. */
export function mockBand(finished: (Sitting & { band: number | null })[], testId: string): number | null {
  const bands = PAPERS.map((paper) => lastOf(finished, testId, paper)?.band ?? null);
  return bands.every((band) => band !== null) ? overallBand(bands as [number, number, number, number]) : null;
}

/** The paper to take next in a full test, in the order of the exam. */
export function nextPaper(finished: Sitting[], testId: string): ExamSkill | null {
  return PAPERS.find((paper) => !lastOf(finished, testId, paper)) ?? null;
}
