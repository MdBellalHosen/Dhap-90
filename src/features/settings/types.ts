import type { Track } from "@/features/tests/bands";
import type { DateString } from "@/lib/dates";

export type UserSettings = {
  /** Target overall band, 5.0 to 9.0 in half steps. */
  targetBand: number;
  /** Full days take about 3 hours, short days about 90 minutes. */
  dayLength: "full" | "short";
  examDate: DateString | null;
  /** From the Placement Test. Missing until it is taken. */
  track?: Track;
  placementRaw?: number;
  /** From the Calibrate page: what to add to the AI's bands for Writing. */
  calibration?: { model: string; rules: string; offset: number; missed: number; count: number };
  /** Places in the menu that the learner has hidden. */
  hidden?: string[];
};

/** What the settings form holds. */
export type SettingsInput = Pick<UserSettings, "targetBand" | "dayLength" | "examDate">;

export const DEFAULT_SETTINGS: UserSettings = {
  targetBand: 8,
  dayLength: "full",
  examDate: null,
};

export const TARGET_BANDS = [5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9];
