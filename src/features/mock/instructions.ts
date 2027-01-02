import { z } from "zod";

import { criterionName } from "@/features/scoring/labels";
import { TYPE_NAMES } from "@/features/tests/labels";
import type { Text } from "@/lib/i18n";

import { PLACES } from "./places";
import { causesOf, type Gain, type Judged, lossesOf, type MarkedAnswer } from "./report";
import { CAUSE_NAMES } from "./types";

/* After a mock the code knows what was lost and where. The AI turns that into advice, and may not add numbers to it. */

const text = z.string().trim().min(1).max(500);

export const adviceShape = z.object({
  summary_en: text,
  summary_bn: text,
  keep_en: text,
  keep_bn: text,
  first: z
    .array(z.object({ place: z.string(), title_en: text, title_bn: text, why_en: text, why_bn: text, how_en: text, how_bn: text }))
    .length(3),
});
export type AdviceAnswer = z.infer<typeof adviceShape>;

export type MockFacts = {
  target: number;
  overall: number | null;
  papers: { name: string; result: string }[];
  answers: MarkedAnswer[];
  judged: (Judged & { summary: Text })[];
  gains: Gain[];
  minutes: { part: number; minutes: number }[];
};

export function adviceInstructions(): string {
  return `You are a senior IELTS teacher. One adult learner from Bangladesh has just finished a full mock test at home and wants to reach the target band. You get a list of facts that a program has counted. You do not see the answers themselves.

- "summary": two sentences. First where the learner stands now against the target, then the one thing that matters most.
- "keep": one sentence about what went well in this test and should stay as it is. It must be true in the facts.
- "first": exactly three things that will bring the most, the biggest first. Take them from the facts, above all from "What would bring the most". Not more than two from the same skill.
  - "place": the key of one page of the app where it is trained, from the list of places. Each key only once.
  - "title": at most eight words, what to get better at.
  - "why": one sentence with the fact behind it.
  - "how": one or two sentences that say exactly what to do there, how often and for how long in the next two weeks.
- Use only numbers that stand in the facts, or the minutes and days of your own plan. Never promise a band and never say how much a band will rise.
- If a paper was not taken or not scored, do not guess how it went.
- Simple, warm and direct. No praise without a fact.
- Fields that end in _en are in simple English. Fields that end in _bn say the same in natural, everyday Bangla, in Bengali script, politely (আপনি). IELTS terms stay in English.

The places:
${Object.entries(PLACES)
  .map(([key, place]) => `- ${key}: ${place.trains}`)
  .join("\n")}`;
}

export function adviceFacts({ target, overall, papers, answers, judged, gains, minutes }: MockFacts): string {
  const lines = [`Target: band ${target}.`, `Overall: ${overall ?? "not known yet"}.`, ...papers.map((paper) => `${paper.name}: ${paper.result}`)];
  for (const skill of ["listening", "reading"] as const) {
    const mine = answers.filter((answer) => answer.skill === skill);
    if (mine.length === 0) continue;
    const lost = lossesOf(mine);
    const name = skill === "listening" ? "Listening" : "Reading";
    lines.push(
      `${name}, ${lost.total} marks lost: ${lost.careless} by spelling, a missing s or too many words; ${lost.blank} left empty; ${
        mine.some((answer) => answer.secondRight !== null) ? `${lost.knew} that were right on a second try without a clock; ` : ""
      }${lost.rest} others.`,
    );
    const types = new Map<string, [number, number]>();
    for (const answer of mine) {
      const [right, total] = types.get(answer.type) ?? [0, 0];
      types.set(answer.type, [right + (answer.correct ? 1 : 0), total + 1]);
    }
    for (const [type, [right, total]] of types) lines.push(`- ${name}, ${TYPE_NAMES[type as keyof typeof TYPE_NAMES].en}: ${right} of ${total} right`);
    for (const { cause, times } of causesOf(mine)) lines.push(`- ${name}, the learner says "${CAUSE_NAMES[cause].en}": ${times} times`);
  }
  for (const { part, minutes: spent } of minutes) lines.push(`Reading passage ${part}: ${spent} minutes`);
  for (const work of judged) {
    const name = work.skill === "writing" ? `Writing${work.part ? ` Task ${work.part}` : ""}` : "Speaking";
    lines.push(
      `${name}, estimated by AI: ${work.criteria.map((one) => `${criterionName(one.key, work.part)} ${one.band ?? "not judged"}`).join(", ")}. What was said about it: ${work.summary.en}`,
    );
  }
  lines.push(
    "What would bring the most, counted by the program:",
    ...gains.map((gain) => `- ${gain.skill}: ${gain.title.en}. ${gain.why.en} Place: ${gain.place}`),
  );
  return lines.join("\n");
}

const BANGLA = /[\u0980-\u09ff]/;

export function checkAdvice(answer: AdviceAnswer): string | null {
  const places = answer.first.map((one) => one.place);
  const unknown = places.find((place) => !PLACES[place]);
  if (unknown !== undefined) return `first: "${unknown}" is not in the list of places. Use a key from the list`;
  if (new Set(places).size < places.length) return "first: every place only once";
  const bangla = [answer.summary_bn, answer.keep_bn, ...answer.first.flatMap((one) => [one.title_bn, one.why_bn, one.how_bn])];
  if (bangla.some((one) => !BANGLA.test(one))) return "Every field that ends in _bn has to be in Bangla, in Bengali script";
  return null;
}
