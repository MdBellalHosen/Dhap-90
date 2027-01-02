import type { Exercise } from "@/features/lessons/types";
import { mixed, mixer } from "@/features/words/quiz";

import { LEVEL_PASS, type LevelId, LEVEL_IDS, LEVELS, PER_LEVEL } from "./levels";

/* The level check: eight questions from eight lessons of a level, then up or down. Pure. */

export type CheckQuestion = { lesson: string; exercise: Exercise };
export type CheckLevel = { id: LevelId; questions: CheckQuestion[] };

/** Another choice for every sitting. Only questions with answers to choose from: they take seconds. */
export function buildCheck(lessons: { id: string; exercises: Exercise[] }[], seed: number): CheckLevel[] {
  const random = mixer(seed);
  return LEVELS.map((level) => {
    const questions = mixed(level.lessons, random).flatMap((id): CheckQuestion[] => {
      const choices = lessons.find((one) => one.id === id)?.exercises.filter((one) => one.kind === "choose" && !one.say) ?? [];
      const exercise = mixed(choices, random)[0];
      return exercise ? [{ lesson: id, exercise }] : [];
    });
    return { id: level.id, questions: questions.slice(0, PER_LEVEL).map((one, i) => ({ ...one, exercise: { ...one.exercise, no: i + 1 } })) };
  });
}

/** The middle of the scale: most people need only two or three rounds from here. */
export const FIRST_LEVEL = LEVEL_IDS.indexOf("B1");

export type Outcome = { next: number } | { level: number };

/** `passed` holds what is known about each level so far. A level of -1 means: begin with A1. */
export function afterLevel(at: number, right: number, total: number, passed: Map<number, boolean>): Outcome {
  const ok = right / total >= LEVEL_PASS;
  passed.set(at, ok);
  if (ok) return at === LEVEL_IDS.length - 1 || passed.get(at + 1) === false ? { level: at } : { next: at + 1 };
  return at === 0 || passed.get(at - 1) ? { level: at - 1 } : { next: at - 1 };
}
