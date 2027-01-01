"use server";

import { and, eq, sql } from "drizzle-orm";
import { refresh } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";

import { getDb } from "@/db";
import { lessons, planDays, users } from "@/db/schema";
import { readSettings } from "@/features/settings/form";
import { requireUser } from "@/lib/auth/session";
import { addDays, appToday, isDateString } from "@/lib/dates";
import type { Text } from "@/lib/i18n";

import { LAST_DAY } from "./curriculum";
import { getPlan } from "./queries";
import { canCatchUp, isDayDone, moveRemaining, situationOn } from "./schedule";

export type FormState = { error?: Text; saved?: boolean };

const MAX_DAYS_AHEAD = 180;

function futureDate(value: unknown): string | null {
  const today = appToday();
  const date = typeof value === "string" ? value : "";
  return isDateString(date) && date >= today && date <= addDays(today, MAX_DAYS_AHEAD) ? date : null;
}

const DATE_ERROR: Text = {
  en: `Choose a date from today up to ${MAX_DAYS_AHEAD} days ahead.`,
  bn: `আজ থেকে ${MAX_DAYS_AHEAD} দিনের মধ্যে একটা তারিখ বাছুন।`,
};

export async function startPlan(_previous: FormState, form: FormData): Promise<FormState> {
  const user = await requireUser();

  const start = futureDate(form.get("startDate"));
  if (!start) return { error: DATE_ERROR };
  const settings = readSettings(form);
  if ("error" in settings) return settings;

  const db = getDb();
  const days = await db.select({ id: lessons.id, dayNo: lessons.dayNo }).from(lessons);
  if (days.length !== LAST_DAY) {
    return {
      error: {
        en: "The lessons are not in the database yet. Run npm run db:seed, then try again.",
        bn: "Database-এ এখনও lesson নেই। npm run db:seed চালান, তারপর আবার চেষ্টা করুন।",
      },
    };
  }

  await db.transaction(async (tx) => {
    await tx
      .insert(planDays)
      .values(
        days.map((day) => ({
          userId: user.id,
          lessonId: day.id,
          dayNo: day.dayNo,
          date: addDays(start, day.dayNo - 1),
        })),
      )
      .onConflictDoNothing();
    await tx
      .update(users)
      .set({ settings: sql`${users.settings} || ${JSON.stringify(settings.value)}::jsonb` })
      .where(eq(users.id, user.id));
  });
  redirect("/");
}

const toggleInput = z.object({
  dayNo: z.number().int().min(1).max(LAST_DAY),
  key: z.string().min(1).max(40),
  done: z.boolean(),
});

export async function setTaskDone(dayNo: number, key: string, done: boolean): Promise<void> {
  const user = await requireUser();
  const input = toggleInput.parse({ dayNo, key, done });
  const thisDay = and(eq(planDays.userId, user.id), eq(planDays.dayNo, input.dayNo));

  await getDb().transaction(async (tx) => {
    const [row] = await tx
      .select({ tasksDone: planDays.tasksDone, tasks: lessons.tasks })
      .from(planDays)
      .innerJoin(lessons, eq(lessons.id, planDays.lessonId))
      .where(thisDay)
      .for("update", { of: planDays });
    if (!row || !row.tasks.some((task) => task.key === input.key)) return;

    const others = row.tasksDone.filter((k) => k !== input.key);
    const tasksDone = input.done ? [...others, input.key] : others;
    await tx
      .update(planDays)
      .set({
        tasksDone,
        completedAt: isDayDone(row.tasks, tasksDone) ? sql`coalesce(${planDays.completedAt}, now())` : null,
      })
      .where(thisDay);
  });
  refresh();
}

async function setDates(userId: number, moves: { dayNo: number; date: string }[]) {
  if (moves.length === 0) return;
  const rows = sql.join(
    moves.map((move) => sql`(${move.dayNo}::int, ${move.date}::date)`),
    sql`, `,
  );
  await getDb().execute(sql`
    update plan_days set date = moved.date
    from (values ${rows}) as moved(day_no, date)
    where plan_days.user_id = ${userId} and plan_days.day_no = moved.day_no
  `);
}

/** After missed days: carry on from the first unfinished one, today. */
export async function movePlanToToday(): Promise<void> {
  const user = await requireUser();
  await setDates(user.id, moveRemaining(await getPlan(user.id), appToday()));
  refresh();
}

/** After one missed day: do it today as well, both in their short version. */
export async function doBothToday(): Promise<void> {
  const user = await requireUser();
  const today = appToday();
  const situation = situationOn(await getPlan(user.id), today);
  if (situation.kind === "missed" && canCatchUp(situation)) {
    await setDates(user.id, [{ dayNo: situation.missed[0]!, date: today }]);
  }
  refresh();
}

export async function moveRemainingTo(_previous: FormState, form: FormData): Promise<FormState> {
  const user = await requireUser();
  const start = futureDate(form.get("date"));
  if (!start) return { error: DATE_ERROR };
  await setDates(user.id, moveRemaining(await getPlan(user.id), start));
  refresh();
  return { saved: true };
}
