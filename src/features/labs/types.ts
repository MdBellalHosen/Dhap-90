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
