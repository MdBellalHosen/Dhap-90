/** Calendar dates are plain "YYYY-MM-DD" strings, so no time zone can shift them. */
export type DateString = string;

const DAY_MS = 86_400_000;

export function todayIn(timeZone: string, now: Date = new Date()): DateString {
  // en-CA formats as YYYY-MM-DD
  return new Intl.DateTimeFormat("en-CA", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

export function appToday(): DateString {
  return todayIn(process.env.APP_TIMEZONE?.trim() || "Asia/Dhaka");
}

function toUtc(date: DateString): number {
  return Date.parse(`${date}T00:00:00Z`);
}

export function isDateString(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const time = toUtc(value);
  return !Number.isNaN(time) && new Date(time).toISOString().startsWith(value);
}

export function addDays(date: DateString, days: number): DateString {
  return new Date(toUtc(date) + days * DAY_MS).toISOString().slice(0, 10);
}

export function daysBetween(from: DateString, to: DateString): number {
  return Math.round((toUtc(to) - toUtc(from)) / DAY_MS);
}

export function formatDate(date: DateString, lang: "en" | "bn"): string {
  return new Intl.DateTimeFormat(lang === "bn" ? "bn-BD" : "en-GB", {
    timeZone: "UTC",
    weekday: "long",
    day: "numeric",
    month: "long",
  }).format(new Date(toUtc(date)));
}
