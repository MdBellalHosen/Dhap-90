import type { Text } from "@/lib/i18n";

export type DayKind = "lesson" | "weekly_test" | "full_mock" | "review" | "final_mock";

export type Skill =
  | "listening"
  | "reading"
  | "writing"
  | "speaking"
  | "grammar"
  | "words"
  | "review"
  | "mistakes";

export type PlanTask = {
  /** Stable within a day. Progress is stored against it, so never rename one. */
  key: string;
  skill: Skill;
  title: Text;
  /** What General Training does instead, when Writing Task 1 is about a picture. */
  general?: Text;
  minutes: number;
  shortMinutes: number;
  /** The day counts as done when every required task is ticked. */
  required: boolean;
};

export type PlanDay = {
  dayNo: number;
  week: number;
  moduleNo: number;
  level: string;
  kind: DayKind;
  title: Text;
  tasks: PlanTask[];
};
