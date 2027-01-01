import type { Text } from "@/lib/i18n";

import type { Correction, CriterionKey } from "./types";

export const CRITERION_NAMES: Record<CriterionKey, { name: string; about: Text }> = {
  task: {
    name: "Task Response",
    about: { en: "Did you answer all of the question, with ideas that you explain?", bn: "পুরো প্রশ্নের উত্তর দিয়েছেন কি, আর যুক্তিগুলো বুঝিয়ে বলেছেন কি?" },
  },
  coherence: {
    name: "Coherence and Cohesion",
    about: { en: "Is the order clear, and are the sentences linked?", bn: "সাজানো পরিষ্কার কি, আর sentence-গুলো জোড়া লাগানো কি?" },
  },
  fluency: {
    name: "Fluency and Coherence",
    about: { en: "Do you keep going, and is it easy to follow?", bn: "না থেমে বলতে পারেন কি, আর কথা অনুসরণ করা সহজ কি?" },
  },
  lexical: {
    name: "Lexical Resource",
    about: { en: "Do you have the words, and are they the right ones?", bn: "যথেষ্ট শব্দ আছে কি, আর ঠিক জায়গায় ঠিক শব্দ কি?" },
  },
  grammar: {
    name: "Grammatical Range and Accuracy",
    about: { en: "Different kinds of sentences, and how many are right?", bn: "নানা রকম sentence আছে কি, আর কতগুলো নির্ভুল?" },
  },
  pronunciation: {
    name: "Pronunciation",
    about: { en: "Is every word easy to understand?", bn: "প্রতিটা শব্দ সহজে বোঝা যায় কি?" },
  },
};

const TASK_1_ABOUT: Text = {
  en: "Did you cover the task: the main features and a clear overview, or all three points of the letter?",
  bn: "যা চাওয়া হয়েছে সব বলেছেন কি: মূল বিষয় আর পরিষ্কার overview, বা চিঠির তিনটা কথাই?",
};

export const criterionAbout = (key: CriterionKey, part: number) =>
  key === "task" && part === 1 ? TASK_1_ABOUT : CRITERION_NAMES[key].about;

/** Task 1 has its own name for the first criterion. */
export const criterionName = (key: CriterionKey, part: number) =>
  key === "task" && part === 1 ? "Task Achievement" : CRITERION_NAMES[key].name;

export const CORRECTION_NAMES: Record<Correction["kind"], Text> = {
  grammar: { en: "Grammar", bn: "Grammar" },
  word: { en: "Word choice", bn: "শব্দ বাছাই" },
  spelling: { en: "Spelling", bn: "বানান" },
  linking: { en: "Linking", bn: "জোড়া লাগানো" },
  punctuation: { en: "Punctuation", bn: "যতিচিহ্ন" },
};
