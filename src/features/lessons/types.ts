import type { Exam } from "@/features/tests/types";
import type { Text } from "@/lib/i18n";

/* One lesson: why, the rule, one solved together, practice, and its use in IELTS (PRD 4.2). */

/** "advanced" lessons lead from band 7 to 8. "own" lessons were made in the chat. */
export type LessonKind = "intro" | "grammar" | "skill" | "advanced" | "own";
export type Slot = "grammar" | "main" | "second" | "writing" | "speaking";

/** An English sentence with its Bangla translation. */
export type Pair = [en: string, bn: string];

export type Point = {
  title?: Text;
  text?: Text;
  examples?: Pair[];
  table?: { head: string[]; rows: string[][] };
};

/** What Bangla speakers often say, and what to say instead. */
export type Slip = { wrong: string; right: string; why: Text; also?: string[] };

/** One question solved step by step. */
export type Worked = { question: string; answer: string; steps: Text[] };

export type Exercise = {
  no: number;
  /** choose one, type a word, or write a wrong sentence again */
  kind: "choose" | "type" | "fix";
  /** ___ marks the gap */
  prompt: string;
  /** In the order they are shown. */
  options: string[];
  accepted: string[];
  explain: Text;
  /** Spoken before the question. Its place in the lesson's recording comes with the seed. */
  say?: string;
  clip?: Clip;
};

export type Clip = [from: number, to: number];

/** A piece of writing or speaking, checked by the learner against a list and a model. */
export type Task = {
  mode: "write" | "speak";
  prompt: Text;
  /** Fewest words, for writing. */
  words?: number;
  /** Seconds to prepare and to speak, for speaking. */
  prepare?: number;
  speak?: number;
  checklist: Text[];
  model: string;
  modelBn: string;
};

/** A short text to read before the questions. */
export type Passage = { title: string; paragraphs: Pair[] };

export type LessonBody = {
  why: Text;
  points: Point[];
  slips: Slip[];
  worked: Worked | null;
  passage: Passage | null;
  exercises: Exercise[];
  task: Task | null;
  use: Text | null;
  /** File in public/audio with every spoken line, without .mp3 */
  audio: string | null;
  /** A whole exam task to do with what was learnt: an id in content/prompts. */
  prompt?: string;
};

export type Lesson = LessonBody & {
  id: string;
  kind: LessonKind;
  /** Null for Module 0, which comes before Day 1. */
  dayNo: number | null;
  slot: Slot | null;
  /** Only for one version of the exam. Missing when everybody learns it. */
  exam?: Exam | null;
  title: Text;
  minutes: number;
};
