import "server-only";

import { and, eq } from "drizzle-orm";

import { getDb } from "@/db";
import { mockRuns } from "@/db/schema";
import { AiError, askJson } from "@/features/ai/ask";
import { SKILL_NAMES } from "@/features/tests/labels";
import { PAPERS } from "@/features/tests/mock";

import { adviceFacts, adviceInstructions, adviceShape, checkAdvice } from "./instructions";
import { getJudged, getMarked, getRun, type MockRun } from "./queries";
import { gainsOf } from "./report";
import type { MockAdvice } from "./types";

/** Two full papers say something. One does not. */
const ENOUGH = 2;

/** Changes when a paper is added, scored or looked at again, so that old advice is not shown as new. */
export const stateOf = (run: MockRun): string =>
  PAPERS.map((paper) => `${run.papers[paper]?.id ?? "-"}:${run.papers[paper]?.raw ?? ""}:${run.papers[paper]?.band ?? ""}`).join(" ");

export const canAdvise = (run: MockRun): boolean =>
  PAPERS.filter((paper) => run.papers[paper]?.submittedAt && (run.papers[paper].raw !== null || run.papers[paper].band !== null)).length >= ENOUGH;

export async function advise(
  userId: number,
  id: number,
  target: number,
): Promise<{ state: "done" | "missing" } | { state: "failed"; reason: AiError["reason"] }> {
  const run = await getRun(userId, id);
  if (!run || !canAdvise(run)) return { state: "missing" };
  const made = stateOf(run);
  if (run.advice && run.adviceFor === made) return { state: "done" };

  const ids = Object.values(run.papers)
    .filter((paper) => paper.submittedAt)
    .map((paper) => paper.id);
  const [answers, { judged }] = await Promise.all([getMarked(ids), getJudged(ids)]);
  try {
    const { value, model } = await askJson(
      "mock",
      "score",
      adviceShape,
      {
        system: adviceInstructions(),
        turns: [
          {
            role: "user",
            parts: [
              adviceFacts({
                target,
                overall: run.overall,
                papers: PAPERS.map((paper) => {
                  const one = run.papers[paper];
                  const result = !one?.submittedAt
                    ? "not taken"
                    : one.raw !== null
                      ? `${one.raw} of ${one.max} right, band ${one.band ?? "below 2.5"}`
                      : one.band !== null
                        ? `about band ${one.band}, estimated by AI`
                        : "not scored yet";
                  return { name: SKILL_NAMES[paper], result };
                }),
                answers,
                judged,
                gains: gainsOf(answers, judged, target),
                minutes: Object.entries(run.papers.reading?.partSeconds ?? {}).map(([part, seconds]) => ({
                  part: Number(part),
                  minutes: Math.round(seconds / 60),
                })),
              }),
            ],
          },
        ],
      },
      checkAdvice,
    );
    const advice: MockAdvice = {
      summary: { en: value.summary_en, bn: value.summary_bn },
      keep: { en: value.keep_en, bn: value.keep_bn },
      first: value.first.map((one) => ({
        place: one.place,
        title: { en: one.title_en, bn: one.title_bn },
        why: { en: one.why_en, bn: one.why_bn },
        how: { en: one.how_en, bn: one.how_bn },
      })),
      model,
    };
    await getDb()
      .update(mockRuns)
      .set({ advice, adviceFor: made })
      .where(and(eq(mockRuns.id, id), eq(mockRuns.userId, userId)));
    return { state: "done" };
  } catch (error) {
    if (error instanceof AiError) return { state: "failed", reason: error.reason };
    throw error;
  }
}
