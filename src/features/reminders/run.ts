import "server-only";

import { and, eq } from "drizzle-orm";

import { getDb } from "@/db";
import { notices, pushDevices, users } from "@/db/schema";
import { countDue } from "@/features/mistakes/queries";
import { getPlan } from "@/features/plan/queries";
import { getWeek } from "@/features/report/week";
import { countWordsDue } from "@/features/words/queries";
import { todayIn } from "@/lib/dates";
import type { Lang } from "@/lib/i18n";

import { dayMessage, type Message, weekMessage } from "./message";
import { push } from "./push";
import { dueHour, hourIn, timesOf } from "./times";

/** Friday, when most people in Bangladesh have time to look back. */
const WEEK_DAY = 5;

/** False when it has been sent already, also by a second call in the same moment. */
async function claim(userId: number, kind: "day" | "week", day: string, hour: number): Promise<boolean> {
  const rows = await getDb().insert(notices).values({ userId, kind, day, hour }).onConflictDoNothing().returning({ id: notices.id });
  return rows.length > 0;
}

/** Called once an hour. Sends what is due now, and nothing twice. */
export async function runReminders(now = new Date()): Promise<{ sent: number; failed: number }> {
  const db = getDb();
  const zone = process.env.APP_TIMEZONE?.trim() || "Asia/Dhaka";
  const today = todayIn(zone, now);
  const hour = hourIn(zone, now);
  const count = { sent: 0, failed: 0 };

  const rows = await db.select({ device: pushDevices, settings: users.settings }).from(pushDevices).innerJoin(users, eq(users.id, pushDevices.userId));
  for (const userId of new Set(rows.map((row) => row.device.userId))) {
    const mine = rows.filter((row) => row.device.userId === userId);
    const settings = mine[0]!.settings;
    const times = timesOf(settings);
    const due = dueHour(times, hour);
    if (due === null) continue;

    const deliver = async (kind: "day" | "week", write: (lang: Lang) => Message | null) => {
      if (!(await claim(userId, kind, today, due))) return;
      const results = await Promise.all(
        mine.flatMap(({ device }) => {
          const message = write(device.lang);
          return message ? [push(device, message)] : [];
        }),
      );
      const sent = results.filter((one) => one === "sent").length;
      const failed = results.filter((one) => one === "failed").length;
      count.sent += sent;
      count.failed += failed;
      // Nobody got it: the next call may try again.
      if (failed > 0 && sent === 0) {
        await db
          .delete(notices)
          .where(and(eq(notices.userId, userId), eq(notices.kind, kind), eq(notices.day, today), eq(notices.hour, due)));
      }
    };

    const [plan, words, mistakes] = await Promise.all([getPlan(userId), countWordsDue(userId), countDue(userId)]);
    await deliver("day", (lang) => dayMessage(lang, plan, today, settings.dayLength === "short", { words, mistakes }));

    if (new Date(`${today}T00:00:00Z`).getUTCDay() === WEEK_DAY && due === Math.min(...times)) {
      const week = await getWeek(userId, today);
      await deliver("week", (lang) =>
        weekMessage(lang, {
          daysDone: week.plan.done,
          daysDue: week.plan.due,
          activeDays: week.days.filter((day) => day.active).length,
        }),
      );
    }
  }
  return count;
}
