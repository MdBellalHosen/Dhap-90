import type { Text } from "@/lib/i18n";

/* What comes back after a piece of writing or speaking has been scored. */

export const WRITING_KEYS = ["task", "coherence", "lexical", "grammar"] as const;
export const SPEAKING_KEYS = ["fluency", "lexical", "grammar", "pronunciation"] as const;
export type CriterionKey = (typeof WRITING_KEYS)[number] | (typeof SPEAKING_KEYS)[number];

export type Criterion = {
  key: CriterionKey;
  /** Null when it could not be judged: Pronunciation without the recording. */
  band: number | null;
  /** The learner's own words that show it. */
  evidence: string[];
  why: Text;
  next: Text;
};

export type Correction = {
  wrong: string;
  right: string;
  kind: "grammar" | "word" | "spelling" | "linking" | "punctuation";
  why: Text;
};

export type Feedback = {
  summary: Text;
  corrections: Correction[];
  /** The learner's own ideas, said one band higher. For speaking, by question. */
  better: { no: number; text: string }[];
  /** Words that were hard to understand. */
  sounds: { word: string; tip: Text }[];
  /** Rules the code applied after the AI: a missing overview, too few words. */
  limits: Text[];
};

/** Counted from the recordings, not guessed by the AI. */
export type Fluency = { words: number; seconds: number; fillers: number; pauses: number };

export type ScoreState = "none" | "pending" | "scoring" | "done" | "failed";
