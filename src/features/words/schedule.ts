import { addDays, type DateString } from "@/lib/dates";

/* A word comes back after 1, 3, 7, 14, 30 and 60 days. Wrong once, and it starts again. */

export const WORD_WAITS = [1, 3, 7, 14, 30, 60];

/** A word the learner already knew is only checked once more, a month later. */
export const KNOWN_STEP = 4;

export function firstReview(today: DateString, known = false): { step: number; dueOn: DateString } {
  const step = known ? KNOWN_STEP : 0;
  return { step, dueOn: addDays(today, WORD_WAITS[step]!) };
}

export function afterWord(
  step: number,
  right: boolean,
  today: DateString,
): { step: number; dueOn: DateString | null } {
  if (!right) return firstReview(today);
  const wait = WORD_WAITS[step + 1];
  return wait === undefined ? { step, dueOn: null } : { step: step + 1, dueOn: addDays(today, wait) };
}
