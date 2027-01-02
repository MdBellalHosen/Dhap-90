import { addDays, type DateString } from "@/lib/dates";

/*
 * A word comes back after 1, 3, 7, 14, 30 and 60 days. A forgotten one comes back tomorrow, and then
 * goes on one wait below where it was: what was half remembered does not have to start from nothing.
 */

export const WORD_WAITS = [1, 3, 7, 14, 30, 60];

/** A word the learner already knew is only checked once more, a month later. */
export const KNOWN_STEP = 4;

/** From here on the month has passed and the word was still there. Inside 90 days nothing can prove more. */
export const FIRM_STEP = 5;

/** With more than this waiting, old words come before new ones. */
export const TOO_MANY_DUE = 120;

export function firstReview(today: DateString, known = false): { step: number; dueOn: DateString } {
  const step = known ? KNOWN_STEP : 0;
  return { step, dueOn: addDays(today, WORD_WAITS[step]!) };
}

export function afterWord(
  step: number,
  right: boolean,
  today: DateString,
): { step: number; dueOn: DateString | null } {
  if (!right) return { step: Math.max(0, step - 2), dueOn: addDays(today, WORD_WAITS[0]!) };
  const wait = WORD_WAITS[step + 1];
  return wait === undefined ? { step, dueOn: null } : { step: step + 1, dueOn: addDays(today, wait) };
}
