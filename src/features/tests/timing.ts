import { TASK_RULES } from "@/features/prompts/types";

import type { Mode, Paper } from "./types";

/* Time limits, and where the recording should be at any moment. */

const READING_PART = 20 * 60;
const CHECK_PER_PART = 30;
const PLACEMENT = 30 * 60;

/** Seconds allowed, or null when there is no clock. */
export function secondsAllowed(
  paper: Paper,
  mode: Mode,
  sections: { audioSeconds: number | null }[],
): number | null {
  if (mode === "practice") return null;
  switch (paper) {
    case "reading":
      return READING_PART * sections.length;
    case "listening":
      return (
        Math.ceil(sections.reduce((sum, section) => sum + (section.audioSeconds ?? 0), 0)) +
        CHECK_PER_PART * sections.length
      );
    case "placement":
      return PLACEMENT;
    // Writing has its own time, and an interview goes from question to question.
    case "writing":
    case "speaking":
    case "drill":
      return null;
  }
}

/** 20 minutes for Task 1 and 40 for Task 2: together the hour of the exam. */
export function writingSeconds(mode: Mode, parts: (1 | 2)[]): number | null {
  return mode === "practice" ? null : parts.reduce((sum, part) => sum + TASK_RULES[part].minutes * 60, 0);
}

/** In a listening test the recording follows the clock, so it cannot be paused or heard twice. */
export function recordingAt(lengths: number[], elapsed: number): { part: number; offset: number } | null {
  let start = 0;
  for (const [part, length] of lengths.entries()) {
    if (elapsed < start + length) return { part, offset: Math.max(0, elapsed - start) };
    start += length;
  }
  return null;
}

/** 65 is "1:05", 3600 is "60:00". */
export function clock(seconds: number): string {
  const whole = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, "0")}`;
}
