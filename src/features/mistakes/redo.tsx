"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useTransition } from "react";

import { Bi } from "@/components/bi";
import { Figure } from "@/features/tests/figures";
import { REASONS } from "@/features/tests/labels";
import { Marked, Tick } from "@/features/tests/result/part-review";
import type { FigureId, Option, Paragraph } from "@/features/tests/types";
import { formatDate } from "@/lib/dates";
import { type Lang, pick, type Text } from "@/lib/i18n";

import { type Checked, checkMistake } from "./actions";

export type RedoQuestion = {
  id: number;
  text: string;
  instruction: Text;
  figure: FigureId | null;
  /** Null when the answer is typed. */
  choices: Option[] | null;
  /** "Choose TWO": the right letter that is already known. */
  known: string | null;
  passage: Pick<Paragraph, "label" | "en">[] | null;
  clip: { audio: string; from: number; to: number } | null;
};

/** One old mistake, with the text or the piece of recording it needs. */
export function Redo({ lang, question }: { lang: Lang; question: RedoQuestion }) {
  const [value, setValue] = useState("");
  const [checked, setChecked] = useState<Checked | null>(null);
  const [failed, setFailed] = useState(false);
  const [pending, startTransition] = useTransition();
  const result = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (checked) result.current?.focus();
  }, [checked]);

  function check(event: React.FormEvent) {
    event.preventDefault();
    if (!value.trim()) return;
    startTransition(async () => {
      try {
        const answer = await checkMistake(question.id, value);
        setChecked(answer);
        setFailed(answer === null);
      } catch {
        setFailed(true);
      }
    });
  }

  return (
    <div className={question.passage ? "grid gap-8 lg:grid-cols-2" : "max-w-2xl"}>
      <div>
        <p className="text-soft">
          <Bi lang={lang} text={question.instruction} />
        </p>
        {question.figure && (
          <div className="mt-4">
            <Figure id={question.figure} />
          </div>
        )}
        {question.clip && <Clip lang={lang} {...question.clip} />}
        <form onSubmit={check} className="mt-5 grid gap-4">
          <p id="redo-text" lang="en" className="text-xl font-semibold">
            {question.text}
          </p>
          {question.known && (
            <p>
              {pick(lang, {
                en: `One right answer is ${question.known}. Find the other.`,
                bn: `একটা ঠিক উত্তর ${question.known}। অন্যটা খুঁজুন।`,
              })}
            </p>
          )}
          {question.choices ? (
            <div role="radiogroup" aria-labelledby="redo-text" className="grid gap-1" lang="en">
              {question.choices.map((choice) => (
                <label key={choice.key} className="choice">
                  <input
                    type="radio"
                    name="answer"
                    value={choice.key}
                    checked={value === choice.key}
                    disabled={checked !== null}
                    onChange={() => setValue(choice.key)}
                  />
                  <span className={choice.text ? "font-semibold" : ""}>{choice.key}</span>
                  {choice.text && <span>{choice.text}</span>}
                </label>
              ))}
            </div>
          ) : (
            <input
              type="text"
              aria-labelledby="redo-text"
              value={value}
              disabled={checked !== null}
              onChange={(event) => setValue(event.target.value)}
              maxLength={80}
              autoComplete="off"
              autoCapitalize="off"
              spellCheck={false}
              className="field max-w-xs"
            />
          )}
          {!checked && (
            <div>
              <button type="submit" disabled={pending || !value.trim()} className="button button-main">
                {pick(lang, { en: "Check answer", bn: "উত্তর দেখুন" })}
              </button>
            </div>
          )}
          {failed && (
            <p role="alert" className="font-semibold text-brick">
              {pick(lang, {
                en: "The answer was not checked. Look at your connection and press the button again.",
                bn: "উত্তর দেখা যায়নি। Internet দেখে বোতামটা আবার চাপুন।",
              })}
            </p>
          )}
        </form>

        {checked && (
          <div ref={result} tabIndex={-1} className="mt-5 grid gap-3 border-t border-line pt-5 outline-none">
            <p className={`flex gap-2 text-xl font-bold ${checked.correct ? "text-petrol" : "text-brick"}`}>
              <Tick right={checked.correct} />
              {checked.correct ? pick(lang, { en: "Right", bn: "ঠিক" }) : pick(lang, REASONS[checked.reason ?? "wrong"])}
            </p>
            {!checked.correct && (
              <p>
                {pick(lang, { en: "Right answer:", bn: "সঠিক উত্তর:" })} <strong lang="en">{checked.right}</strong>
              </p>
            )}
            <p>
              <Bi lang={lang} text={checked.explain} />
            </p>
            {!question.passage && (
              <blockquote lang="en" className="border-l-4 border-petrol pl-4">
                {checked.evidence}
              </blockquote>
            )}
            <p>
              {checked.dueOn
                ? pick(lang, {
                    en: `It comes back on ${formatDate(checked.dueOn, "en")}.`,
                    bn: `${formatDate(checked.dueOn, "bn")} আবার আসবে।`,
                  })
                : pick(lang, {
                    en: "Right three times in a row: this mistake is fixed.",
                    bn: "পরপর তিনবার ঠিক: এই ভুলটা শেষ।",
                  })}
            </p>
            <div className="mt-1 flex flex-wrap gap-3">
              {checked.next !== null && (
                <Link href={`/mistakes/${checked.next}`} className="button button-main">
                  {pick(lang, { en: "Next mistake", bn: "পরের ভুল" })}
                </Link>
              )}
              <Link href="/mistakes" className="button button-plain">
                {pick(lang, { en: "All mistakes", bn: "সব ভুল" })}
              </Link>
            </div>
          </div>
        )}
      </div>

      {question.passage && (
        <div
          tabIndex={0}
          role="region"
          aria-label="Passage"
          className="reading rounded-xl border border-line bg-sheet p-5 lg:max-h-[80dvh] lg:overflow-y-auto"
          lang="en"
        >
          {question.passage.map((paragraph, i) => (
            <p key={i} className="mb-4">
              {paragraph.label && <strong className="mr-2 font-sans">{paragraph.label}</strong>}
              <Marked text={paragraph.en} evidence={checked?.evidence} />
            </p>
          ))}
        </div>
      )}
    </div>
  );
}

/** Only the lines around the answer, as often as needed. */
function Clip({ lang, audio, from, to }: { lang: Lang; audio: string; from: number; to: number }) {
  const player = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  return (
    <div className="mt-4">
      <audio
        ref={player}
        src={`/audio/${audio}.mp3`}
        preload="metadata"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onTimeUpdate={(event) => {
          if (event.currentTarget.currentTime >= to) event.currentTarget.pause();
        }}
      />
      <button
        type="button"
        className="button button-plain"
        onClick={() => {
          const element = player.current!;
          if (playing) return element.pause();
          element.currentTime = from;
          element.play().catch(() => undefined);
        }}
      >
        {playing
          ? pick(lang, { en: "Stop", bn: "থামান" })
          : pick(lang, { en: "Play this part of the recording", bn: "Recording-এর এই অংশ শুনুন" })}
      </button>
    </div>
  );
}
