import { daysBetween } from "@/lib/dates";

/* The backup file: what the browser and the server both have to know about it. */

export type Row = Record<string, unknown>;
export type BackupFile = { app: "dhap-90"; format: number; made: string; tables: Record<string, Row[]> };

/** Goes up when an older file can no longer be read as it is. */
export const FORMAT = 1;

const isRow = (value: unknown): value is Row => typeof value === "object" && value !== null && !Array.isArray(value);

export function isBackup(value: unknown): value is BackupFile {
  return (
    isRow(value) &&
    value.app === "dhap-90" &&
    Number.isInteger(value.format) &&
    typeof value.made === "string" &&
    !Number.isNaN(Date.parse(value.made)) &&
    isRow(value.tables) &&
    Object.values(value.tables).every((rows) => Array.isArray(rows) && rows.every(isRow))
  );
}

export type Summary = { made: string; days: number; tests: number; essays: number; words: number };

/** Enough to recognise the file before it replaces anything. */
export function summaryOf(file: BackupFile): Summary {
  const rows = (name: string) => file.tables[name] ?? [];
  return {
    made: file.made,
    days: rows("planDays").filter((day) => day.completedAt).length,
    tests: rows("attempts").filter((attempt) => attempt.submittedAt).length,
    essays: rows("submissions").length,
    words: rows("wordReviews").length,
  };
}

/** The name of the saved file, with the day in it. */
export const backupName = (date: string) => `dhap-90-backup-${date}.json`;

const EVERY = 30;

/** Once a month, counted from the first day of the plan. Null when there is no need yet. */
export function backupAge(last: string | undefined, planStart: string | undefined, today: string): number | null {
  const from = last ?? planStart;
  if (!from) return null;
  const age = daysBetween(from, today);
  return age >= EVERY ? age : null;
}
