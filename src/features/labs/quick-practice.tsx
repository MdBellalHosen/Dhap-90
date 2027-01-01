"use client";

import Link from "next/link";
import { useState } from "react";

import { type Answered, optionText, Practice } from "@/features/lessons/practice";
import type { Exercise } from "@/features/lessons/types";
import { type Lang, num, pick, type Text } from "@/lib/i18n";

import { SaveNote } from "./save-note";

/** A few questions behind a list, with a small result. */
export function QuickPractice({
  lang,
  kind,
  practiceKey,
  exercises,
  audio = null,
  start,
  back,
  children,
}: {
  lang: Lang;
  kind: "collocations" | "slips" | "paraphrase" | "sounds" | "tone" | "challenge";
  practiceKey: string;
  exercises: Exercise[];
  /** The recording that the questions play from. */
  audio?: string | null;
  start: Text;
  back: { href: string; text: Text };
  children: React.ReactNode;
}) {
  const [answers, setAnswers] = useState<Answered[] | null>(null);
  const [round, setRound] = useState(0);

  if (round === 0) {
    return (
      <>
        <button type="button" className="button button-main my-6" onClick={() => setRound(1)}>
          {pick(lang, start)}
        </button>
        {children}
      </>
    );
  }
  if (!answers) {
    return (
      <div className="mt-6">
        <Practice key={round} lang={lang} exercises={exercises} audio={audio} onFinish={setAnswers} />
      </div>
    );
  }

  const wrong = answers.filter((one) => !one.mark.correct);
  return (
    <div className="mt-6 max-w-2xl">
      <p className="text-3xl font-bold tabular-nums">
        {num(lang, answers.length - wrong.length)} / {num(lang, answers.length)}
      </p>
      <SaveNote
        key={round}
        lang={lang}
        result={{ kind, key: practiceKey, score: answers.length - wrong.length, total: answers.length }}
      />
      {wrong.length > 0 && (
        <ul className="mt-4 divide-y divide-line border-y border-line">
          {wrong.map(({ exercise, value }) => (
            <li key={exercise.no} className="py-3" lang="en">
              <p>{exercise.prompt.replace(/___/g, "______")}</p>
              <p className="text-brick">{optionText(value, lang)}</p>
              <p className="font-semibold text-petrol">{optionText(exercise.accepted[0]!, lang)}</p>
            </li>
          ))}
        </ul>
      )}
      <div className="mt-6 flex flex-wrap gap-3">
        <Link href={back.href} className="button button-main">
          {pick(lang, back.text)}
        </Link>
        <button
          type="button"
          className="button button-plain"
          onClick={() => {
            setAnswers(null);
            setRound(round + 1);
          }}
        >
          {pick(lang, { en: "Do it again", bn: "আবার করুন" })}
        </button>
      </div>
    </div>
  );
}
