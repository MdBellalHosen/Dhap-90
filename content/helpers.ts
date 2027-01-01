import type { ScriptItem } from "@/features/tests/types";
import type { Text } from "@/lib/i18n";

export const t = (en: string, bn: string): Text => ({ en, bn });
export const narrator = (en: string): ScriptItem => ({ kind: "narrator", en });
export const pause = (seconds: number): ScriptItem => ({ kind: "pause", seconds });
export const line = (speaker: string, en: string, bn: string): ScriptItem => ({ kind: "line", speaker, en, bn });

const LIMITS = {
  word: t(
    "Write ONE WORD ONLY for each answer.",
    "প্রতিটা উত্তরে শুধু একটা শব্দ লিখুন।",
  ),
  wordOrNumber: t(
    "Write ONE WORD AND/OR A NUMBER for each answer.",
    "প্রতিটা উত্তরে একটা শব্দ, একটা সংখ্যা, বা দুটোই লিখুন।",
  ),
  twoWords: t(
    "Write NO MORE THAN TWO WORDS from the passage for each answer.",
    "Passage থেকে সর্বোচ্চ দুটো শব্দ লিখুন।",
  ),
  wordFromPassage: t(
    "Choose ONE WORD ONLY from the passage for each answer.",
    "Passage থেকে প্রতিটা উত্তরে শুধু একটা শব্দ নিন।",
  ),
};

/** "Complete the notes below." plus the word limit, in both languages. */
export function complete(what: Text, limit: keyof typeof LIMITS): Text {
  return { en: `${what.en} ${LIMITS[limit].en}`, bn: `${what.bn} ${LIMITS[limit].bn}` };
}
