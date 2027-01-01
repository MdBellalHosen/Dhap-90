import { addDays, type DateString } from "@/lib/dates";

import type { PlanTask } from "./types";

/* Pure rules for moving through the plan. No database here. */

export type Progress = { dayNo: number; date: DateString; done: boolean };

export function isDayDone(tasks: PlanTask[], tasksDone: string[]): boolean {
  return tasks.filter((task) => task.required).every((task) => tasksDone.includes(task.key));
}

/** Unfinished days, in order, one per day from `start`. Finished days keep their date. */
export function moveRemaining(days: Progress[], start: DateString): { dayNo: number; date: DateString }[] {
  return days
    .filter((day) => !day.done)
    .sort((a, b) => a.dayNo - b.dayNo)
    .map((day, i) => ({ dayNo: day.dayNo, date: addDays(start, i) }));
}

export type Situation =
  | { kind: "missed"; missed: number[]; today: number[] }
  | { kind: "today"; today: number[] }
  | { kind: "waiting"; next: number; date: DateString }
  | { kind: "finished" };

/** What the Today page should show. */
export function situationOn(days: Progress[], today: DateString): Situation {
  const onToday = days.filter((day) => day.date === today).map((day) => day.dayNo);
  const missed = days.filter((day) => day.date < today && !day.done).map((day) => day.dayNo);
  if (missed.length > 0) return { kind: "missed", missed, today: onToday };
  if (onToday.length > 0) return { kind: "today", today: onToday };

  const next = days
    .filter((day) => !day.done)
    .sort((a, b) => a.dayNo - b.dayNo)[0];
  return next ? { kind: "waiting", next: next.dayNo, date: next.date } : { kind: "finished" };
}

/** Two days at once only work in their short version, and only for a single missed day. */
export function canCatchUp(situation: Situation): boolean {
  return situation.kind === "missed" && situation.missed.length === 1 && situation.today.length === 1;
}
