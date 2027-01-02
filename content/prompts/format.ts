import type { Chart, Model, Prompt, SpokenQuestion, WritingForm } from "@/features/prompts/types";

/* Short forms for writing prompts down. Everything here is original: see the README before adding more. */

const t = (en: string, bn: string) => ({ en, bn });

/** [band, text, what makes it that band] */
export type Sample = [band: number, text: string, en: string, bn: string];

const models = (list: Sample[]): Model[] =>
  list.map(([band, text, en, bn]) => ({ band, text: text.trim(), note: t(en, bn) })).sort((a, b) => a.band - b.band);

export function task1(
  id: string,
  form: WritingForm,
  topic: string,
  title: [string, string],
  question: [string, string],
  figures: Chart[],
  overview: [string, string],
  samples: Sample[] = [],
): Prompt {
  return {
    id: `w1-${id}`,
    skill: "writing",
    part: 1,
    form,
    topic,
    title: t(...title),
    body: { kind: "writing", question: t(...question), figures, overview: t(...overview), models: models(samples) },
    audio: null,
  };
}

/** General Training Task 1: who to write to and why, the three points, and the first line. */
export function letter(
  id: string,
  form: WritingForm,
  topic: string,
  title: [string, string],
  question: [string, string],
  points: [string, string, string],
  opening: string,
  samples: Sample[] = [],
): Prompt {
  return {
    id: `gt1-${id}`,
    skill: "writing",
    part: 1,
    form,
    topic,
    title: t(...title),
    body: {
      kind: "writing",
      question: t(...question),
      figures: [],
      letter: { points, opening },
      overview: null,
      models: models(samples),
    },
    audio: null,
  };
}

export function task2(
  id: string,
  form: WritingForm,
  topic: string,
  title: [string, string],
  question: [string, string],
  samples: Sample[] = [],
): Prompt {
  return {
    id: `w2-${id}`,
    skill: "writing",
    part: 2,
    form,
    topic,
    title: t(...title),
    body: { kind: "writing", question: t(...question), figures: [], overview: null, models: models(samples) },
    audio: null,
  };
}

/** One question on each line: English | Bangla */
function questions(lines: string): SpokenQuestion[] {
  return lines
    .trim()
    .split("\n")
    .map((line) => {
      const [en, bn] = line.split(" | ").map((part) => part.trim());
      if (!en || !bn) throw new Error(`A question needs English and Bangla: ${line}`);
      return { en, bn };
    });
}

/** Part 1. The first question says what it is about, as the examiner does. */
export function topic(id: string, key: string, title: [string, string], lines: string): Prompt {
  const name = `s1-${id}`;
  return {
    id: name,
    skill: "speaking",
    part: 1,
    form: null,
    topic: key,
    title: t(...title),
    body: { kind: "topic", questions: questions(lines) },
    audio: `speaking/${name}`,
  };
}

/** A card for Part 2, and the questions of Part 3 that follow it. */
export function card(
  id: string,
  key: string,
  title: [string, string],
  task: [string, string],
  points: [string, string, string, string],
  lines: string,
  samples: Sample[] = [],
): Prompt {
  const name = `s2-${id}`;
  return {
    id: name,
    skill: "speaking",
    part: 2,
    form: null,
    topic: key,
    title: t(...title),
    body: { kind: "card", task: t(...task), points, questions: questions(lines), models: models(samples) },
    audio: `speaking/${name}`,
  };
}
