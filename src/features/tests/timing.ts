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
    case "drill":
      return null;
  }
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
