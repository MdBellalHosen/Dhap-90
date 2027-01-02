import type { Text } from "@/lib/i18n";

/* The shape of a test, as it is written in content/ and stored in the database. */

export type Skill = "listening" | "reading" | "language";

/** The four parts of the exam. */
export type ExamSkill = "listening" | "reading" | "writing" | "speaking";

/** The two versions of IELTS. Listening and Speaking are the same in both. */
export type Exam = "academic" | "general";

/** What a mistake in the Error Log is about. */
export type LogSkill = ExamSkill | "grammar";

/** Which questions one sitting covers. */
export type Paper = ExamSkill | "placement" | "drill";

/** Papers with right and wrong answers. */
export type QuestionPaper = Exclude<Paper, "writing" | "speaking">;

export type Mode = "test" | "practice";

export type QuestionType =
  // write a word
  | "notes"
  | "form"
  | "table"
  | "flow_chart"
  | "summary"
  | "sentence"
  | "diagram"
  | "short_answer"
  // choose
  | "mcq"
  | "mcq_multi"
  | "tfng"
  | "ynng"
  | "matching"
  | "map"
  | "match_info"
  | "headings"
  | "features"
  | "endings"
  | "summary_bank"
  // placement only
  | "language";

export type Option = { key: string; text: string };

/** Gaps are written as {7}: the number of the question that fills them. */
export type Layout =
  | { kind: "notes"; sections: { heading?: string; lines: string[] }[] }
  | { kind: "table"; head?: string[]; rows: string[][] }
  | { kind: "flow"; steps: string[] }
  | { kind: "text"; paragraphs: string[] }
  | { kind: "list"; figure?: FigureId };

export type FigureId = "ashmere-park" | "harbour-museum" | "drip-irrigation" | "westbrook-college" | "kingsmoor-farm" | "linford-station" | "marlow-wetlands" | "harbour-tram";

export type Question = {
  number: number;
  prompt?: string;
  options?: Option[];
  /** The right answers. For a letter question, the letter. "(the) station" makes a word optional. */
  accepted: string[];
  /** The exact words in the passage or recording that prove it. */
  evidence: string;
  explain: Text;
};

export type QuestionGroup = {
  type: QuestionType;
  instruction: Text;
  /** Most words allowed in one gap. `number` allows a number as well. */
  limit?: { words: number; number?: boolean };
  title?: string;
  layout: Layout;
  /** A shared box of choices: headings, people, endings, map letters. */
  options?: Option[];
  questions: Question[];
};

export type Paragraph = { label?: string; en: string; bn: string };

export type ScriptItem =
  | { kind: "line"; speaker: string; en: string; bn: string }
  | { kind: "narrator"; en: string }
  | { kind: "pause"; seconds: number };

type SectionBase = { partNo: number; title: string; groups: QuestionGroup[] };

export type ReadingSection = SectionBase & { skill: "reading"; passage: Paragraph[] };
export type ListeningSection = SectionBase & {
  skill: "listening";
  /** File in public/audio, without .mp3 */
  audio: string;
  speakers: Record<string, { name: string; voice: string }>;
  script: ScriptItem[];
};
export type LanguageSection = SectionBase & { skill: "language" };
export type TestSection = ReadingSection | ListeningSection | LanguageSection;

/** "short" tests take 25 or 50 minutes. "bank" holds single writing and speaking tasks taken on their own. */
export type TestKind = "full" | "weekly" | "short" | "placement" | "drill" | "bank";

export type Test = {
  id: string;
  kind: TestKind;
  title: Text;
  sections: TestSection[];
  /** Ids of its tasks in content/prompts. */
  writing?: string[];
  speaking?: string[];
  /** What General Training has instead: the Reading sections, and the Writing tasks. */
  general?: { sections?: ReadingSection[]; writing?: string[] };
};
