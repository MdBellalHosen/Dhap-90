import type { Collocation, ParaphraseSet } from "@/features/labs/types";
import type { Exercise, Slip } from "@/features/lessons/types";
import { mixed, mixer } from "@/features/words/quiz";
import { addDays, type DateString } from "@/lib/dates";

/* Five questions a day. The same date always gives the same ones. */

export type Pool = { grammar: Exercise[]; slips: Slip[]; collocations: Collocation[]; paraphrase: ParaphraseSet[] };

/** 2027-01-02 becomes 20270102: a different number for every day. */
const seedOf = (date: DateString) => Number(date.replaceAll("-", ""));

export function challengeOf(date: DateString, pool: Pool): Exercise[] {
  const random = mixer(seedOf(date) * 7919);
  // The first numbers of two days in a row are close to each other.
  random();
  const some = <T>(list: readonly T[], count: number) => mixed(list, random).slice(0, count);
  const grammar = some(pool.grammar.filter((one) => !one.say), 2);
  const slip = some(pool.slips, 1).map(
    (one): Exercise => ({
      no: 0,
      kind: "fix",
      prompt: one.wrong,
      options: [],
      accepted: [one.right, ...(one.also ?? [])],
      explain: one.why,
    }),
  );
  const together = some(pool.collocations, 1).map(
    (one): Exercise => ({
      no: 0,
      kind: "choose",
      prompt: one.text.replace(one.gap, "___"),
      options: mixed([one.gap, ...one.wrong], random),
      accepted: [one.gap],
      explain: { en: one.example, bn: `${one.bn}। ${one.example}` },
    }),
  );
  const other = some(pool.paraphrase.flatMap((set) => set.exercises), 1);
  return [...grammar, ...together, ...other, ...slip].map((one, i) => ({ ...one, no: i + 1 }));
}

/** What to aim for in seven days. A day off is part of the plan, and never brings the count back to nothing. */
export const WEEK_GOAL = 5;

/** On how many of the seven days up to today something was done. */
export function daysOfWeek(days: Iterable<DateString>, today: DateString): number {
  const from = addDays(today, -6);
  return [...new Set(days)].filter((day) => day >= from && day <= today).length;
}
