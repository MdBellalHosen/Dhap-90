import { sql } from "drizzle-orm";
import {
  boolean,
  date,
  index,
  integer,
  jsonb,
  pgTable,
  serial,
  text,
  timestamp,
  unique,
} from "drizzle-orm/pg-core";

import type { DayKind, PlanTask } from "@/features/plan/types";
import type { UserSettings } from "@/features/settings/types";

export const users = pgTable("users", {
  id: serial().primaryKey(),
  email: text().notNull(),
  settings: jsonb().$type<Partial<UserSettings>>().notNull().default({}),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const modules = pgTable("modules", {
  no: integer().primaryKey(),
  titleEn: text("title_en").notNull(),
  titleBn: text("title_bn").notNull(),
  exitEn: text("exit_en").notNull(),
  exitBn: text("exit_bn").notNull(),
});

/** One row for each of the 90 days: what there is to do, for any learner. */
export const lessons = pgTable("lessons", {
  id: serial().primaryKey(),
  dayNo: integer("day_no").notNull().unique(),
  kind: text().$type<DayKind>().notNull(),
  week: integer().notNull(),
  moduleNo: integer("module_no")
    .notNull()
    .references(() => modules.no),
  level: text().notNull(),
  titleEn: text("title_en").notNull(),
  titleBn: text("title_bn").notNull(),
  tasks: jsonb().$type<PlanTask[]>().notNull(),
});

/** One learner's progress through those days. */
export const planDays = pgTable(
  "plan_days",
  {
    id: serial().primaryKey(),
    userId: integer("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    lessonId: integer("lesson_id")
      .notNull()
      .references(() => lessons.id),
    dayNo: integer("day_no").notNull(),
    date: date({ mode: "string" }).notNull(),
    tasksDone: text("tasks_done")
      .array()
      .notNull()
      .default(sql`'{}'::text[]`),
    completedAt: timestamp("completed_at", { withTimezone: true }),
  },
  (t) => [unique().on(t.userId, t.dayNo), index().on(t.userId, t.date)],
);

export const loginAttempts = pgTable(
  "login_attempts",
  {
    id: serial().primaryKey(),
    ipHash: text("ip_hash").notNull(),
    at: timestamp({ withTimezone: true }).notNull().defaultNow(),
    ok: boolean().notNull().default(false),
  },
  (t) => [index().on(t.ipHash, t.at)],
);
