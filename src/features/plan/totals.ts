import type { DateString } from "@/lib/dates";

import type { PlanTask } from "./types";

type Day = { date: DateString; done: boolean; tasks: PlanTask[]; tasksDone: string[] };

/** Finished days, how many of them are in a row up to now, and the minutes their tasks were planned for. */
export function studyTotals(plan: Day[], today: DateString, short: boolean) {
  const due = plan.filter((day) => day.date <= today).sort((a, b) => b.date.localeCompare(a.date));
  // Today still has time to be finished, so it does not break the row.
  const counted = due[0]?.date === today && !due[0].done ? due.slice(1) : due;
  const broken = counted.findIndex((day) => !day.done);

  return {
    days: plan.filter((day) => day.done).length,
    streak: broken === -1 ? counted.length : broken,
    minutes: plan
      .flatMap((day) => day.tasks.filter((task) => day.tasksDone.includes(task.key)))
      .reduce((sum, task) => sum + (short ? task.shortMinutes : task.minutes), 0),
  };
}
