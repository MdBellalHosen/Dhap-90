import { addDays, type DateString } from "@/lib/dates";

/* A mistake comes back after 2, 7 and 21 days. Right three times, and it is fixed. */

export const WAITS = [2, 7, 21];

export function firstDue(today: DateString): DateString {
  return addDays(today, WAITS[0]!);
}

export function afterReview(
  step: number,
  right: boolean,
  today: DateString,
): { step: number; dueOn: DateString; fixed: boolean } {
  if (!right) return { step: 0, dueOn: firstDue(today), fixed: false };
  const next = step + 1;
  const wait = WAITS[next];
  return wait === undefined
    ? { step, dueOn: today, fixed: true }
    : { step: next, dueOn: addDays(today, wait), fixed: false };
}
