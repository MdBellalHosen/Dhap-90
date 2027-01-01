import "server-only";

import { asc, eq } from "drizzle-orm";
import { cache } from "react";

import { getDb } from "@/db";
import { lessons, modules, planDays } from "@/db/schema";

import { isDayDone } from "./schedule";

export const getPlan = cache(async (userId: number) => {
  const rows = await getDb()
    .select({
      dayNo: planDays.dayNo,
      date: planDays.date,
      tasksDone: planDays.tasksDone,
      kind: lessons.kind,
      week: lessons.week,
      moduleNo: lessons.moduleNo,
      level: lessons.level,
      titleEn: lessons.titleEn,
      titleBn: lessons.titleBn,
      tasks: lessons.tasks,
    })
    .from(planDays)
    .innerJoin(lessons, eq(lessons.id, planDays.lessonId))
    .where(eq(planDays.userId, userId))
    .orderBy(asc(planDays.dayNo));

  return rows.map(({ titleEn, titleBn, ...row }) => ({
    ...row,
    title: { en: titleEn, bn: titleBn },
    done: isDayDone(row.tasks, row.tasksDone),
  }));
});

export type PlanEntry = Awaited<ReturnType<typeof getPlan>>[number];

export const getModules = cache(async () => {
  const rows = await getDb().select().from(modules).orderBy(asc(modules.no));
  return rows.map((row) => ({
    no: row.no,
    title: { en: row.titleEn, bn: row.titleBn },
    exit: { en: row.exitEn, bn: row.exitBn },
  }));
});
