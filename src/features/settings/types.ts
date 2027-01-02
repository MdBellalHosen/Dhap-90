import type { Track } from "@/features/tests/bands";
import type { Exam } from "@/features/tests/types";
import type { DateString } from "@/lib/dates";

export type UserSettings = {
  /** Target overall band, 5.0 to 9.0 in half steps. */
  targetBand: number;
  /** Full days take about 3 hours, short days about 90 minutes. */
  dayLength: "full" | "short";
  examDate: DateString | null;
  /** Which version of IELTS the learner takes. Missing means Academic. */
  exam?: Exam;
  /** From the Placement Test. Missing until it is taken. */
  track?: Track;
  placementRaw?: number;
  /** From the Calibrate page: what to add to the AI's bands for Writing. */
  calibration?: { model: string; rules: string; offset: number; missed: number; count: number };
  /** Places in the menu that the learner has hidden. */
  hidden?: string[];
  /** Lines of the exam-day list that are ticked, such as "bag/id". */
  ready?: string[];
  /** When to remind, as hours of the day, earliest first. Missing: the usual times. */
  remindAt?: number[];
  /** The day of the last backup file. */
  backupOn?: DateString;
  /** Tests whose answers a person has checked. `code` stands for the test as it was on that day. */
  checked?: Record<string, { by: string; on: DateString; code: string }>;
};

export const examOf = (settings: Partial<UserSettings>): Exam => settings.exam ?? "academic";

/** What the settings form holds. */
export type SettingsInput = Pick<UserSettings, "targetBand" | "dayLength" | "examDate"> & { exam: Exam };

export const DEFAULT_SETTINGS: UserSettings = {
  targetBand: 8,
  dayLength: "full",
  examDate: null,
};

export const TARGET_BANDS = [5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9];
