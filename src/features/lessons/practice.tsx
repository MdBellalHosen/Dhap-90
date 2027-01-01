"use client";

import { useEffect, useRef, useState } from "react";

import { Bi } from "@/components/bi";
import { SpeakerIcon, useClip } from "@/components/clip-button";
import { REASONS } from "@/features/tests/labels";
import type { Mark } from "@/features/tests/marking";
import { Tick } from "@/features/tests/result/part-review";
import { type Lang, num, pick } from "@/lib/i18n";

import { markExercise } from "./marking";
import type { Exercise } from "./types";

export type Answered = {
  exercise: Exercise;
  value: string;
  mark: Mark;
  /** The learner says that this answer is right too. */
  also?: boolean;
};

/** Shown where no word is needed. */
const NOTHING = "-";

export function optionText(option: string, lang: Lang): string {
  return option === NOTHING ? pick(lang, { en: "(nothing)", bn: "(কিছুই না)" }) : option;
}

/** One question after the other. The answer is checked at once. */
export function Practice({
  lang,
  exercises,
  audio,
  onFinish,
}: {
  lang: Lang;
  exercises: Exercise[];
  audio: string | null;
  onFinish: (answers: Answered[]) => void;
}) {
  const [answers, setAnswers] = useState<Answered[]>([]);
  const [place, setPlace] = useState(0);
  const exercise = exercises[place]!;
  const answered = answers[place] ?? null;
  const last = place === exercises.length - 1;

  return (
    <div>
      <ol aria-hidden="true" className="flex gap-1">
        {exercises.map((one, i) => {
          const done = answers[i];
          return (
            <li
              key={one.no}
              className={`h-2 grow rounded-full ${done ? (done.mark.correct ? "bg-petrol" : "bg-brick") : i === place ? "bg-soft" : "bg-line"}`}
            />
          );
        })}
      </ol>
      <p className="mt-3 text-soft">
        {pick(lang, {
          en: `Question ${place + 1} of ${exercises.length}`,
          bn: `প্রশ্ন ${num("bn", place + 1)} / ${num("bn", exercises.length)}`,
        })}
      </p>
      <Question
        key={exercise.no}
        lang={lang}
        exercise={exercise}
        audio={audio}
        answered={answered}
        onAnswer={(value) => {
          const next = [...answers];
          next[place] = { exercise, value, mark: markExercise(exercise, value) };
          setAnswers(next);
        }}
        onAlso={(also) => {
          const next = [...answers];
          const { value } = next[place]!;
          next[place] = {
            exercise,
            value,
            also,
            mark: also ? { correct: true, reason: null } : markExercise(exercise, value),
          };
          setAnswers(next);
        }}
        next={
          last
            ? pick(lang, { en: "See your result", bn: "ফল দেখুন" })
            : pick(lang, { en: "Next question", bn: "পরের প্রশ্ন" })
        }
        onNext={() => (last ? onFinish(answers) : setPlace(place + 1))}
      />
    </div>
  );
}

const ASK = {
  choose: { en: "Choose the right answer.", bn: "সঠিক উত্তর বাছুন।" },
  type: { en: "Write the missing word.", bn: "যা নেই সেটা লিখুন।" },
  fix: { en: "There is a mistake. Write the sentence correctly.", bn: "একটা ভুল আছে। Sentence-টা ঠিক করে লিখুন।" },
};

export function Question({
  lang,
  exercise,
  audio,
  answered,
  onAnswer,
  onAlso,
  next,
  onNext,
}: {
  lang: Lang;
  exercise: Exercise;
  audio: string | null;
  answered: Answered | null;
  onAnswer: (value: string) => void;
  /** A typed answer can be right in more ways than the app knows. */
  onAlso: (also: boolean) => void;
  next: string;
  onNext: () => void;
}) {
  const [value, setValue] = useState(exercise.kind === "fix" ? exercise.prompt : "");
  const nextButton = useRef<HTMLButtonElement>(null);
  const field = useRef<HTMLInputElement>(null);
  const { play, state } = useClip(audio, exercise.clip);

  useEffect(() => {
    if (answered) nextButton.current?.focus();
    else field.current?.focus({ preventScroll: true });
  }, [answered]);

  const shown = exercise.prompt.replace(/___/g, "______");

  return (
    <div className="mt-2 max-w-2xl">
      <p className="font-semibold text-petrol">
        <Bi lang={lang} text={ASK[exercise.kind]} second="ml-2 font-normal text-soft" />
      </p>
      {exercise.say && (
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <button type="button" className="button button-plain" onClick={() => play()}>
            <SpeakerIcon />
            {state === "playing" ? pick(lang, { en: "Playing", bn: "চলছে" }) : pick(lang, { en: "Listen", bn: "শুনুন" })}
          </button>
          <button type="button" className="link min-h-10" onClick={() => play(0.75)}>
            {pick(lang, { en: "Slower", bn: "আস্তে" })}
          </button>
          {state === "failed" && (
            <span role="alert" className="font-semibold text-brick">
              {pick(lang, { en: "The recording did not load. Press Listen again.", bn: "Recording load হয়নি। আবার চাপুন।" })}
            </span>
          )}
        </div>
      )}
      <p id="exercise" lang="en" className="mt-3 text-2xl leading-snug font-semibold text-balance">
        {shown}
      </p>

      {exercise.kind === "choose" ? (
        <div role="group" aria-labelledby="exercise" lang="en" className="mt-5 grid gap-2">
          {exercise.options.map((option) => {
            const chosen = answered?.value === option;
            const right = exercise.accepted.includes(option);
            return (
              <button
                key={option}
                type="button"
                disabled={answered !== null}
                onClick={() => onAnswer(option)}
                className={`flex min-h-12 items-center gap-3 rounded-lg border px-4 py-2 text-left disabled:cursor-default ${
                  answered && right
                    ? "border-petrol bg-petrol-wash font-semibold"
                    : answered && chosen
                      ? "border-brick text-brick"
                      : "border-line bg-sheet enabled:hover:border-petrol"
                }`}
              >
                {answered && (right || chosen) && <Tick right={right} />}
                {optionText(option, lang)}
              </button>
            );
          })}
        </div>
      ) : (
        <form
          className="mt-5 flex flex-wrap items-start gap-3"
          onSubmit={(event) => {
            event.preventDefault();
            if (value.trim() && !answered) onAnswer(value);
          }}
        >
          <input
            ref={field}
            type="text"
            aria-labelledby="exercise"
            value={value}
            readOnly={answered !== null}
            onChange={(event) => setValue(event.target.value)}
            maxLength={200}
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            lang="en"
            className={`field grow ${exercise.kind === "fix" ? "basis-80" : "max-w-60"}`}
          />
          {!answered && (
            <button type="submit" disabled={!value.trim()} className="button button-main">
              {pick(lang, { en: "Check", bn: "মিলিয়ে দেখুন" })}
            </button>
          )}
        </form>
      )}

      <div role="status">
        {answered && (
          <div className="mt-5 border-t border-line pt-4">
            <p className={`flex gap-2 text-xl font-bold ${answered.mark.correct ? "text-petrol" : "text-brick"}`}>
              <Tick right={answered.mark.correct} />
              {answered.mark.correct
                ? pick(lang, { en: "Right", bn: "ঠিক" })
                : pick(lang, REASONS[answered.mark.reason ?? "wrong"])}
            </p>
            {!answered.mark.correct && (
              <p className="mt-1">
                {pick(lang, { en: "Right answer:", bn: "সঠিক উত্তর:" })}{" "}
                <strong lang="en">{optionText(exercise.accepted[0]!, lang)}</strong>
              </p>
            )}
            {exercise.say && (
              <p lang="en" className="mt-2 border-l-4 border-petrol pl-3">
                {exercise.say}
              </p>
            )}
            <p className="mt-2">
              <Bi lang={lang} text={exercise.explain} />
            </p>
            {exercise.kind !== "choose" && (!answered.mark.correct || answered.also) && (
              <button type="button" className="link mt-1 min-h-10" onClick={() => onAlso(!answered.also)}>
                {answered.also
                  ? pick(lang, { en: "Undo: mark it wrong again", bn: "ফিরিয়ে নিন: আবার ভুল ধরুন" })
                  : pick(lang, { en: "My answer is also right", bn: "আমার উত্তরও ঠিক" })}
              </button>
            )}
          </div>
        )}
      </div>
      {answered && (
        <button ref={nextButton} type="button" className="button button-main mt-5" onClick={onNext}>
          {next}
        </button>
      )}
    </div>
  );
}
