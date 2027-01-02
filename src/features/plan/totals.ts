import { addDays, type DateString } from "@/lib/dates";

import type { PlanTask } from "./types";

type Day = { date: DateString; done: boolean; tasks: PlanTask[]; tasksDone: string[] };

/** Finished days, how many of them were in the last seven, and the minutes their tasks were planned for. */
export function studyTotals(plan: Day[], today: DateString, short: boolean) {
  const from = addDays(today, -6);
  return {
    days: plan.filter((day) => day.done).length,
    week: plan.filter((day) => day.done && day.date >= from && day.date <= today).length,
    minutes: plan
      .flatMap((day) => day.tasks.filter((task) => day.tasksDone.includes(task.key)))
      .reduce((sum, task) => sum + (short ? task.shortMinutes : task.minutes), 0),
  };
}
