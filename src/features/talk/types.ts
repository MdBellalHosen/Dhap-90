import type { Correction, Fluency } from "@/features/scoring/types";
import type { Text } from "@/lib/i18n";

/* A conversation with the AI examiner: it asks, hears the answer, and asks on from there. */

export type TalkTurn = {
  /** What the examiner says before the question, about the answer before it. */
  reply: string;
  question: string;
  questionBn: string;
  /** Exactly what the learner said. Null until the question has an answer. */
  answer: string | null;
  seconds: number;
  pauses: number;
  /** Written instead of spoken. */
  typed: boolean;
};

export type TalkFeedback = {
  summary: Text;
  corrections: Correction[];
  /** One or two answers, said one band higher. By question, from 1. */
  better: { no: number; text: string }[];
  /** Plain words the learner used, and a more exact way to say it. */
  words: { said: string; better: string; bn: string }[];
  model: string;
};

export const LENGTHS = [5, 8] as const;

/** An answer in Part 3 takes half a minute to a minute. After this the examiner would stop you. */
export const MOST_SECONDS = 120;

export const newTurn = (question: string, questionBn: string, reply = ""): TalkTurn => ({
  reply,
  question,
  questionBn,
  answer: null,
  seconds: 0,
  pauses: 0,
  typed: false,
});

/** Fewer words than this hardly show what somebody can do. */
export const ENOUGH_WORDS: Record<1 | 3, number> = { 1: 20, 3: 40 };

export type Numbers = Fluency & { answers: number; average: number; short: number[] };
