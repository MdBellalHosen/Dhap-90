import type { Text } from "@/lib/i18n";

import type { Track } from "./bands";
import type { Reason } from "./marking";
import type { ExamSkill, LogSkill, Mode, Paper, QuestionType } from "./types";

/* Names used on more than one page. */

export const SKILL_NAMES: Record<ExamSkill, string> = {
  listening: "Listening",
  reading: "Reading",
  writing: "Writing",
  speaking: "Speaking",
};

/** The Error Log also takes grammar. */
export const LOG_NAMES: Record<LogSkill, string> = { ...SKILL_NAMES, grammar: "Grammar" };

export const TYPE_NAMES: Record<QuestionType, Text> = {
  notes: { en: "Notes", bn: "Notes" },
  form: { en: "Form", bn: "Form" },
  table: { en: "Table", bn: "Table" },
  flow_chart: { en: "Flow-chart", bn: "Flow-chart" },
  summary: { en: "Summary from the text", bn: "Summary, লেখা থেকে" },
  sentence: { en: "Sentence completion", bn: "Sentence পূরণ" },
  diagram: { en: "Diagram labels", bn: "ছবির অংশের নাম" },
  short_answer: { en: "Short answers", bn: "ছোট উত্তর" },
  mcq: { en: "Multiple choice", bn: "Multiple choice" },
  mcq_multi: { en: "Choose two", bn: "দুটো বাছাই" },
  tfng: { en: "True, False, Not Given", bn: "True, False, Not Given" },
  ynng: { en: "Yes, No, Not Given", bn: "Yes, No, Not Given" },
  matching: { en: "Matching", bn: "মেলানো" },
  map: { en: "Map or plan", bn: "Map বা নকশা" },
  match_info: { en: "Matching information", bn: "তথ্য মেলানো" },
  headings: { en: "Matching headings", bn: "Heading মেলানো" },
  features: { en: "Matching people or things", bn: "ব্যক্তি বা বিষয় মেলানো" },
  endings: { en: "Sentence endings", bn: "Sentence-এর শেষ অংশ" },
  summary_bank: { en: "Summary from a list", bn: "Summary, তালিকা থেকে" },
  language: { en: "Grammar and words", bn: "Grammar ও শব্দ" },
};

export const REASONS: Record<Reason, Text> = {
  blank: { en: "No answer", bn: "উত্তর নেই" },
  spelling: { en: "Right word, wrong spelling", bn: "শব্দ ঠিক, বানান ভুল" },
  plural: { en: "The s at the end: singular or plural", bn: "শেষের s: একবচন না বহুবচন" },
  too_long: { en: "Too many words", bn: "বেশি শব্দ" },
  wrong: { en: "Wrong answer", bn: "ভুল উত্তর" },
};

export const TRACK_NAMES: Record<Track, { name: Text; level: Text; advice: Text }> = {
  foundation: {
    name: { en: "Foundation", bn: "Foundation" },
    level: { en: "about band 4.0 or lower", bn: "প্রায় band 4.0 বা কম" },
    advice: {
      en: "Start at Day 1 and do every day in full. Grammar and everyday words come first.",
      bn: "দিন ১ থেকে শুরু করুন, প্রতিটা দিন পুরো করুন। আগে grammar আর রোজকার শব্দ।",
    },
  },
  builder: {
    name: { en: "Builder", bn: "Builder" },
    level: { en: "about band 4.5 to 5.5", bn: "প্রায় band 4.5 থেকে 5.5" },
    advice: {
      en: "Start at Day 1. You may know the grammar of weeks 1 and 2, so do those days in the short version.",
      bn: "দিন ১ থেকে শুরু করুন। সপ্তাহ ১ ও ২-এর grammar হয়তো জানা, তাই ওই দিনগুলো ছোট করে করুন।",
    },
  },
  advanced: {
    name: { en: "Advanced", bn: "Advanced" },
    level: { en: "about band 6.0 to 7.0", bn: "প্রায় band 6.0 থেকে 7.0" },
    advice: {
      en: "Do weeks 1 to 4 in the short version. Put the time you save into timed practice and into rewriting your essays.",
      bn: "সপ্তাহ ১ থেকে ৪ ছোট করে করুন। বাঁচানো সময় দিন সময় ধরে practice আর essay আবার লেখায়।",
    },
  },
  target: {
    name: { en: "Target 8+", bn: "Target 8+" },
    level: { en: "about band 7.5 or higher", bn: "প্রায় band 7.5 বা বেশি" },
    advice: {
      en: "Work with full tests and hard passages. Aim for writing without errors and for strong answers in Speaking Part 3.",
      bn: "পুরো test আর কঠিন passage নিয়ে কাজ করুন। লক্ষ্য রাখুন নির্ভুল writing আর Speaking Part 3-এর শক্ত উত্তরে।",
    },
  },
};

export function paperName(paper: Paper, mode: Mode): Text {
  const name = { listening: "Listening", reading: "Reading", placement: "Placement Test", drill: "Drill" }[paper];
  const text = mode === "practice" && paper !== "drill" ? `${name} practice` : name;
  return { en: text, bn: text };
}

/** "Part 2", or nothing when the whole paper was taken. */
export function partsName(parts: number[] | null): string {
  if (!parts) return "";
  return parts.length === 1 ? `Part ${parts[0]}` : `Parts ${parts.join(", ")}`;
}

export const percent = (right: number, total: number) => (total === 0 ? 0 : Math.round((right / total) * 100));
