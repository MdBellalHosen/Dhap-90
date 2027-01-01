"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { WordLookup } from "@/features/words/lookup";
import { Tick } from "@/features/tests/result/part-review";
import { clock } from "@/features/tests/timing";
import { type Lang, num, pick } from "@/lib/i18n";

import { SaveNote } from "./save-note";

export type Reading = {
  id: string;
  title: string;
  paragraphs: string[];
  words: number;
  /** Mixed on the server. */
  questions: { question: string; options: string[]; right: string }[];
};

type Phase = "ready" | "reading" | "questions" | "result";

/** Read against the clock, then show that it was understood. */
export function SpeedReading({ lang, text }: { lang: Lang; text: Reading }) {
  const [phase, setPhase] = useState<Phase>("ready");
  const [seconds, setSeconds] = useState(0);
  const [answers, setAnswers] = useState<(string | null)[]>(text.questions.map(() => null));
  const started = useRef(0);
  const top = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (phase !== "reading") return;
    const timer = window.setInterval(() => setSeconds((Date.now() - started.current) / 1000), 500);
    return () => window.clearInterval(timer);
  }, [phase]);
  useEffect(() => {
    if (phase !== "ready") top.current?.scrollIntoView({ block: "start" });
  }, [phase]);

  const speed = Math.round(text.words / (Math.max(seconds, 1) / 60));
  const right = text.questions.filter((question, i) => answers[i] === question.right).length;

  return (
    <div ref={top} className="max-w-2xl scroll-mt-4">
      {phase === "ready" && (
        <div>
          <p>
            {pick(lang, {
              en: `${text.words} words. Read once from start to end, without going back. Then answer ${text.questions.length} questions without the text.`,
              bn: `${num("bn", text.words)}টা শব্দ। শুরু থেকে শেষ একবারে পড়ুন, পেছনে না ফিরে। তারপর লেখা না দেখে ${num("bn", text.questions.length)}টা প্রশ্ন।`,
            })}
          </p>
          <button
            type="button"
            className="button button-main mt-4"
            onClick={() => {
              started.current = Date.now();
              setSeconds(0);
              setPhase("reading");
            }}
          >
            {pick(lang, { en: "Start reading", bn: "পড়া শুরু" })}
          </button>
        </div>
      )}

      {phase === "reading" && (
        <div>
          <p className="text-soft tabular-nums">{clock(seconds)}</p>
          <div lang="en" className="reading mt-2 grid gap-4">
            {text.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <button
            type="button"
            className="button button-main mt-6"
            onClick={() => {
              setSeconds((Date.now() - started.current) / 1000);
              setPhase("questions");
            }}
          >
            {pick(lang, { en: "I have finished", bn: "পড়া শেষ" })}
          </button>
        </div>
      )}

      {phase === "questions" && (
        <form
          className="grid gap-6"
          onSubmit={(event) => {
            event.preventDefault();
            setPhase("result");
          }}
        >
          {text.questions.map((question, i) => (
            <fieldset key={question.question} lang="en">
              <legend className="mb-2 text-xl font-semibold">{question.question}</legend>
              <div className="grid gap-1">
                {question.options.map((option) => (
                  <label key={option} className="choice">
                    <input
                      type="radio"
                      name={`q${i}`}
                      required
                      checked={answers[i] === option}
                      onChange={() => setAnswers(answers.map((old, j) => (i === j ? option : old)))}
                    />
                    {option}
                  </label>
                ))}
              </div>
            </fieldset>
          ))}
          <div>
            <button type="submit" className="button button-main">
              {pick(lang, { en: "See your result", bn: "ফল দেখুন" })}
            </button>
          </div>
        </form>
      )}

      {phase === "result" && (
        <div>
          <p className="text-3xl font-bold tabular-nums">
            {pick(lang, { en: `${speed} words a minute`, bn: `মিনিটে ${num("bn", speed)}টা শব্দ` })}
          </p>
          <p className="mt-1 text-xl">
            {pick(lang, {
              en: `${right} of ${text.questions.length} questions right.`,
              bn: `${num("bn", text.questions.length)}টা প্রশ্নের ${num("bn", right)}টা ঠিক।`,
            })}{" "}
            {speed > 450
              ? pick(lang, {
                  en: "Nobody reads every word that fast: this was skimming.",
                  bn: "এত দ্রুত প্রতিটা শব্দ পড়া যায় না: এটা ছিল চোখ বোলানো।",
                })
              : right === text.questions.length
                ? pick(lang, { en: "You understood it. Try to be a little faster next time.", bn: "বুঝেছেন। পরেরবার আরেকটু দ্রুত পড়ার চেষ্টা করুন।" })
                : right >= text.questions.length - 1
                  ? pick(lang, { en: "A good speed for you.", bn: "এই গতি আপনার জন্য ভালো।" })
                  : pick(lang, {
                      en: "Too fast to understand it. Read the next text more slowly.",
                      bn: "বোঝার জন্য বেশি দ্রুত হয়ে গেছে। পরের লেখাটা একটু আস্তে পড়ুন।",
                    })}
          </p>
          <p className="mt-3 text-soft">
            {pick(lang, {
              en: "In the exam you have about 2,500 words and 40 questions in 60 minutes. At 200 words a minute you read everything once in 13 minutes.",
              bn: "পরীক্ষায় ৬০ মিনিটে প্রায় ২,৫০০ শব্দ আর ৪০টা প্রশ্ন। মিনিটে ২০০ শব্দ পড়লে সব একবার পড়তে ১৩ মিনিট লাগে।",
            })}
          </p>
          <SaveNote
            lang={lang}
            result={{ kind: "speed", key: text.id, score: right, total: text.questions.length, speed: Math.min(speed, 5000) }}
          />
          <ul className="mt-5 divide-y divide-line border-y border-line" lang="en">
            {text.questions.map((question, i) => (
              <li key={question.question} className="flex gap-2 py-3">
                <Tick right={answers[i] === question.right} />
                <span>
                  <span className="block">{question.question}</span>
                  <strong>{question.right}</strong>
                  {answers[i] !== question.right && <span className="block text-brick">{answers[i]}</span>}
                </span>
              </li>
            ))}
          </ul>
          <h2 className="mt-8 text-2xl font-bold">{pick(lang, { en: "The text again", bn: "লেখাটা আবার" })}</h2>
          <WordLookup lang={lang} source={text.title}>
            <div lang="en" className="reading mt-2 grid gap-4">
              {text.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </WordLookup>
          <Link href="/speed-reading" className="button button-main mt-6">
            {pick(lang, { en: "Choose another text", bn: "আরেকটা লেখা বাছুন" })}
          </Link>
        </div>
      )}
    </div>
  );
}
