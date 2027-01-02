"use client";

import { useEffect, useRef, useState } from "react";

import { ClipButton } from "@/components/clip-button";
import { Tick } from "@/features/tests/result/part-review";
import { type Lang, pick } from "@/lib/i18n";

import { hint, isRight, type QuizWord, type WordQuestion } from "./quiz";
import { posName } from "./types";

/** The word with its sound, its kind and how it is said. */
export function WordHead({ lang, word, as: Tag = "p", big = false }: { lang: Lang; word: QuizWord; as?: "p" | "h2"; big?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <ClipButton
        audio={word.audio}
        clip={word.clip}
        label={pick(lang, { en: `Hear "${word.en}"`, bn: `"${word.en}" শুনুন` })}
      />
      <div className="min-w-0">
        <Tag lang="en" className={`${big ? "text-4xl" : "text-2xl"} leading-tight font-bold break-words`}>
          {word.en}
        </Tag>
        <p lang="en" className="text-soft">
          {[word.ipa && `/${word.ipa}/`, posName(word)].filter(Boolean).join(" ")}
        </p>
      </div>
    </div>
  );
}

/** One question about a word. Calls back once, with right or wrong. */
export function WordQuiz({
  lang,
  question,
  onAnswer,
  onNext,
  next,
}: {
  lang: Lang;
  question: WordQuestion;
  onAnswer: (right: boolean) => void;
  onNext: () => void;
  next: string;
}) {
  const [value, setValue] = useState("");
  const [given, setGiven] = useState<string | null>(null);
  const field = useRef<HTMLInputElement>(null);
  const nextButton = useRef<HTMLButtonElement>(null);
  const { word } = question;
  const right = given !== null && isRight(question, given);

  useEffect(() => {
    if (given === null) field.current?.focus({ preventScroll: true });
    else nextButton.current?.focus();
  }, [given]);

  function answer(text: string) {
    if (given !== null || !text.trim()) return;
    setGiven(text);
    onAnswer(isRight(question, text));
  }

  return (
    <div>
      {question.kind === "meaning" ? (
        <>
          <p className="font-semibold text-brand">{pick(lang, { en: "What does it mean?", bn: "অর্থ কী?" })}</p>
          <div className="mt-3">
            <WordHead lang={lang} word={word} />
          </div>
          <div role="group" aria-label={word.en} className="mt-5 grid gap-2">
            {question.options.map((option) => (
              <button
                key={option}
                type="button"
                lang="bn"
                disabled={given !== null}
                onClick={() => answer(option)}
                className={`flex min-h-12 items-center gap-3 rounded-lg border px-4 py-2 text-left disabled:cursor-default ${
                  given !== null && option === word.bn
                    ? "border-correct bg-correct-wash font-semibold"
                    : given === option
                      ? "border-wrong text-wrong"
                      : "border-line bg-sheet enabled:hover:border-brand"
                }`}
              >
                {given !== null && (option === word.bn || option === given) && <Tick right={option === word.bn} />}
                {option}
              </button>
            ))}
          </div>
        </>
      ) : (
        <form
          onSubmit={(event) => {
            event.preventDefault();
            answer(value);
          }}
        >
          <p className="font-semibold text-brand">
            {question.kind === "sound"
              ? pick(lang, { en: "Listen, then write the word.", bn: "শুনুন, তারপর শব্দটা লিখুন।" })
              : pick(lang, { en: "Write the English word.", bn: "ইংরেজি শব্দটা লিখুন।" })}
          </p>
          {question.kind === "sound" && (
            <div className="mt-3">
              <ClipButton audio={word.audio} clip={word.clip} label={pick(lang, { en: "Hear the word", bn: "শব্দটা শুনুন" })} />
            </div>
          )}
          <p lang="bn" className="mt-3 text-2xl font-semibold">
            {word.bn}
          </p>
          {question.kind === "gap" && (
            <p lang="en" className="mt-2 text-xl">
              {question.before}
              <span className="tracking-widest whitespace-nowrap">{hint(question.accepted[0]!)}</span>
              {question.after}
            </p>
          )}
          <div className="mt-5 flex flex-wrap gap-3">
            <input
              ref={field}
              type="text"
              value={value}
              readOnly={given !== null}
              onChange={(event) => setValue(event.target.value)}
              aria-label={pick(lang, { en: "The English word", bn: "ইংরেজি শব্দ" })}
              maxLength={60}
              autoComplete="off"
              autoCapitalize="off"
              autoCorrect="off"
              spellCheck={false}
              lang="en"
              className="field max-w-72 grow"
            />
            {given === null && (
              <button type="submit" disabled={!value.trim()} className="button button-main">
                {pick(lang, { en: "Check", bn: "মিলিয়ে দেখুন" })}
              </button>
            )}
          </div>
          {given === null && (
            <button type="button" className="link mt-3 min-h-10" onClick={() => answer("?")}>
              {pick(lang, { en: "I do not know", bn: "জানি না" })}
            </button>
          )}
        </form>
      )}

      <div role="status">
        {given !== null && (
          <div className="mt-5 border-t border-line pt-4">
            <p className={`flex gap-2 text-xl font-bold ${right ? "text-correct" : "text-wrong"}`}>
              <Tick right={right} />
              {right
                ? pick(lang, { en: "Right", bn: "ঠিক" })
                : pick(lang, { en: `It is "${question.kind === "meaning" ? word.bn : question.accepted[0]}"`, bn: `হবে "${question.kind === "meaning" ? word.bn : question.accepted[0]}"` })}
            </p>
            {word.example && (
              <p className="mt-2">
                <span lang="en" className="font-semibold">
                  {word.example}
                </span>
                <span lang="bn" className="block text-soft">
                  {word.exampleBn}
                </span>
              </p>
            )}
          </div>
        )}
      </div>
      {given !== null && (
        <button ref={nextButton} type="button" className="button button-main mt-5" onClick={onNext}>
          {next}
        </button>
      )}
    </div>
  );
}
