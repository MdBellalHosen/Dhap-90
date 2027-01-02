"use client";

import { useEffect, useRef, useState } from "react";

import type { Reading } from "@/features/labs/speed-reading";
import { clock } from "@/features/tests/timing";
import { type Lang, num, pick, type Text } from "@/lib/i18n";

import { Finish } from "./shell";

const READS = 5;

/** The same text five times against the clock, with the questions after the first and the last time. */
export function FiveReads({ lang, text, back }: { lang: Lang; text: Reading; back: { href: string; text: Text } }) {
  const [round, setRound] = useState(0);
  const [speeds, setSpeeds] = useState<number[]>([]);
  const [phase, setPhase] = useState<"ready" | "reading" | "questions">("ready");
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [first, setFirst] = useState<number | null>(null);
  const [last, setLast] = useState<number | null>(null);
  const [seconds, setSeconds] = useState(0);
  const began = useRef(0);
  const top = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (phase !== "reading") return;
    const timer = window.setInterval(() => setSeconds((Date.now() - began.current) / 1000), 500);
    return () => window.clearInterval(timer);
  }, [phase]);

  const scroll = () => requestAnimationFrame(() => top.current?.scrollIntoView({ block: "start" }));
  const wanted = (reads: number) => reads === 1 || reads === READS;

  if (last !== null) {
    const gain = Math.round((speeds.at(-1)! / speeds[0]! - 1) * 100);
    return (
      <Finish
        key={round}
        lang={lang}
        kind="five"
        practiceKey={text.id}
        score={last}
        total={text.questions.length}
        speed={speeds.at(-1)}
        say={{
          en: `Your speed went ${gain >= 0 ? "up" : "down"} by ${Math.abs(gain)} per cent, and your right answers from ${first} to ${last}. The next new text is what counts: take one in two or three days.`,
          bn: `গতি ${num("bn", Math.abs(gain))} শতাংশ ${gain >= 0 ? "বেড়েছে" : "কমেছে"}, ঠিক উত্তর ${num("bn", first ?? 0)} থেকে ${num("bn", last)}। আসল পরীক্ষা পরের নতুন লেখায়: দু-তিন দিন পরে আরেকটা নিন।`,
        }}
        back={back}
        onAgain={() => {
          setSpeeds([]);
          setAnswers({});
          setFirst(null);
          setLast(null);
          setPhase("ready");
          setRound(round + 1);
        }}
      >
        <Bars lang={lang} speeds={speeds} />
      </Finish>
    );
  }

  return (
    <div ref={top} className="max-w-2xl scroll-mt-4">
      {phase !== "reading" && speeds.length > 0 && <Bars lang={lang} speeds={speeds} />}

      {phase === "ready" && (
        <>
          <p>
            {speeds.length === 0
              ? pick(lang, {
                  en: `${text.words} words, read ${READS} times. The text stays the same on purpose: your eyes learn the words, and the speed stays with you in the next text.`,
                  bn: `${num("bn", text.words)}টা শব্দ, ${num("bn", READS)} বার পড়বেন। লেখা ইচ্ছে করেই একই: চোখ শব্দগুলো চিনে ফেলে, আর গতিটা পরের লেখাতেও থাকে।`,
                })
              : pick(lang, { en: "The same text again, a little faster. Do not skip.", bn: "একই লেখা আবার, একটু দ্রুত। বাদ দিয়ে নয়।" })}
          </p>
          <button
            type="button"
            className="button button-main mt-4"
            onClick={() => {
              began.current = Date.now();
              setSeconds(0);
              setPhase("reading");
              scroll();
            }}
          >
            {pick(lang, { en: `Start reading ${speeds.length + 1} of ${READS}`, bn: `${num("bn", speeds.length + 1)} নম্বর পড়া শুরু, মোট ${num("bn", READS)}` })}
          </button>
        </>
      )}

      {phase === "reading" && (
        <>
          <p className="text-soft tabular-nums">{clock(seconds)}</p>
          <div lang="en" className="reading mt-2 grid gap-4">
            {text.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <button
            type="button"
            className="button button-main mt-6 max-sm:w-full"
            onClick={() => {
              const took = Math.max((Date.now() - began.current) / 1000, 1);
              const next = [...speeds, Math.round(text.words / (took / 60))];
              setSpeeds(next);
              setPhase(wanted(next.length) ? "questions" : "ready");
              setAnswers({});
              scroll();
            }}
          >
            {pick(lang, { en: "I have finished", bn: "পড়া শেষ" })}
          </button>
        </>
      )}

      {phase === "questions" && (
        <form
          className="mt-4 grid gap-6"
          onSubmit={(event) => {
            event.preventDefault();
            const right = text.questions.filter((question, i) => answers[i] === question.right).length;
            if (speeds.length === READS) setLast(right);
            else {
              setFirst(right);
              setPhase("ready");
            }
            scroll();
          }}
        >
          <p className="font-semibold">{pick(lang, { en: "Without the text:", bn: "লেখা না দেখে:" })}</p>
          {text.questions.map((question, i) => (
            <fieldset key={question.question} lang="en">
              <legend className="mb-2 text-lg font-semibold">{question.question}</legend>
              <div className="grid gap-1">
                {question.options.map((option) => (
                  <label key={option} className="choice">
                    <input type="radio" name={`q${i}`} required checked={answers[i] === option} onChange={() => setAnswers({ ...answers, [i]: option })} />
                    {option}
                  </label>
                ))}
              </div>
            </fieldset>
          ))}
          <div>
            <button type="submit" className="button button-main">
              {speeds.length === READS ? pick(lang, { en: "See your result", bn: "ফল দেখুন" }) : pick(lang, { en: "Go on reading", bn: "আবার পড়তে যান" })}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

function Bars({ lang, speeds }: { lang: Lang; speeds: number[] }) {
  const most = Math.max(...speeds, 1);
  return (
    <ol className="my-5 grid gap-1.5" aria-label={pick(lang, { en: "Words a minute, for each reading", bn: "প্রতিবার মিনিটে কত শব্দ" })}>
      {speeds.map((speed, i) => (
        <li key={i} className="grid grid-cols-[1.5rem_minmax(0,1fr)] items-center gap-2 tabular-nums">
          <span className="text-soft">{num(lang, i + 1)}</span>
          <span className="flex items-center gap-2">
            <span aria-hidden="true" className={`h-5 rounded-r-sm ${i === speeds.length - 1 ? "bg-brand" : "bg-thread"}`} style={{ width: `${(speed / most) * 70}%` }} />
            <span className="whitespace-nowrap">{pick(lang, { en: `${speed} a minute`, bn: `মিনিটে ${num("bn", speed)}` })}</span>
          </span>
        </li>
      ))}
    </ol>
  );
}
