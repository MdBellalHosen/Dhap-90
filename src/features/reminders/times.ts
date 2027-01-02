/* When reminders may come. vercel.json has the same hours: the clock there knocks once an hour. */

export const FIRST_HOUR = 5;
export const LAST_HOUR = 22;
export const HOURS = Array.from({ length: LAST_HOUR - FIRST_HOUR + 1 }, (_, i) => FIRST_HOUR + i);

/** One in the morning with the plan of the day, one in the evening when something is left. */
export const USUAL = [7, 20];

/** A knock can come late. After this many hours the reminder is left out. */
const LATE = 3;

export const timesOf = (settings: { remindAt?: number[] }): number[] => settings.remindAt ?? USUAL;

/** The time that is due now, or null. */
export function dueHour(times: number[], hour: number): number | null {
  return times.filter((time) => time <= hour && hour < time + LATE).sort((a, b) => b - a)[0] ?? null;
}

export const hourIn = (zone: string, now: Date): number =>
  Number(new Intl.DateTimeFormat("en-GB", { timeZone: zone, hour: "2-digit", hourCycle: "h23" }).format(now));

const DAY_PARTS: [from: number, name: string][] = [
  [20, "রাত"],
  [18, "সন্ধ্যা"],
  [16, "বিকেল"],
  [12, "দুপুর"],
  [6, "সকাল"],
  [0, "ভোর"],
];

/** 19 is "7 pm" and "সন্ধ্যা ৭টা". */
export function hourName(hour: number): { en: string; bn: string } {
  const twelve = hour % 12 === 0 ? 12 : hour % 12;
  const part = DAY_PARTS.find(([from]) => hour >= from)![1];
  return { en: `${twelve} ${hour < 12 ? "am" : "pm"}`, bn: `${part} ${new Intl.NumberFormat("bn-BD").format(twelve)}টা` };
}
