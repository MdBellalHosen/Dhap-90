import type { FigureId, Layout, ListeningSection, Option, Paragraph, Question, QuestionGroup, ReadingSection, ScriptItem, Test } from "@/features/tests/types";

import { complete, line, narrator, pause, t } from "../helpers";

/*
 * A short way to write a test, because there are many of them.
 *
 * Script, one item on each line:
 *   N Part 1. You will hear ...          the narrator
 *   P 30                                 a silence of 30 seconds
 *   K Good evening. | শুভ সন্ধ্যা।          speaker K, in English and in Bangla
 *
 * Passage, one paragraph on each line:
 *   Bridges are old. | সেতু পুরোনো।        or, with a letter or a heading:  A: Bridges ...
 *
 * Questions, one on each line. The part before the evidence depends on the type:
 *   1 | accepted;also accepted | evidence | why, in English | why, in Bangla          a gap
 *   1 What did he buy? | B | evidence | why | কেন                                       choose a letter
 *   1 What did he buy? / a map / a book / a pen | B | ...                              with its own choices
 *
 * Evidence is copied from the source. "We have ... last year" stands for everything from the
 * first words to the last ones.
 */

type Two = [en: string, bn: string];

const lines = (text: string) =>
  text
    .trim()
    .split("\n")
    .map((one) => one.trim())
    .filter(Boolean);

const cut = (text: string, count: number) => {
  const parts = text.split(" | ").map((part) => part.trim());
  if (parts.length !== count) throw new Error(`${count} parts are needed, not ${parts.length}: ${text}`);
  return parts;
};

const LETTERS = "ABCDEFGHIJ";
const ROMAN = ["i", "ii", "iii", "iv", "v", "vi", "vii", "viii", "ix", "x"];

export const letters = (texts: string): Option[] => lines(texts).map((text, i) => ({ key: LETTERS[i]!, text }));
const numerals = (texts: string): Option[] => lines(texts).map((text, i) => ({ key: ROMAN[i]!, text }));
const range = (options: Option[]) => [options[0]!.key, options.at(-1)!.key] as const;

/** Finds the whole sentence for "first words ... last words". */
function evidenceIn(sources: string[], short: string): string {
  const [from, to, more] = short.split(" ... ");
  if (to === undefined || more !== undefined) return short;
  for (const source of sources) {
    const start = source.indexOf(from!);
    const end = start < 0 ? -1 : source.indexOf(to, start + from!.length);
    if (end >= 0) return source.slice(start, end + to.length);
  }
  throw new Error(`Not in the source: ${short}`);
}

const gapQuestions = (text: string): Question[] =>
  lines(text).map((one) => {
    const [no, accepted, evidence, en, bn] = cut(one, 5) as [string, string, string, string, string];
    return { number: Number(no), accepted: accepted.split(";").map((answer) => answer.trim()), evidence, explain: t(en, bn) };
  });

const choiceQuestions = (text: string): Question[] =>
  lines(text).map((one) => {
    const [asked, accepted, evidence, en, bn] = cut(one, 5) as [string, string, string, string, string];
    const [, no, rest] = /^(\d+) ?(.*)$/.exec(asked) ?? [];
    const [prompt, ...choices] = (rest ?? "").split(" / ").map((part) => part.trim());
    return {
      number: Number(no),
      ...(prompt ? { prompt } : {}),
      ...(choices.length > 0 ? { options: choices.map((choice, i) => ({ key: LETTERS[i]!, text: choice })) } : {}),
      accepted: [accepted],
      evidence,
      explain: t(en, bn),
    };
  });

/* Gaps */

type Limit = Parameters<typeof complete>[1];
const LIMIT: Record<Limit, QuestionGroup["limit"]> = {
  word: { words: 1 },
  wordOrNumber: { words: 1, number: true },
  twoWords: { words: 2 },
  wordFromPassage: { words: 1 },
};

const gaps = (type: QuestionGroup["type"], what: Two, limit: Limit, title: string | null, layout: Layout, text: string): QuestionGroup => ({
  type,
  instruction: complete(t(`Complete the ${what[0]} below.`, `নিচের ${what[1]} পূরণ করুন।`), limit),
  limit: LIMIT[limit],
  ...(title ? { title } : {}),
  layout,
  questions: gapQuestions(text),
});

/** Notes: "# Heading" begins a new part. */
function noteParts(text: string) {
  const parts: { heading?: string; lines: string[] }[] = [];
  for (const one of lines(text)) {
    if (one.startsWith("# ")) parts.push({ heading: one.slice(2), lines: [] });
    else (parts.at(-1) ?? parts[parts.push({ lines: [] }) - 1]!).lines.push(one);
  }
  return parts;
}
const cells = (text: string) => lines(text).map((row) => row.split(" | ").map((cell) => cell.trim()));

export const notes = (limit: Limit, title: string, text: string, questions: string) =>
  gaps("notes", ["notes", "notes"], limit, title, { kind: "notes", sections: noteParts(text) }, questions);
export const sentences = (limit: Limit, text: string, questions: string) =>
  gaps("sentence", ["sentences", "sentence-গুলো"], limit, null, { kind: "notes", sections: [{ lines: lines(text) }] }, questions);
export const summary = (limit: Limit, title: string, text: string, questions: string) =>
  gaps("summary", ["summary", "summary"], limit, title, { kind: "text", paragraphs: lines(text) }, questions);
export const form = (limit: Limit, title: string, text: string, questions: string) =>
  gaps("form", ["form", "form"], limit, title, { kind: "table", rows: cells(text) }, questions);
/** The first line is the head of the table. */
export function table(limit: Limit, title: string, text: string, questions: string) {
  const [head, ...rows] = cells(text);
  return gaps("table", ["table", "table"], limit, title, { kind: "table", head: head!, rows }, questions);
}
export const flow = (limit: Limit, title: string, text: string, questions: string) =>
  gaps("flow_chart", ["flow chart", "flow chart"], limit, title, { kind: "flow", steps: lines(text) }, questions);

/** "1 Who made it? | accepted | evidence | why | কেন" */
export const shortAnswers = (questions: string): QuestionGroup => ({
  type: "short_answer",
  instruction: t(
    "Answer the questions below. Write NO MORE THAN TWO WORDS AND/OR A NUMBER from the passage for each answer.",
    "নিচের প্রশ্নের উত্তর দিন। Passage থেকে সর্বোচ্চ দুটো শব্দ, একটা সংখ্যা, বা দুটোই লিখুন।",
  ),
  limit: { words: 2, number: true },
  layout: { kind: "list" },
  questions: choiceQuestions(questions).map((one) => ({ ...one, accepted: one.accepted.flatMap((answer) => answer.split(";").map((part) => part.trim())) })),
});

/* Choices */

const choose = (type: QuestionGroup["type"], instruction: Two, questions: string, extra: Partial<QuestionGroup> = {}): QuestionGroup => ({
  type,
  instruction: t(...instruction),
  layout: { kind: "list" },
  ...extra,
  questions: choiceQuestions(questions),
});

export const mcq = (questions: string) => {
  const four = choiceQuestions(questions)[0]?.options?.length === 4;
  return choose(
    "mcq",
    four
      ? ["Choose the correct letter, A, B, C or D.", "সঠিক অক্ষরটা বাছুন: A, B, C বা D।"]
      : ["Choose the correct letter, A, B or C.", "সঠিক অক্ষরটা বাছুন: A, B বা C।"],
    questions,
  );
};
export const two = (title: string, options: string, questions: string) =>
  choose("mcq_multi", ["Choose TWO letters, A to E.", "A থেকে E-এর মধ্যে দুটো অক্ষর বাছুন।"], questions, { title, options: letters(options) });
export function matching([en, bn]: Two, options: string, questions: string) {
  const list = letters(options);
  const [from, to] = range(list);
  return choose("matching", [`${en} Choose the correct letter, ${from} to ${to}.`, `${bn} ${from} থেকে ${to}-এর সঠিক অক্ষর বাছুন।`], questions, { options: list });
}
export const plan = (figure: FigureId, last: string, questions: string) =>
  choose(
    "map",
    [`Label the plan below. Choose the correct letter, A to ${last}, for each place.`, `নিচের plan-এ জায়গাগুলো চিহ্নিত করুন। প্রতিটার জন্য A থেকে ${last}-এর সঠিক অক্ষর বাছুন।`],
    questions,
    { layout: { kind: "list", figure }, options: [...LETTERS.slice(0, LETTERS.indexOf(last) + 1)].map((key) => ({ key, text: "" })) },
  );
export const tfng = (questions: string) =>
  choose(
    "tfng",
    ["Do the statements agree with the text? Choose TRUE, FALSE or NOT GIVEN.", "কথাগুলো কি লেখার সাথে মেলে? মিললে TRUE, উল্টো হলে FALSE, তথ্য না থাকলে NOT GIVEN।"],
    questions,
  );
export const ynng = (questions: string) =>
  choose(
    "ynng",
    ["Do the statements agree with the views of the writer? Choose YES, NO or NOT GIVEN.", "কথাগুলো কি লেখকের মতের সাথে মেলে? মিললে YES, উল্টো হলে NO, লেখক কিছু না বললে NOT GIVEN।"],
    questions,
  );
export const headings = (last: string, options: string, questions: string) =>
  choose(
    "headings",
    [`Choose the correct heading for each paragraph, A to ${last}, from the list below.`, `A থেকে ${last}, প্রতিটা paragraph-এর সঠিক শিরোনাম নিচের তালিকা থেকে বাছুন।`],
    questions,
    { options: numerals(options) },
  );
const keysTo = (last: string): Option[] => [...LETTERS.slice(0, LETTERS.indexOf(last) + 1)].map((key) => ({ key, text: "" }));
export const information = (last: string, questions: string) =>
  choose(
    "match_info",
    ["Which paragraph contains the following information? You may use any letter more than once.", "নিচের তথ্যগুলো কোন paragraph-এ? একই অক্ষর একাধিকবার আসতে পারে।"],
    questions,
    { options: keysTo(last) },
  );
/** General Training, Section 1: short texts with letters. */
export const whichText = ([en, bn]: Two, last: string, questions: string) =>
  choose("match_info", [`${en} You may use any letter more than once.`, `${bn} একই অক্ষর একাধিকবার আসতে পারে।`], questions, { options: keysTo(last) });
export function features([en, bn]: Two, options: string, questions: string) {
  const list = letters(options);
  const [from, to] = range(list);
  return choose("features", [`${en} Choose ${from} to ${to}. You may use any letter more than once.`, `${bn} ${from} থেকে ${to} বাছুন। একই অক্ষর একাধিকবার আসতে পারে।`], questions, { options: list });
}
export function endings(options: string, questions: string) {
  const list = letters(options);
  const [from, to] = range(list);
  return choose("endings", [`Complete each sentence with the correct ending, ${from} to ${to}.`, `প্রতিটা sentence-এর সঠিক শেষ অংশ বাছুন, ${from} থেকে ${to}।`], questions, { options: list });
}
/** Gaps that are filled from a box of words. */
export function wordBank(title: string, text: string, options: string, questions: string): QuestionGroup {
  const list = letters(options);
  const [from, to] = range(list);
  return {
    ...choose("summary_bank", [`Complete the summary using the list of words, ${from} to ${to}, below.`, `নিচের ${from} থেকে ${to} শব্দতালিকা ব্যবহার করে summary পূরণ করুন।`], questions, { title, options: list }),
    layout: { kind: "text", paragraphs: lines(text) },
  };
}

/* Sections */

const withEvidence = (sources: string[], groups: QuestionGroup[]): QuestionGroup[] =>
  groups.map((group) => ({
    ...group,
    questions: group.questions.map((question) => ({ ...question, evidence: evidenceIn(sources, question.evidence) })),
  }));

export function listening(
  partNo: number,
  title: string,
  audio: string,
  speakers: Record<string, [name: string, voice: string]>,
  script: string,
  groups: QuestionGroup[],
): ListeningSection {
  const items = lines(script).map((one): ScriptItem => {
    const [, who, text] = /^(\w+) (.*)$/.exec(one) ?? [];
    if (who === "N") return narrator(text!);
    if (who === "P") return pause(Number(text));
    const [en, bn] = cut(text ?? "", 2) as Two;
    return line(who!, en, bn);
  });
  return {
    skill: "listening",
    partNo,
    title,
    audio,
    speakers: Object.fromEntries(Object.entries(speakers).map(([key, [name, voice]]) => [key, { name, voice }])),
    script: items,
    groups: withEvidence(items.flatMap((item) => (item.kind === "line" ? [item.en] : [])), groups),
  };
}

export function reading(partNo: number, title: string, passage: string, groups: QuestionGroup[]): ReadingSection {
  const paragraphs = lines(passage).map((one): Paragraph => {
    const [en, bn] = cut(one, 2) as Two;
    // "A: text", or the name of a short text in double brackets: "[[Summer courses]] text".
    const labelled = /^(?:([A-J]): |\[\[(.+?)\]\] )(.*)$/.exec(en);
    return labelled ? { label: labelled[1] ?? labelled[2]!, en: labelled[3]!, bn } : { en, bn };
  });
  return { skill: "reading", partNo, title, passage: paragraphs, groups: withEvidence(paragraphs.map((one) => one.en), groups) };
}

/** One short set of questions of one kind. */
export const drill = (id: string, [en, bn]: Two, section: ListeningSection | ReadingSection): Test => ({
  id,
  kind: "drill",
  title: t(en, bn),
  sections: [section],
});

const shiftGaps = (layout: Layout, by: number): Layout => JSON.parse(JSON.stringify(layout).replace(/\{(\d+)\}/g, (_, no: string) => `{${Number(no) + by}}`)) as Layout;

/** The same section as another part of a paper, with other question numbers. Used for Section 3 of General Training. */
export function moved(section: ReadingSection, partNo: number, by: number): ReadingSection {
  return {
    ...section,
    partNo,
    groups: section.groups.map((group) => ({
      ...group,
      layout: shiftGaps(group.layout, by),
      questions: group.questions.map((question) => ({ ...question, number: question.number + by })),
    })),
  };
}
