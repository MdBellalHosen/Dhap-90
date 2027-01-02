import { toHalfBand } from "@/features/tests/bands";
import { TASK_RULES } from "@/features/prompts/types";
import type { Text } from "@/lib/i18n";

import type { Correction, Criterion } from "./types";

/* What the code decides, so the AI does not have to (PRD 9.3). */

const isWord = (piece: string) => /[\p{L}\p{N}]/u.test(piece);

/** Words as the exam counts them: "well-known" and "20%" are one each. */
export function wordsOf(text: string): string[] {
  return text.split(/\s+/).filter(isWord);
}

const plain = (word: string) => word.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");

const COPIED_RUN = 6;

/** Words that are the learner's own. Six or more in a row from the question do not count. */
export function ownWords(text: string, question: string): number {
  const mine = wordsOf(text).map(plain);
  const theirs = ` ${wordsOf(question).map(plain).join(" ")} `;
  let copied = 0;
  for (let i = 0; i < mine.length; ) {
    let run = 0;
    while (i + run < mine.length && theirs.includes(` ${mine.slice(i, i + run + 1).join(" ")} `)) run++;
    if (run >= COPIED_RUN) copied += run;
    i += Math.max(1, run >= COPIED_RUN ? run : 1);
  }
  return mine.length - copied;
}

const flat = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();

/** Keeps only what the learner really wrote or said: the AI sometimes quotes from memory. */
export function realEvidence(quotes: string[], text: string): string[] {
  const source = ` ${flat(text)} `;
  return quotes.filter((quote) => flat(quote) !== "" && source.includes(` ${flat(quote)} `));
}

/** Drops corrections of words that are not in the text, and ones that change nothing. */
export function realCorrections(list: Correction[], text: string): Correction[] {
  return list.filter(
    (one) => realEvidence([one.wrong], text).length > 0 && one.wrong.trim() !== one.right.trim() && one.right.trim() !== "",
  );
}

export type WritingFacts = {
  part: 1 | 2;
  words: number;
  onTopic: "yes" | "partly" | "no";
  overview: "clear" | "unclear" | "none" | "not_needed";
  /** A letter: how well each of its three points is covered. */
  points?: ("covered" | "thin" | "missing")[];
};

/** The limits of the public descriptors that hold whatever else is good. */
export function limitWriting(criteria: Criterion[], facts: WritingFacts): { criteria: Criterion[]; limits: Text[] } {
  const limits: Text[] = [];
  let most = 9;
  let mostForTask = 9;

  if (facts.words <= 20) {
    most = 1;
    limits.push({
      en: "20 words or fewer is band 1, whatever the words are.",
      bn: "২০ শব্দ বা কম হলে band 1, শব্দ যা-ই হোক।",
    });
  } else if (facts.onTopic === "no") {
    most = 2;
    limits.push({
      en: "The text hardly answers the question, so no criterion can be above 2.",
      bn: "লেখাটা প্রায় প্রশ্নের উত্তরই দেয় না, তাই কোনো criterion 2-এর বেশি পাবে না।",
    });
  }
  if (facts.points) {
    if (facts.words <= 20) {
      // Band 1 already.
    } else if (facts.points.includes("missing")) {
      mostForTask = 4;
      limits.push({
        en: "One of the three points is missing, so Task Achievement cannot reach 5.",
        bn: "তিনটা কথার একটা নেই, তাই Task Achievement 5 হতে পারে না।",
      });
    } else if (facts.points.includes("thin")) {
      mostForTask = 5;
      limits.push({
        en: "One of the three points is hardly explained, so Task Achievement cannot reach 6.",
        bn: "তিনটা কথার একটা প্রায় বোঝানোই হয়নি, তাই Task Achievement 6 হতে পারে না।",
      });
    }
  } else if (facts.part === 1 && facts.overview !== "clear" && facts.words > 20) {
    mostForTask = 6;
    limits.push({
      en: "There is no clear overview, so Task Achievement cannot reach 7.",
      bn: "পরিষ্কার overview নেই, তাই Task Achievement 7 হতে পারে না।",
    });
  }
  return {
    criteria: criteria.map((one) =>
      one.band === null
        ? one
        : { ...one, band: Math.max(1, Math.min(one.band, most, one.key === "task" ? mostForTask : 9)) },
    ),
    limits,
  };
}

/** How many words are missing, or 0. */
export const missingWords = (part: 1 | 2, words: number) => Math.max(0, TASK_RULES[part].words - words);

/** The average of the criteria that were judged, without rounding. */
export function averageOf(criteria: Criterion[]): number | null {
  const bands = criteria.flatMap((one) => (one.band === null ? [] : [one.band]));
  return bands.length === 0 ? null : bands.reduce((sum, band) => sum + band, 0) / bands.length;
}

const inScale = (value: number) => Math.min(9, Math.max(1, value));

/** Task 2 counts twice. The averages are not rounded before they are joined. */
export function writingBand(task1: number, task2: number): number {
  return toHalfBand((task1 + 2 * task2) / 3);
}

/** The band after the correction from the Calibrate page. */
export const bandFrom = (average: number, offset: number) => toHalfBand(inScale(average + offset));

/** An AI estimate is never one number: half a band either way is normal. */
export function rangeOf(band: number): [low: number, high: number] {
  return [Math.max(1, band - 0.5), Math.min(9, band + (band >= 7 ? 1 : 0.5))];
}

const FILLERS = /\b(?:um+|uh+|uhm+|er+m?|erm|hmm+|mm+|you know|i mean|like,)\b/gi;

export const countFillers = (transcript: string) => transcript.match(FILLERS)?.length ?? 0;

/** What the AI gave against what examiners gave. Positive: the AI is too strict. */
export function calibrate(pairs: { known: number; given: number }[]) {
  const gaps = pairs.map((pair) => pair.known - pair.given);
  const mean = gaps.reduce((sum, gap) => sum + gap, 0) / (gaps.length || 1);
  const missed = gaps.reduce((sum, gap) => sum + Math.abs(gap), 0) / (gaps.length || 1);
  // Steps of a quarter: a finer correction would only follow chance.
  return { offset: Math.round(mean * 4) / 4, missed, count: pairs.length };
}
