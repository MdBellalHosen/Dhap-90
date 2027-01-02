"use client";

import { useEffect, useRef, useState } from "react";

import { useHeld } from "@/components/use-held";
import { SpeakerIcon, useClip } from "@/components/clip-button";
import type { Clip } from "@/features/lessons/types";
import { type Lang, num, pick, type Text } from "@/lib/i18n";

import { Finish, Steps } from "./shell";
import { isSmallRight, type SmallPiece } from "./small";

export type SmallItem = { pieces: SmallPiece[]; bn: string; clip: Clip };

/** One sentence at a time with its quiet words missing. The first listen counts; after that it may be heard again. */
export function SmallWords({ lang, id, audio, items: fresh, back }: { lang: Lang; id: string; audio: string; items: SmallItem[]; back: { href: string; text: Text } }) {
  const [items, renew] = useHeld(fresh);
  const [round, setRound] = useState(0);
  const [at, setAt] = useState(0);
  const [marks, setMarks] = useState<{ right: number; total: number }[]>([]);
  const item = items[at];

  if (!item) {
    const right = marks.reduce((sum, one) => sum + one.right, 0);
    const total = marks.reduce((sum, one) => sum + one.total, 0);
    return (
      <Finish
        key={round}
        lang={lang}
        kind="small"
        practiceKey={id}
        score={right}
        total={total}
        say={
          right / total >= 0.9
            ? { en: "Your ear catches the quiet words. Take a harder set.", bn: "ছোট শব্দ কানে ধরা পড়ছে। এবার কঠিন একটা set নিন।" }
            : {
                en: "These words are said quickly and weakly: of becomes uhv, and becomes un. Do this set again in two days.",
                bn: "এই শব্দগুলো দ্রুত আর হালকা করে বলা হয়: of শোনায় “অভ্‌”, and শোনায় “অন্‌”। দু দিন পর এই set আবার করুন।",
              }
        }
        back={back}
        onAgain={() => {
          renew();
          setMarks([]);
          setAt(0);
          setRound(round + 1);
        }}
      />
    );
  }

  return (
    <div className="max-w-2xl">
      <Steps lang={lang} at={at} marks={marks.map((one) => one.right === one.total)} total={items.length} />
      <Sentence
        key={`${round}-${at}`}
        lang={lang}
        audio={audio}
        item={item}
        last={at + 1 === items.length}
        onMark={(mark) => setMarks([...marks, mark])}
        onNext={() => setAt(at + 1)}
      />
    </div>
  );
}

function Sentence({
  lang,
  audio,
  item,
  last,
  onMark,
  onNext,
}: {
  lang: Lang;
  audio: string;
  item: SmallItem;
  last: boolean;
  onMark: (mark: { right: number; total: number }) => void;
  onNext: () => void;
}) {
  const { play, state } = useClip(audio, item.clip);
  const gaps = item.pieces.filter((piece) => "answer" in piece);
  const [values, setValues] = useState<string[]>(gaps.map(() => ""));
  const [checked, setChecked] = useState(false);
  const [heard, setHeard] = useState(false);
  const fields = useRef<(HTMLInputElement | null)[]>([]);
  const next = useRef<HTMLButtonElement>(null);
  const right = gaps.filter((gap, i) => "answer" in gap && isSmallRight(gap.answer, values[i]!)).length;

  useEffect(() => {
    if (checked) next.current?.focus({ preventScroll: true });
  }, [checked]);

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        if (checked) return;
        setChecked(true);
        onMark({ right, total: gaps.length });
      }}
    >
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          className="button button-main"
          disabled={state === "playing" || (heard && !checked)}
          onClick={() => {
            void play();
            setHeard(true);
            fields.current[0]?.focus({ preventScroll: true });
          }}
        >
          <SpeakerIcon />
          {state === "playing"
            ? pick(lang, { en: "Playing", bn: "চলছে" })
            : heard && !checked
              ? pick(lang, { en: "Played once", bn: "একবার বাজানো হয়েছে" })
              : pick(lang, { en: "Listen", bn: "শুনুন" })}
        </button>
        {checked && (
          <button type="button" className="link min-h-10" onClick={() => void play(0.75)}>
            {pick(lang, { en: "Slower", bn: "আস্তে" })}
          </button>
        )}
        {state === "failed" && (
          <span role="alert" className="font-semibold text-wrong">
            {pick(lang, { en: "The recording did not load.", bn: "Recording load হয়নি।" })}{" "}
            <button type="button" className="underline" onClick={() => void play()}>
              {pick(lang, { en: "Try again", bn: "আবার চেষ্টা করুন" })}
            </button>
          </span>
        )}
      </div>

      <p lang="en" className="mt-5 text-xl leading-[2.4]">
        {item.pieces.map((piece, i) => {
          if ("text" in piece) return <span key={i}>{piece.text} </span>;
          // The number of this gap among the gaps.
          const at = item.pieces.slice(0, i).filter((one) => "answer" in one).length;
          const ok = isSmallRight(piece.answer, values[at]!);
          return (
            <span key={i} className="whitespace-nowrap">
              <input
                ref={(element) => {
                  fields.current[at] = element;
                }}
                type="text"
                value={values[at]}
                readOnly={checked}
                onChange={(event) => setValues(values.map((old, j) => (j === at ? event.target.value : old)))}
                aria-label={pick(lang, { en: `Gap ${at + 1}`, bn: `ফাঁক ${num("bn", at + 1)}` })}
                maxLength={12}
                autoComplete="off"
                autoCapitalize="off"
                autoCorrect="off"
                spellCheck={false}
                className={`w-20 rounded-sm border bg-sheet px-2 py-0.5 text-center ${checked ? (ok ? "border-correct font-semibold text-correct" : "border-wrong text-wrong line-through") : "border-soft"}`}
              />
              {checked && !ok && <strong className="ml-1 text-correct">{piece.answer}</strong>}
              {piece.after}{" "}
            </span>
          );
        })}
      </p>

      {checked ? (
        <>
          <p lang="bn" className="mt-3 text-soft">
            {item.bn}
          </p>
          <p role="status" className="mt-2 font-semibold">
            {num(lang, right)} / {num(lang, gaps.length)}
          </p>
          <button ref={next} type="button" className="button button-main mt-4 max-sm:w-full" onClick={onNext}>
            {last ? pick(lang, { en: "See your result", bn: "ফল দেখুন" }) : pick(lang, { en: "Next sentence", bn: "পরের sentence" })}
          </button>
        </>
      ) : (
        <button type="submit" disabled={!heard} className="button button-main mt-4 max-sm:w-full">
          {pick(lang, { en: "Check", bn: "মিলিয়ে দেখুন" })}
        </button>
      )}
    </form>
  );
}
