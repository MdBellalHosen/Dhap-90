import { canonical, type Mark, markWritten } from "@/features/tests/marking";

import type { Exercise } from "./types";

/* Lessons accept a whole sentence, so "don't" and "do not" must be the same. */

const SHORT: [RegExp, string][] = [
  [/\bcan't\b/g, "cannot"],
  [/\bcan not\b/g, "cannot"],
  [/\bwon't\b/g, "will not"],
  [/\bshan't\b/g, "shall not"],
  [/n't\b/g, " not"],
  [/\bi'm\b/g, "i am"],
  [/'re\b/g, " are"],
  [/'ll\b/g, " will"],
  [/'ve\b/g, " have"],
];

/** 's can be "is" or "has", and 'd can be "would" or "had". After a noun 's shows an owner, and stays. */
const OPEN = /\b(i|you|he|she|it|we|they|that|there|here|what|who|where|how)'(s|d)\b/;
const LONG = { s: ["is", "has"], d: ["would", "had"] } as const;

function readings(text: string): string[] {
  const match = OPEN.exec(text);
  if (!match) return [text];
  return LONG[match[2] as "s" | "d"].flatMap((word) =>
    readings(`${text.slice(0, match.index)}${match[1]} ${word}${text.slice(match.index + match[0].length)}`),
  );
}

function meanings(answer: string): string[] {
  let text = answer.toLowerCase().replace(/[\u2018\u2019\u02bc`]/g, "'");
  for (const [short, long] of SHORT) text = text.replace(short, long);
  return readings(text).map((one) => canonical(one));
}

export function markExercise(exercise: Pick<Exercise, "kind" | "accepted">, value: string): Mark {
  if (!value.trim()) return { correct: false, reason: "blank" };
  if (exercise.kind === "choose") {
    return exercise.accepted.includes(value) ? { correct: true, reason: null } : { correct: false, reason: "wrong" };
  }
  const given = new Set(meanings(value));
  if (exercise.accepted.flatMap(meanings).some((answer) => given.has(answer))) return { correct: true, reason: null };
  // A whole sentence has too many ways to be wrong to name one.
  return exercise.kind === "fix" ? { correct: false, reason: "wrong" } : markWritten(value, exercise.accepted);
}

/** From here a grammar lesson counts as known (PRD 6.3). Below it, the lesson comes back. */
export const PASS = 0.8;

export const isPassed = (score: number, total: number) => total === 0 || score / total >= PASS;
