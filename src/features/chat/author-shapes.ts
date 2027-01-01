import { z } from "zod";

import type { Exercise, Lesson, LessonBody } from "@/features/lessons/types";
import type { QuestionGroup, Test } from "@/features/tests/types";
import type { Text } from "@/lib/i18n";

/* The form in which the AI writes lessons and tests, and how they become the app's own. */

const line = z.string().trim().min(1).max(500);

const exerciseShape = z.object({
  kind: z.enum(["choose", "type", "fix"]),
  question: line,
  choices: z.array(z.string().trim().min(1).max(160)).max(5),
  answers: z.array(z.string().trim().min(1).max(200)).min(1).max(5),
  why_en: line,
  why_bn: line,
});

export const lessonShape = z.object({
  title_en: z.string().trim().min(1).max(80),
  title_bn: z.string().trim().min(1).max(80),
  why_en: line,
  why_bn: line,
  points: z
    .array(
      z.object({
        text_en: line,
        text_bn: line,
        examples: z.array(z.object({ en: line, bn: line })).max(4),
      }),
    )
    .max(6),
  exercises: z.array(exerciseShape).min(3).max(15),
});
export type AuthoredLesson = z.infer<typeof lessonShape>;

export function toLesson(id: string, made: AuthoredLesson): Lesson {
  const exercises = made.exercises.map(
    (one, i): Exercise => ({
      no: i + 1,
      kind: one.kind,
      prompt: one.question,
      options: one.kind === "choose" ? one.choices : [],
      accepted: one.kind === "choose" ? one.answers.slice(0, 1) : one.answers,
      explain: { en: one.why_en, bn: one.why_bn },
    }),
  );
  const body: LessonBody = {
    why: { en: made.why_en, bn: made.why_bn },
    points: made.points.map((point) => ({
      text: { en: point.text_en, bn: point.text_bn },
      ...(point.examples.length > 0 ? { examples: point.examples.map((one): [string, string] => [one.en, one.bn]) } : {}),
    })),
    slips: [],
    worked: null,
    passage: null,
    exercises,
    task: null,
    use: null,
    audio: null,
  };
  return {
    ...body,
    id,
    kind: "own",
    dayNo: null,
    slot: null,
    title: { en: made.title_en, bn: made.title_bn },
    minutes: Math.max(5, made.points.length * 2 + made.exercises.length),
  };
}

const proof = { evidence: z.string().trim().min(5).max(400), why_en: line, why_bn: line };

export const testShape = z.object({
  title: z.string().trim().min(1).max(80),
  paragraphs: z.array(z.object({ en: z.string().trim().min(60).max(1500), bn: z.string().trim().min(30).max(2500) })).min(3).max(7),
  headings: z.array(z.object({ paragraph: z.number().int().min(1).max(7), heading: z.string().trim().min(3).max(100), ...proof })).max(7),
  extra_headings: z.array(z.string().trim().min(3).max(100)).max(3),
  statements: z.array(z.object({ text: line, answer: z.enum(["TRUE", "FALSE", "NOT GIVEN"]), ...proof })).max(7),
  gaps: z.array(z.object({ sentence: line, answer: z.string().trim().regex(/^\S+$/).max(40), ...proof })).max(7),
  choices: z
    .array(z.object({ question: line, options: z.array(z.string().trim().min(1).max(160)).length(4), answer: z.number().int().min(1).max(4), ...proof }))
    .max(5),
});
export type AuthoredTest = z.infer<typeof testShape>;

const ROMAN = ["i", "ii", "iii", "iv", "v", "vi", "vii", "viii", "ix", "x"];
const t = (en: string, bn: string): Text => ({ en, bn });

export function toTest(id: string, made: AuthoredTest): Test {
  let no = 0;
  const groups: QuestionGroup[] = [];
  const explain = (one: { why_en: string; why_bn: string }) => t(one.why_en, one.why_bn);
  if (made.headings.length > 0) {
    // In the order of the alphabet, so the place of a heading says nothing.
    const all = [...made.headings.map((one) => one.heading), ...made.extra_headings].sort((a, b) => a.localeCompare(b));
    groups.push({
      type: "headings",
      instruction: t("Choose the correct heading for each paragraph.", "প্রতিটা paragraph-এর জন্য সঠিক heading বাছুন।"),
      layout: { kind: "list" },
      options: all.map((text, i) => ({ key: ROMAN[i]!, text })),
      questions: [...made.headings]
        .sort((a, b) => a.paragraph - b.paragraph)
        .map((one) => ({
          number: ++no,
          prompt: `Paragraph ${String.fromCharCode(64 + one.paragraph)}`,
          accepted: [ROMAN[all.indexOf(one.heading)]!],
          evidence: one.evidence,
          explain: explain(one),
        })),
    });
  }
  if (made.statements.length > 0) {
    groups.push({
      type: "tfng",
      instruction: t("Choose TRUE, FALSE or NOT GIVEN.", "মিললে TRUE, উল্টো হলে FALSE, তথ্য না থাকলে NOT GIVEN।"),
      layout: { kind: "list" },
      questions: made.statements.map((one) => ({
        number: ++no,
        prompt: one.text,
        accepted: [one.answer],
        evidence: one.evidence,
        explain: explain(one),
      })),
    });
  }
  if (made.choices.length > 0) {
    groups.push({
      type: "mcq",
      instruction: t("Choose the correct letter, A, B, C or D.", "সঠিক অক্ষর বাছুন, A, B, C বা D।"),
      layout: { kind: "list" },
      questions: made.choices.map((one) => ({
        number: ++no,
        prompt: one.question,
        options: one.options.map((text, i) => ({ key: "ABCD"[i]!, text })),
        accepted: ["ABCD"[one.answer - 1]!],
        evidence: one.evidence,
        explain: explain(one),
      })),
    });
  }
  if (made.gaps.length > 0) {
    const first = no + 1;
    groups.push({
      type: "sentence",
      instruction: t(
        "Complete the sentences below. Choose ONE WORD ONLY from the passage for each answer.",
        "নিচের sentence-গুলো পূরণ করুন। Passage থেকে প্রতিটা উত্তরে শুধু একটা শব্দ নিন।",
      ),
      limit: { words: 1 },
      layout: { kind: "notes", sections: [{ lines: made.gaps.map((one, i) => one.sentence.replace(/_{2,}/, `{${first + i}}`)) }] },
      questions: made.gaps.map((one) => ({ number: ++no, accepted: [one.answer], evidence: one.evidence, explain: explain(one) })),
    });
  }
  return {
    id,
    kind: "drill",
    title: t(made.title, made.title),
    sections: [
      {
        skill: "reading",
        partNo: 1,
        title: made.title,
        passage: made.paragraphs.map((one, i) => ({ label: String.fromCharCode(65 + i), en: one.en, bn: one.bn })),
        groups,
      },
    ],
  };
}
