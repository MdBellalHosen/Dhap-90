import type { DateString } from "@/lib/dates";

export type UserSettings = {
  /** Target overall band, 5.0 to 9.0 in half steps. */
  targetBand: number;
  /** Full days take about 3 hours, short days about 90 minutes. */
  dayLength: "full" | "short";
  examDate: DateString | null;
};

export const DEFAULT_SETTINGS: UserSettings = {
  targetBand: 8,
  dayLength: "full",
  examDate: null,
};

export const TARGET_BANDS = [5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9];
