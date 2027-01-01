import "server-only";

import timings from "@content/audio/timings.json";
import { EXAMINER_AUDIO, EXAMINER_LINES } from "@content/prompts/examiner";

import type { Clip } from "@/features/lessons/types";
import type { ExaminerLines } from "@/features/tests/player/speaking";

export function examinerLines(): ExaminerLines {
  const { clips } = (timings as unknown as Record<string, { clips: Clip[] }>)[EXAMINER_AUDIO]!;
  const names = Object.keys(EXAMINER_LINES) as (keyof typeof EXAMINER_LINES)[];
  return {
    audio: EXAMINER_AUDIO,
    clips: Object.fromEntries(names.map((name, i) => [name, clips[i]!])) as ExaminerLines["clips"],
  };
}
