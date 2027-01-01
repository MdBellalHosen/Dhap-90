import type { Clip } from "@/features/lessons/types";

import type { Prompt } from "./types";

/* A speaking sitting as a row of steps (PRD 7.4): each one is a question and its answer. */

export type Step = {
  no: number;
  part: 1 | 2 | 3;
  kind: "question" | "talk";
  /** The subject of the question, said when it changes. */
  about: string;
  text: string;
  textBn: string;
  /** For the long turn. */
  points: string[];
  audio: string | null;
  clip: Clip | null;
  /** The longest answer, in seconds. */
  most: number;
};

const MOST = { 1: 45, 2: 120, 3: 90 } as const;
/** One minute to make notes before the long turn. */
export const PREPARE = 60;

export function stepsFor(prompts: Prompt[], parts: number[] | null): Step[] {
  const wanted = (part: number) => parts === null || parts.includes(part);
  const steps: Omit<Step, "no">[] = [];
  for (const prompt of prompts) {
    const { body } = prompt;
    if (body.kind === "writing") continue;
    const part = body.kind === "topic" ? 1 : 3;
    if (body.kind === "card" && wanted(2)) {
      steps.push({
        part: 2,
        kind: "talk",
        about: prompt.title.en,
        text: body.task.en,
        textBn: body.task.bn,
        points: body.points,
        audio: null,
        clip: null,
        most: MOST[2],
      });
    }
    if (!wanted(part)) continue;
    for (const question of body.questions) {
      steps.push({
        part,
        kind: "question",
        about: prompt.title.en,
        text: question.en,
        textBn: question.bn,
        points: [],
        audio: prompt.audio,
        clip: question.clip ?? null,
        most: MOST[part],
      });
    }
  }
  return steps.sort((a, b) => a.part - b.part).map((step, i) => ({ ...step, no: i + 1 }));
}

/** The question as the AI reads it. */
export const questionText = (step: Step) =>
  step.kind === "talk" ? `${step.text} You should say: ${step.points.join("; ")}.` : step.text;

/** All three parts: only then is there a band for Speaking. */
export const isWholeInterview = (steps: Step[]) => [1, 2, 3].every((part) => steps.some((step) => step.part === part));
