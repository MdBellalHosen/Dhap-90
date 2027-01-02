"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { SpeakerIcon, useClip } from "@/components/clip-button";
import type { Clip } from "@/features/lessons/types";
import { markWritten } from "@/features/tests/marking";
import { Tick } from "@/features/tests/result/part-review";
import { type Lang, num, pick } from "@/lib/i18n";

import { compareWords, type Piece } from "./compare";
import { SaveNote } from "./save-note";
import type { ListenSet } from "./types";

type Done = { right: number; total: number };

/** Listen, write, compare. For sentences every word counts; for numbers the whole answer. */
export function Dictation({ lang, set, audio, clips }: { lang: Lang; set: ListenSet; audio: string; clips: Clip[] }) {
  const [place, setPlace] = useState(0);
  const [done, setDone] = useState<Done[]>([]);
  const [round, setRound] = useState(0);
  const sum = (key: keyof Done) => done.reduce((total, one) => total + one[key], 0);

  if (place >= set.items.length) {
    return (
      <div className="max-w-2xl">
        <p className="text-3xl font-bold tabular-nums">
          {num(lang, sum("right"))} / {num(lang, sum("total"))}
        </p>
        <p className="mt-1 text-xl">
          {set.kind === "dictation"
            ? pick(lang, { en: "words heard and spelt right", bn: "টা শব্দ ঠিক শুনেছেন, বানানও ঠিক" })
            : pick(lang, { en: "right", bn: "টা ঠিক" })}
        </p>
        <SaveNote
          key={round}
          lang={lang}
          result={{ kind: set.kind, key: set.id, score: sum("right"), total: sum("total") }}
        />
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/dictation" className="button button-main">
            {pick(lang, { en: "Choose another set", bn: "আরেকটা set বাছুন" })}
          </Link>
          <button
            type="button"
            className="button button-plain"
            onClick={() => {
              setPlace(0);
              setDone([]);
              setRound(round + 1);
            }}
          >
            {pick(lang, { en: "Do this one again", bn: "এটাই আবার করুন" })}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl">
      <p className="text-soft">
        {pick(lang, {
          en: `${place + 1} of ${set.items.length}`,
          bn: `${num("bn", set.items.length)}টার ${num("bn", place + 1)} নম্বর`,
        })}
      </p>
      <Item
        key={`${round}-${place}`}
        lang={lang}
        set={set}
        item={set.items[place]!}
        audio={audio}
        clip={clips[place]!}
        onDone={(one) => setDone([...done, one])}
        onNext={() => setPlace(place + 1)}
        last={place === set.items.length - 1}
      />
    </div>
  );
}

function Item({
  lang,
  set,
  item,
  audio,
  clip,
  onDone,
  onNext,
  last,
}: {
  lang: Lang;
  set: ListenSet;
  item: ListenSet["items"][number];
  audio: string;
  clip: Clip;
  onDone: (done: Done) => void;
  onNext: () => void;
  last: boolean;
}) {
  const { play, state } = useClip(audio, clip);
  const [value, setValue] = useState("");
  const [checked, setChecked] = useState<{ pieces: Piece[]; right: boolean } | null>(null);
  const [times, setTimes] = useState(0);
  const nextButton = useRef<HTMLButtonElement>(null);
  const field = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (checked) nextButton.current?.focus();
  }, [checked]);

  function listen(speed = 1) {
    setTimes(times + 1);
    void play(speed);
    if (!checked) field.current?.focus({ preventScroll: true });
  }

  function check(event: React.FormEvent) {
    event.preventDefault();
    if (checked || !value.trim()) return;
    if (set.kind === "dictation") {
      const result = compareWords(item.say, value);
      setChecked({ pieces: result.pieces, right: result.right === result.total && result.pieces.length === result.total });
      onDone(result);
    } else {
      const { correct } = markWritten(value, item.accepted);
      setChecked({ pieces: [], right: correct });
      onDone({ right: correct ? 1 : 0, total: 1 });
    }
  }

  return (
    <form onSubmit={check} className="mt-3">
      {item.ask && (
        <p lang="en" className="mb-4 text-xl font-semibold">
          {item.ask}
        </p>
      )}
      <div className="flex flex-wrap items-center gap-3">
        <button type="button" className={`button ${times === 0 ? "button-main" : "button-plain"}`} onClick={() => listen()}>
          <SpeakerIcon />
          {state === "playing"
            ? pick(lang, { en: "Playing", bn: "চলছে" })
            : times === 0
              ? pick(lang, { en: "Listen", bn: "শুনুন" })
              : pick(lang, { en: "Listen again", bn: "আবার শুনুন" })}
        </button>
        {times > 0 && (
          <button type="button" className="link min-h-10" onClick={() => listen(0.75)}>
            {pick(lang, { en: "Slower", bn: "আস্তে" })}
          </button>
        )}
        {state === "failed" && (
          <span role="alert" className="font-semibold text-wrong">
            {pick(lang, { en: "The recording did not load. Try again.", bn: "Recording load হয়নি। আবার চেষ্টা করুন।" })}
          </span>
        )}
      </div>
      <label className="mt-5 block">
        <span className="mb-1 block">
          {set.kind === "dictation"
            ? pick(lang, { en: "Write the whole sentence", bn: "পুরো sentence-টা লিখুন" })
            : pick(lang, { en: "Write what you hear", bn: "যা শুনলেন লিখুন" })}
        </span>
        <input
          ref={field}
          type="text"
          value={value}
          readOnly={checked !== null}
          onChange={(event) => setValue(event.target.value)}
          maxLength={300}
          autoComplete="off"
          autoCapitalize="off"
          autoCorrect="off"
          spellCheck={false}
          lang="en"
          className="field"
        />
      </label>
      {!checked && (
        <button type="submit" disabled={!value.trim()} className="button button-main mt-4">
          {pick(lang, { en: "Check", bn: "মিলিয়ে দেখুন" })}
        </button>
      )}
      <div role="status">
        {checked && (
          <div className="mt-5 border-t border-line pt-4">
            <p className={`flex gap-2 text-xl font-bold ${checked.right ? "text-correct" : "text-wrong"}`}>
              <Tick right={checked.right} />
              {checked.right ? pick(lang, { en: "Right", bn: "ঠিক" }) : pick(lang, { en: "Not quite", bn: "পুরো ঠিক হয়নি" })}
            </p>
            {set.kind === "dictation" ? (
              <>
                <p lang="en" className="mt-2 text-xl leading-relaxed">
                  {checked.pieces.map((piece, i) => (
                    <Word key={i} lang={lang} piece={piece} />
                  ))}
                </p>
                {!checked.right && (
                  <p className="mt-2 text-soft">
                    {pick(lang, {
                      en: "Underlined: missed or spelt differently. Crossed out: not in the recording.",
                      bn: "নিচে দাগ: বাদ গেছে বা বানান আলাদা। কাটা: recording-এ ছিল না।",
                    })}
                  </p>
                )}
                <p lang="bn" className="mt-1 text-soft">
                  {item.bn}
                </p>
              </>
            ) : (
              <>
                <p lang="en" className="mt-2 text-xl font-semibold">
                  {item.accepted[0]}
                </p>
                <p lang="en">{item.say}</p>
                <p lang="bn" className="mt-1 text-soft">
                  {item.bn}
                </p>
              </>
            )}
          </div>
        )}
      </div>
      {checked && (
        <button ref={nextButton} type="button" className="button button-main mt-5" onClick={onNext}>
          {last ? pick(lang, { en: "See your result", bn: "ফল দেখুন" }) : pick(lang, { en: "Next", bn: "পরেরটা" })}
        </button>
      )}
    </form>
  );
}

const SAY: Record<Piece["state"], { en: string; bn: string } | null> = {
  right: null,
  missing: { en: "missed", bn: "বাদ গেছে" },
  spelling: { en: "check the spelling", bn: "বানান দেখুন" },
  extra: { en: "not said", bn: "বলা হয়নি" },
};

function Word({ lang, piece }: { lang: Lang; piece: Piece }) {
  const note = SAY[piece.state];
  return (
    <>
      <span
        className={
          piece.state === "right"
            ? ""
            : piece.state === "extra"
              ? "text-soft line-through"
              : "font-semibold text-wrong underline decoration-2 underline-offset-4"
        }
      >
        {piece.text}
        {note && <span className="sr-only"> ({pick(lang, note)})</span>}
      </span>{" "}
    </>
  );
}
