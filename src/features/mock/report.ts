import { CRITERION_NAMES } from "@/features/scoring/labels";
import type { Criterion, CriterionKey } from "@/features/scoring/types";
import type { Reason } from "@/features/tests/marking";
import type { ExamSkill, QuestionType } from "@/features/tests/types";
import { num, type Text } from "@/lib/i18n";

import { placeOfType } from "./places";
import { type Cause, CAUSE_NAMES, CAUSES } from "./types";

/* One page out of four papers. Everything here is counted: the AI only explains it. */

export type MarkedAnswer = {
  skill: "listening" | "reading";
  partNo: number;
  type: QuestionType;
  correct: boolean;
  reason: Reason | null;
  secondRight: boolean | null;
  cause: Cause | null;
};

/** Where lost marks went. `knew`: right on the second try, so the knowledge is there. */
export type Losses = { total: number; careless: number; blank: number; knew: number; rest: number };

const CARELESS: Reason[] = ["spelling", "plural", "too_long"];

export function lossesOf(answers: MarkedAnswer[]): Losses {
  const lost = answers.filter((answer) => !answer.correct);
  const careless = lost.filter((answer) => answer.reason && CARELESS.includes(answer.reason)).length;
  const others = lost.filter((answer) => !(answer.reason && CARELESS.includes(answer.reason)));
  const knew = others.filter((answer) => answer.secondRight === true).length;
  const blank = others.filter((answer) => answer.secondRight !== true && answer.reason === "blank").length;
  return { total: lost.length, careless, blank, knew, rest: others.length - knew - blank };
}

export function causesOf(answers: MarkedAnswer[]): { cause: Cause; times: number }[] {
  return CAUSES.map((cause) => ({ cause, times: answers.filter((answer) => !answer.correct && answer.cause === cause).length }))
    .filter((one) => one.times > 0)
    .sort((a, b) => b.times - a.times);
}

export type Judged = { skill: "writing" | "speaking"; part: number; criteria: Pick<Criterion, "key" | "band">[] };

export type Gain = {
  skill: ExamSkill;
  place: string;
  title: Text;
  why: Text;
  /** About how much of a band in that skill is lost here. Only used to put the list in order. */
  size: number;
};

/** In the middle of the table, two or three marks of 40 are worth half a band. */
const BAND_PER_MARK = 0.2;

const PLACE_OF: Record<"writing" | "speaking", Partial<Record<CriterionKey, string>>> = {
  writing: { task: "essay", coherence: "essay", lexical: "collocations", grammar: "slips" },
  speaking: { fluency: "laps", lexical: "describe", grammar: "talk", pronunciation: "sounds" },
};

const PLACE_OF_CAUSE: Record<"listening" | "reading", Record<Cause, string>> = {
  listening: { word: "words", trap: "traps", question: "ear", place: "ear", time: "small_words" },
  reading: { word: "words", trap: "same_meaning", question: "prove", place: "find", time: "five_reads" },
};

const ofAll = (right: number, total: number): Text => ({
  en: `${right} of ${total} right.`,
  bn: `${num("bn", total)}টার মধ্যে ${num("bn", right)}টা ঠিক।`,
});

/** What would bring the most, biggest first, and not more than two from one skill. */
export function gainsOf(answers: MarkedAnswer[], judged: Judged[], target: number): Gain[] {
  const gains: Gain[] = [];

  for (const skill of ["listening", "reading"] as const) {
    const mine = answers.filter((answer) => answer.skill === skill);
    const byPlace = new Map<string, { name: Text; lost: number; total: number }>();
    for (const answer of mine) {
      const place = placeOfType(answer.type);
      if (!place) continue;
      const known = byPlace.get(place.key) ?? { name: place.name, lost: 0, total: 0 };
      known.total += 1;
      if (!answer.correct) known.lost += 1;
      byPlace.set(place.key, known);
    }
    for (const [place, { name, lost, total }] of byPlace) {
      if (lost < 2) continue;
      gains.push({ skill, place, title: name, why: ofAll(total - lost, total), size: lost * BAND_PER_MARK });
    }

    const { careless, blank } = lossesOf(mine);
    if (careless >= 2) {
      gains.push({
        skill,
        place: "mistakes",
        title: { en: "Spelling, the last s, and too many words", bn: "বানান, শেষের s, আর বাড়তি শব্দ" },
        why: { en: `${careless} marks were lost although the word was right.`, bn: `শব্দ ঠিক ছিল, তবু ${num("bn", careless)}টা নম্বর গেছে।` },
        size: careless * BAND_PER_MARK,
      });
    }
    if (blank >= 2) {
      gains.push({
        skill,
        place: skill === "reading" ? "five_reads" : "small_words",
        title: { en: "Empty answers", bn: "ফাঁকা উত্তর" },
        why: { en: `${blank} questions had no answer. A guess costs nothing.`, bn: `${num("bn", blank)}টা প্রশ্ন ফাঁকা ছিল। আন্দাজে লিখলে নম্বর কাটে না।` },
        size: blank * BAND_PER_MARK,
      });
    }
    const [most] = causesOf(mine);
    if (most && most.times >= 3) {
      gains.push({
        skill,
        place: PLACE_OF_CAUSE[skill][most.cause],
        title: CAUSE_NAMES[most.cause],
        why: { en: `You gave this reason ${most.times} times.`, bn: `এই কারণটা আপনি ${num("bn", most.times)}বার দিয়েছেন।` },
        size: most.times * BAND_PER_MARK,
      });
    }
  }

  for (const skill of ["writing", "speaking"] as const) {
    const found = new Map<CriterionKey, number[]>();
    for (const { key, band } of judged.filter((one) => one.skill === skill).flatMap((one) => one.criteria)) {
      if (band !== null) found.set(key, [...(found.get(key) ?? []), band]);
    }
    for (const [key, bands] of found) {
      const band = bands.reduce((sum, one) => sum + one, 0) / bands.length;
      const place = PLACE_OF[skill][key];
      if (!place || band >= target) continue;
      const shown = Math.round(band * 2) / 2;
      gains.push({
        skill,
        place,
        title: { en: CRITERION_NAMES[key].name, bn: CRITERION_NAMES[key].name },
        why: {
          en: `About band ${shown}, and your target is ${target}.`,
          bn: `প্রায় band ${num("bn", shown)}, লক্ষ্য ${num("bn", target)}।`,
        },
        size: (target - band) / 4,
      });
    }
  }

  const taken = new Map<ExamSkill, number>();
  const places = new Set<string>();
  return gains
    .sort((a, b) => b.size - a.size)
    .filter((gain) => {
      const times = taken.get(gain.skill) ?? 0;
      if (times >= 2 || places.has(gain.place)) return false;
      taken.set(gain.skill, times + 1);
      places.add(gain.place);
      return true;
    });
}
