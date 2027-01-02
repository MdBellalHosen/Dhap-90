import type { Exercise } from "@/features/lessons/types";
import type { WritingForm } from "@/features/prompts/types";
import type { Text } from "@/lib/i18n";

/** A short set of recordings to write down. */
export type ListenSet = {
  id: string;
  kind: "dictation" | "numbers";
  level: string;
  title: Text;
  voice: string;
  items: {
    say: string;
    accepted: string[];
    /** Dictation: the translation. Numbers: a tip. */
    bn: string;
    /** What to write, for the numbers sets. */
    ask: string | null;
  }[];
};

export type SpeedText = {
  id: string;
  level: string;
  title: Text;
  paragraphs: string[];
  /** The first option is right. They are mixed before they are shown. */
  questions: { question: string; options: [string, string, string] }[];
};

/** Words that belong together: "make a decision", never "do a decision". */
export type Collocation = { text: string; bn: string; gap: string; wrong: string[]; example: string };
export type CollocationTopic = { id: string; title: Text; items: Collocation[] };

/** One sentence said in other words. */
export type ParaphraseSet = {
  id: string;
  level: string;
  title: Text;
  /** What this set teaches, with an example. */
  rule: Text;
  exercises: Exercise[];
  /** Sentences to say again in one's own words, each with one good answer. */
  free: { from: string; to: string }[];
};

/** A Bangla sentence, and the way to its English. */
export type BanglaSentence = { bn: string; steps: Text[]; accepted: string[] };
export type BanglaSet = { id: string; level: string; title: Text; items: BanglaSentence[] };

/** Two sounds that Bangla speakers mix up. */
export type SoundSet = {
  id: string;
  title: Text;
  /** How the mouth makes each of them. */
  how: { sound: string; text: Text }[];
  pairs: [string, string][];
};
export type StressWord = { word: string; /** Syllables, the strong one in capitals: pho TO gra pher */ parts: string[]; strong: number; bn: string };

export type ShadowTalk = { id: string; level: string; title: Text; voice: string; lines: [en: string, bn: string][] };

export type Idea = { point: Text; because: Text; example: Text };
export type IdeaTopic = { topic: string; question: string; yes: Idea[]; no: Idea[]; words: [en: string, bn: string][] };

/** One way to write a letter, and who it is for. */
export type Tone = { form: WritingForm; reader: Text; opening: string; ending: string; name: string; rules: Text[] };
/** The same thing said in the three tones, formal first. */
export type LetterPhrases = { id: string; title: Text; lines: [formal: string, semiFormal: string, personal: string][] };
export type LetterSet = { id: string; title: Text; about: Text; exercises: Exercise[] };

/** One paragraph to copy on the keyboard. */
export type TypingText = { id: string; level: string; title: Text; text: string };

/** Why an answer that was said is not the answer. */
export const TRAP_REASONS = ["changed", "refused", "time", "other", "condition"] as const;
export type TrapReason = (typeof TRAP_REASONS)[number];

/** Short talks in which several answers are heard and one stays. */
export type TrapSet = {
  id: string;
  level: string;
  title: Text;
  voices: [string, string];
  talks: { question: string; stays: string; out: { text: string; reason: TrapReason }[]; /** Bangla */ why: string; lines: string[] }[];
};

/** A short text with statements that are true, false or not given, and the sentence that decides each. */
export type ProofText = {
  id: string;
  level: string;
  title: Text;
  sentences: string[];
  /** `at` is the sentence that proves it. For "not given" it is the nearest one. */
  statements: { text: string; verdict: "T" | "F" | "N"; at: number; why: Text }[];
};
