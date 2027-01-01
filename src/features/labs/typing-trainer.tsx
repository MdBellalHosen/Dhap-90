"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { type Lang, num, pick } from "@/lib/i18n";

import { SaveNote } from "./save-note";
import type { TypingText } from "./types";
import { compareTyped, plainSigns, wordsPerMinute } from "./typing";

/** Copy a text as fast as you can without mistakes. The clock starts with the first letter. */
export function TypingTrainer({ lang, text }: { lang: Lang; text: TypingText }) {
  const [typed, setTyped] = useState("");
  const [seconds, setSeconds] = useState(0);
  const [round, setRound] = useState(0);
  const started = useRef(0);
  const box = useRef<HTMLTextAreaElement>(null);
  const { right, wrong, done } = compareTyped(text.text, typed);
  const running = typed.length > 0 && !done;

  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => setSeconds((Date.now() - started.current) / 1000), 500);
    return () => window.clearInterval(timer);
  }, [running]);

  function change(value: string) {
    if (done) return;
    if (typed === "") started.current = Date.now();
    const next = plainSigns(value).slice(0, text.text.length);
    setTyped(next);
    setSeconds((Date.now() - started.current) / 1000);
  }

  const speed = wordsPerMinute(right, seconds);
  const exact = typed.length === 0 ? 100 : Math.round((right / typed.length) * 100);
  const facts = [
    { name: { en: "Words a minute", bn: "মিনিটে শব্দ" }, value: typed.length < 10 ? "–" : num(lang, speed) },
    { name: { en: "Right letters", bn: "ঠিক অক্ষর" }, value: `${num(lang, exact)}%` },
    { name: { en: "Wrong now", bn: "এখন ভুল" }, value: num(lang, wrong) },
  ];

  return (
    <div className="mt-6 max-w-3xl">
      <p id="typing-text" lang="en" className="rounded-xl border border-line bg-sheet p-5 text-lg leading-loose">
        {[...text.text].map((letter, i) => {
          const was = typed[i];
          const look =
            was === undefined
              ? i === typed.length
                ? "border-b-2 border-petrol"
                : ""
              : was === letter
                ? "text-soft"
                : "bg-brick/15 text-brick underline decoration-2";
          return (
            <span key={i} className={look}>
              {letter}
            </span>
          );
        })}
      </p>

      <dl className="mt-4 flex flex-wrap gap-x-10 gap-y-2">
        {facts.map((fact) => (
          <div key={fact.name.en}>
            <dt className="text-soft">{pick(lang, fact.name)}</dt>
            <dd className="text-2xl font-bold tabular-nums">{fact.value}</dd>
          </div>
        ))}
      </dl>

      {done ? (
        <div className="mt-4">
          <SaveNote key={round} lang={lang} result={{ kind: "typing", key: text.id, score: exact, total: 100, speed: Math.max(1, speed) }} />
          <p className="mt-3 max-w-prose">
            {exact < 95
              ? pick(lang, {
                  en: "Slow down a little. Every mistake costs more time than a slow letter, and a wrong letter is a wrong word in the exam.",
                  bn: "একটু ধীরে। ধীর অক্ষরের চেয়ে ভুলে সময় বেশি যায়, আর পরীক্ষায় ভুল অক্ষর মানে ভুল শব্দ।",
                })
              : speed < 20
                ? pick(lang, {
                    en: "Few mistakes, good. Five minutes a day will bring the speed.",
                    bn: "ভুল কম, ভালো। দিনে পাঁচ মিনিট করলে গতি আসবে।",
                  })
                : pick(lang, {
                    en: "That is fast enough for the exam: 400 words need about 20 minutes at this speed, and the rest is time to think.",
                    bn: "পরীক্ষার জন্য এই গতি যথেষ্ট: এভাবে ৪০০ শব্দে প্রায় ২০ মিনিট লাগে, বাকিটা ভাবার সময়।",
                  })}
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <button
              type="button"
              className="button button-main"
              onClick={() => {
                setTyped("");
                setSeconds(0);
                setRound(round + 1);
                // The box comes back with the next render.
                window.setTimeout(() => box.current?.focus(), 0);
              }}
            >
              {pick(lang, { en: "Type it again", bn: "আবার type করুন" })}
            </button>
            <Link href="/typing" className="button button-plain">
              {pick(lang, { en: "Another text", bn: "আরেকটা লেখা" })}
            </Link>
          </div>
        </div>
      ) : (
        <label className="mt-4 grid gap-1.5">
          <span className="font-semibold">
            {pick(lang, { en: "Type the text here. The clock starts with the first letter.", bn: "এখানে লেখাটা type করুন। প্রথম অক্ষরেই ঘড়ি চালু হবে।" })}
          </span>
          <textarea
            ref={box}
            lang="en"
            rows={5}
            value={typed}
            aria-describedby="typing-text"
            spellCheck={false}
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="off"
            className="field"
            onPaste={(event) => event.preventDefault()}
            onDrop={(event) => event.preventDefault()}
            onChange={(event) => change(event.target.value)}
          />
        </label>
      )}
    </div>
  );
}
