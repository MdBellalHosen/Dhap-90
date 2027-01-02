import type { Cause } from "@/features/mock/types";
import { addDays, type DateString, formatDate } from "@/lib/dates";
import { num, type Text } from "@/lib/i18n";

import { questionText } from "../gaps";
import { percent, TYPE_NAMES } from "../labels";
import { canonical, isWritten, type Reason, variants } from "../marking";
import type { FullSection } from "../queries";
import type { ExamSkill, QuestionType } from "../types";

/* Turns a marked sitting into what the result page shows. */

export type ReviewItem = {
  id: string;
  number: number;
  type: QuestionType;
  text: string;
  given: string;
  right: string;
  correct: boolean;
  reason: Reason | null;
  /** Null when there was no second try. */
  secondRight: boolean | null;
  cause: Cause | null;
  evidence: string;
  explain: Text;
  /** Only typed answers can be argued about. */
  written: boolean;
  /** True when this very answer was accepted by the learner, not by the test. */
  acceptedByYou: boolean;
};

type Answer = { questionId: string; value: string; correct: boolean; reason: Reason | null; secondRight?: boolean | null; cause?: Cause | null };

export function rightAnswer(section: FullSection, number: number): string {
  for (const group of section.groups) {
    const question = group.questions.find((one) => one.number === number);
    if (!question) continue;
    if (isWritten(group.type)) {
      const forms = question.accepted.map((answer) => variants(answer).at(-1)!);
      return [...new Set(forms)].slice(0, 3).join(" / ");
    }
    return question.accepted.map((key) => withText(key, question.options ?? group.options)).join(" / ");
  }
  return "";
}

function withText(key: string, options: { key: string; text: string }[] | null): string {
  const text = options?.find((option) => option.key === key)?.text;
  return text ? `${key}  ${text}` : key;
}

export function reviewItems(section: FullSection, answers: Answer[]): ReviewItem[] {
  const byQuestion = new Map(answers.map((answer) => [answer.questionId, answer]));
  return section.groups.flatMap((group) =>
    group.questions.flatMap((question) => {
      const answer = byQuestion.get(question.id);
      if (!answer) return [];
      const written = isWritten(group.type);
      const same = canonical(answer.value);
      return [
        {
          id: question.id,
          number: question.number,
          type: group.type,
          text: questionText(group, question.number),
          given: written ? answer.value : withText(answer.value, question.options ?? group.options),
          right: rightAnswer(section, question.number),
          correct: answer.correct,
          reason: answer.reason,
          secondRight: answer.secondRight ?? null,
          cause: answer.cause ?? null,
          evidence: question.evidence,
          explain: question.explain,
          written,
          acceptedByYou: written && question.extraAccepted.some((extra) => canonical(extra) === same),
        },
      ];
    }),
  );
}

export type TypeScore = { type: QuestionType; right: number; total: number };

export function byType(items: Pick<ReviewItem, "type" | "correct">[]): TypeScore[] {
  const scores = new Map<QuestionType, TypeScore>();
  for (const item of items) {
    const score = scores.get(item.type) ?? { type: item.type, right: 0, total: 0 };
    score.total += 1;
    if (item.correct) score.right += 1;
    scores.set(item.type, score);
  }
  return [...scores.values()].sort(
    (a, b) => a.right / a.total - b.right / b.total || b.total - a.total,
  );
}

export type Step = { text: Text; why: Text; href: string; action: Text };

/** At most three things to do in the next week, the most useful first. */
export function nextSteps(
  items: Pick<ReviewItem, "type" | "correct" | "reason">[],
  skill: ExamSkill,
  today: DateString,
): Step[] {
  const steps: Step[] = [];
  const count = (...reasons: Reason[]) => items.filter((item) => item.reason && reasons.includes(item.reason)).length;
  const careless = count("spelling", "plural", "too_long");
  const blank = count("blank");

  if (careless >= 2) {
    steps.push({
      text: { en: `Win back ${careless} marks you nearly had`, bn: `প্রায় পাওয়া ${num("bn", careless)}টা নম্বর ফিরিয়ে আনুন` },
      why: {
        en: "You found the right word, but lost the mark for spelling, a missing s, or too many words.",
        bn: "শব্দটা ঠিক পেয়েছেন, কিন্তু বানান, শেষের s বা বাড়তি শব্দের জন্য নম্বর গেছে।",
      },
      href: "/mistakes",
      action: { en: "Open mistakes", bn: "ভুলগুলো খুলুন" },
    });
  }
  if (blank >= 3) {
    steps.push({
      text: { en: `Never leave a question empty: ${blank} were`, bn: `কোনো প্রশ্ন ফাঁকা রাখবেন না: ${num("bn", blank)}টা ফাঁকা ছিল` },
      why:
        skill === "reading"
          ? {
              en: "A wrong answer costs nothing. Give each passage 20 minutes, then guess and move on.",
              bn: "ভুল উত্তরে নম্বর কাটে না। প্রতিটা passage-এ ২০ মিনিট দিন, তারপর আন্দাজ করে এগিয়ে যান।",
            }
          : {
              en: "A wrong answer costs nothing. If you miss one, write a guess and listen for the next.",
              bn: "ভুল উত্তরে নম্বর কাটে না। একটা না শুনলে আন্দাজে লিখে পরেরটা শুনুন।",
            },
      href: "/tests",
      action: { en: "Practise one part", bn: "এক অংশ practice করুন" },
    });
  }
  for (const score of byType(items)) {
    if (steps.length >= 2 || score.right / score.total >= 0.75) break;
    const name = TYPE_NAMES[score.type];
    steps.push({
      text: { en: `Practise: ${name.en}`, bn: `Practice করুন: ${name.bn}` },
      why: {
        en: `You got ${score.right} of ${score.total} right, ${percent(score.right, score.total)}%.`,
        bn: `${num("bn", score.total)}টার মধ্যে ${num("bn", score.right)}টা ঠিক, ${num("bn", percent(score.right, score.total))}%।`,
      },
      href: `/practice/${score.type}`,
      action: { en: "See how", bn: "কীভাবে দেখুন" },
    });
  }
  const wrong = items.filter((item) => !item.correct && item.reason !== "blank").length;
  if (wrong > 0) {
    const due = addDays(today, 2);
    steps.push({
      text: { en: `Redo ${wrong === 1 ? "1 mistake" : `${wrong} mistakes`} in two days`, bn: `দুই দিন পর ${num("bn", wrong)}টা ভুল আবার করুন` },
      why: {
        en: `They are under Mistakes, and come back on ${formatDate(due, "en")}.`,
        bn: `ভুলের তালিকায় আছে, ${formatDate(due, "bn")} আবার আসবে।`,
      },
      href: "/mistakes",
      action: { en: "Open mistakes", bn: "ভুলগুলো খুলুন" },
    });
  }
  return steps.slice(0, 3);
}
