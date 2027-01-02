import type { Clip } from "@/features/lessons/types";
import type { Text } from "@/lib/i18n";

/* What the learner writes or talks about. Written in content/prompts, stored in the database. */

export const TASK1_FORMS = ["bar", "line", "pie", "table", "mixed", "process", "map"] as const;
/** General Training: the three tones of a letter. */
export const LETTER_FORMS = ["formal", "semi_formal", "personal"] as const;
export const TASK2_FORMS = ["opinion", "discussion", "two_questions", "advantages", "development"] as const;
export type WritingForm = (typeof TASK1_FORMS)[number] | (typeof LETTER_FORMS)[number] | (typeof TASK2_FORMS)[number];

type Series = { name: string; values: number[] };

/** A picture for Task 1, drawn from its numbers. */
export type Chart =
  | { kind: "bar" | "line"; title: string; unit: string; x: string[]; series: Series[] }
  | { kind: "pie"; title: string; labels: string[]; pies: Series[] }
  | { kind: "table"; title: string; head: string[]; rows: string[][] }
  | { kind: "process"; title: string; steps: string[]; cycle?: boolean }
  | { kind: "map"; title: string; plans: { name: string; items: Place[] }[] };

/** One thing on a map. The map is 100 wide and 70 high. */
export type Place = {
  label: string;
  tone: "building" | "water" | "green" | "road" | "open";
  /** Left, top, width, height. */
  at: [number, number, number, number];
};

/** What a General Training letter has to cover, and the line it begins with. */
export type Letter = { points: [string, string, string]; opening: string };

/** An answer of a known level, with what makes it that level. */
export type Model = { band: number; text: string; note: Text };

export type WritingBody = {
  kind: "writing";
  question: Text;
  figures: Chart[];
  letter?: Letter;
  /** Task 1: what a good overview says. */
  overview: Text | null;
  models: Model[];
};

export type SpokenQuestion = { en: string; bn: string; clip?: Clip };

export type TopicBody = { kind: "topic"; questions: SpokenQuestion[] };

export type CardBody = {
  kind: "card";
  /** "Describe a meal you enjoyed." */
  task: Text;
  points: string[];
  /** Part 3, on the same subject. */
  questions: SpokenQuestion[];
  models: Model[];
};

export type PromptBody = WritingBody | TopicBody | CardBody;

export type Prompt = {
  id: string;
  skill: "writing" | "speaking";
  /** Writing 1 or 2. Speaking 1, or 2 for a card with its Part 3. */
  part: 1 | 2;
  form: WritingForm | null;
  /** A key of TOPICS. */
  topic: string;
  title: Text;
  body: PromptBody;
  /** File in public/audio with the questions, without .mp3 */
  audio: string | null;
};

export const TOPICS: Record<string, Text> = {
  home: { en: "Home and daily life", bn: "বাড়ি ও রোজকার জীবন" },
  education: { en: "Education", bn: "শিক্ষা" },
  work: { en: "Work", bn: "কাজ" },
  food: { en: "Food and health", bn: "খাবার ও স্বাস্থ্য" },
  transport: { en: "Transport and cities", bn: "যাতায়াত ও শহর" },
  environment: { en: "Environment", bn: "পরিবেশ" },
  technology: { en: "Technology and media", bn: "প্রযুক্তি ও media" },
  society: { en: "Society, crime and government", bn: "সমাজ, অপরাধ ও সরকার" },
  business: { en: "Economy and business", bn: "অর্থনীতি ও ব্যবসা" },
  science: { en: "Science and research", bn: "বিজ্ঞান ও গবেষণা" },
  culture: { en: "Culture, history and the arts", bn: "সংস্কৃতি, ইতিহাস ও শিল্প" },
  world: { en: "Travel, language and the world", bn: "ভ্রমণ, ভাষা ও পৃথিবী" },
  people: { en: "People and friends", bn: "মানুষ ও বন্ধু" },
  free_time: { en: "Free time", bn: "অবসর" },
};

export const FORM_NAMES: Record<WritingForm, Text> = {
  bar: { en: "Bar chart", bn: "Bar chart" },
  line: { en: "Line graph", bn: "Line graph" },
  pie: { en: "Pie chart", bn: "Pie chart" },
  table: { en: "Table", bn: "Table" },
  mixed: { en: "Two charts", bn: "দুটো chart" },
  process: { en: "Process", bn: "Process" },
  map: { en: "Map or plan", bn: "Map বা নকশা" },
  formal: { en: "Formal letter", bn: "Formal চিঠি" },
  semi_formal: { en: "Semi-formal letter", bn: "Semi-formal চিঠি" },
  personal: { en: "Personal letter", bn: "ব্যক্তিগত চিঠি" },
  opinion: { en: "Agree or disagree", bn: "একমত নাকি না" },
  discussion: { en: "Discuss both views", bn: "দুই মত আলোচনা" },
  two_questions: { en: "Two questions", bn: "দুটো প্রশ্ন" },
  advantages: { en: "Advantages and disadvantages", bn: "সুবিধা ও অসুবিধা" },
  development: { en: "Positive or negative", bn: "ভালো না খারাপ পরিবর্তন" },
};

/** The line every task ends with. */
export const TASK_RULES: Record<1 | 2, { rule: string; words: number; minutes: number }> = {
  1: {
    rule: "Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    words: 150,
    minutes: 20,
  },
  2: {
    rule: "Give reasons for your answer and include any relevant examples from your own knowledge or experience.",
    words: 250,
    minutes: 40,
  },
};

/** The whole question as one text: for the AI, and for pages that show it in short. */
export function questionOf({ question, letter }: Pick<WritingBody, "question" | "letter">): string {
  return letter ? `${question.en}\n${letter.points.map((point) => `- ${point}`).join("\n")}` : question.en;
}
