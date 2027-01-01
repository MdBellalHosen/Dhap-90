import "server-only";

import { and, eq, sql } from "drizzle-orm";

import type { Db } from "@/db/connect";
import { lessons, planDays } from "@/db/schema";

import { isDayDone } from "./schedule";

type Tx = Parameters<Parameters<Db["transaction"]>[0]>[0];

/** Ticks or clears one task of a plan day. Does nothing when there is no plan or no such task. */
export async function tickTask(tx: Tx, userId: number, dayNo: number, key: string, done: boolean): Promise<void> {
  const thisDay = and(eq(planDays.userId, userId), eq(planDays.dayNo, dayNo));
  const [row] = await tx
    .select({ tasksDone: planDays.tasksDone, tasks: lessons.tasks })
    .from(planDays)
    .innerJoin(lessons, eq(lessons.id, planDays.lessonId))
    .where(thisDay)
    .for("update", { of: planDays });
  if (!row || !row.tasks.some((task) => task.key === key)) return;

  const others = row.tasksDone.filter((other) => other !== key);
  const tasksDone = done ? [...others, key] : others;
  await tx
    .update(planDays)
    .set({
      tasksDone,
      completedAt: isDayDone(row.tasks, tasksDone) ? sql`coalesce(${planDays.completedAt}, now())` : null,
    })
    .where(thisDay);
}
