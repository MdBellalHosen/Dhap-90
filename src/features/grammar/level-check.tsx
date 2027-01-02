"use client";

import Link from "next/link";
import { useState } from "react";

import { SaveNote } from "@/features/labs/save-note";
import { type Answered, Practice } from "@/features/lessons/practice";
import { type Lang, num, pick, type Text } from "@/lib/i18n";

import { afterLevel, type CheckLevel, FIRST_LEVEL } from "./check";
import { LEVEL_IDS, LEVELS } from "./levels";

/** Starts in the middle and moves up or down a level, until it is clear where the learner stands. */
export function LevelCheck({ lang, levels, titles }: { lang: Lang; levels: CheckLevel[]; titles: Record<string, Text> }) {
  const [at, setAt] = useState(FIRST_LEVEL);
  const [between, setBetween] = useState<{ right: number; total: number; next: number } | null>(null);
  const [passed] = useState(() => new Map<number, boolean>());
  const [weak, setWeak] = useState<string[]>([]);
  const [level, setLevel] = useState<number | null>(null);

  function finish(answers: Answered[]) {
    const questions = levels[at]!.questions;
    const right = answers.filter((one) => one.mark.correct).length;
    setWeak([...weak, ...questions.filter((_, i) => !answers[i]!.mark.correct).map((one) => one.lesson)]);
    const outcome = afterLevel(at, right, questions.length, passed);
    if ("level" in outcome) setLevel(outcome.level);
    else setBetween({ right, total: questions.length, next: outcome.next });
  }

  if (level !== null) {
    const next = LEVELS[Math.min(level + 1, LEVELS.length - 1)]!;
    return (
      <div className="max-w-2xl">
        <p className="text-soft">{pick(lang, { en: "Your grammar now", bn: "আপনার grammar এখন" })}</p>
        <p className="font-wide text-4xl">
          {level < 0 ? pick(lang, { en: "Before A1", bn: "A1-এর আগে" }) : LEVEL_IDS[level]}
        </p>
        <p className="mt-3 max-w-prose">
          {level === LEVELS.length - 1
            ? pick(lang, {
                en: "Every level passed. Now it is about your own repeated mistakes: open the editing lessons.",
                bn: "সব level পার। এখন কাজ নিজের বারবার হওয়া ভুল নিয়ে: editing-এর lesson-গুলো খুলুন।",
              })
            : pick(lang, { en: `Work on ${next.id} next. First the lessons below, where you answered wrongly.`, bn: `এবার ${next.id} নিয়ে কাজ করুন। আগে নিচেরগুলো, যেখানে ভুল হয়েছে।` })}
        </p>
        <SaveNote lang={lang} result={{ kind: "grammar_check", key: "level", score: level + 1, total: LEVELS.length }} />
        {weak.length > 0 && (
          <>
            <h2 className="mt-6 text-2xl">{pick(lang, { en: "Open these first", bn: "আগে এগুলো খুলুন" })}</h2>
            <ul className="mt-2 divide-y divide-line border-y border-line">
              {[...new Set(weak)]
                .sort((a, b) => LEVELS.findIndex((one) => one.lessons.includes(a)) - LEVELS.findIndex((one) => one.lessons.includes(b)))
                .map((id) => (
                  <li key={id} className="py-2.5">
                    <Link href={`/lessons/${id}`} className="link">
                      {titles[id] ? pick(lang, titles[id]) : id}
                    </Link>
                  </li>
                ))}
            </ul>
          </>
        )}
        <Link href="/grammar" className="button button-main mt-6">
          {pick(lang, { en: "All grammar", bn: "সব grammar" })}
        </Link>
      </div>
    );
  }

  if (between) {
    const up = between.next > at;
    return (
      <div className="max-w-2xl" role="status">
        <p className="font-wide text-3xl tabular-nums">
          {num(lang, between.right)} / {num(lang, between.total)}
        </p>
        <p className="mt-2">
          {up
            ? pick(lang, { en: `${LEVEL_IDS[at]} is fine. Now ${LEVEL_IDS[between.next]}.`, bn: `${LEVEL_IDS[at]} ঠিক আছে। এবার ${LEVEL_IDS[between.next]}।` })
            : pick(lang, { en: `${LEVEL_IDS[at]} still has gaps. Now one level lower, ${LEVEL_IDS[between.next]}.`, bn: `${LEVEL_IDS[at]}-এ এখনও ফাঁক আছে। এবার এক ধাপ নিচে, ${LEVEL_IDS[between.next]}।` })}
        </p>
        <button
          type="button"
          autoFocus
          className="button button-main mt-5"
          onClick={() => {
            setAt(between.next);
            setBetween(null);
          }}
        >
          {pick(lang, { en: "Go on", bn: "এগিয়ে যান" })}
        </button>
      </div>
    );
  }

  return (
    <div>
      <p className="mb-3 font-semibold">{pick(lang, { en: `Level ${LEVEL_IDS[at]}`, bn: `Level ${LEVEL_IDS[at]}` })}</p>
      <Practice key={at} lang={lang} exercises={levels[at]!.questions.map((one) => one.exercise)} audio={null} onFinish={finish} />
    </div>
  );
}
