import "server-only";

import timings from "@content/audio/timings.json";

import type { Clip } from "@/features/lessons/types";

/** Where each item starts and ends in the recording of a set. */
export function clipsFor(audio: string): Clip[] {
  return ((timings as unknown as Record<string, { clips?: Clip[] }>)[audio]?.clips ?? []) as Clip[];
}
