import type { Text } from "@/lib/i18n";

/** Why a mark was lost, as the learner sees it after reading the explanation. */
export const CAUSES = ["word", "trap", "question", "place", "time"] as const;
export type Cause = (typeof CAUSES)[number];

export const CAUSE_NAMES: Record<Cause, Text> = {
  word: { en: "I did not know a word", bn: "একটা শব্দ জানতাম না" },
  trap: { en: "I fell for a trap", bn: "ফাঁদে পড়েছি" },
  question: { en: "I misread the question", bn: "প্রশ্ন ভুল বুঝেছি" },
  place: { en: "I lost the place", bn: "জায়গাটা খুঁজে পাইনি" },
  time: { en: "I ran out of time", bn: "সময় ছিল না" },
};

export const SCREENS = ["phone", "tablet", "computer"] as const;
export type Screen = (typeof SCREENS)[number];

export type MockAdvice = {
  /** Two sentences: where the learner stands, and what matters most now. */
  summary: Text;
  /** What went well and should stay as it is. */
  keep: Text;
  /** The three that bring the most, each with a place in the app to work on it. */
  first: { place: string; title: Text; why: Text; how: Text }[];
  model: string;
};
