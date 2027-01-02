"use client";

import { useEffect, useRef, useState } from "react";

import { Bi } from "@/components/bi";
import { Tick } from "@/features/tests/result/part-review";
import type { ProofText } from "@/features/labs/types";
import { type Lang, pick, type Text } from "@/lib/i18n";

import { Finish, Steps } from "./shell";

const VERDICTS = { T: "TRUE", F: "FALSE", N: "NOT GIVEN" } as const;
type Verdict = keyof typeof VERDICTS;

/**
 * Two questions for each statement: what is it, and which sentence shows it? On this type many right answers
 * are lucky, so a verdict without its sentence is only half a mark.
 */
export function Prove({ lang, text, back }: { lang: Lang; text: ProofText; back: { href: string; text: Text } }) {
  const [round, setRound] = useState(0);
  const [at, setAt] = useState(0);
  const [verdict, setVerdict] = useState<Verdict | null>(null);
  const [sentence, setSentence] = useState<number | null>(null);
  const [marks, setMarks] = useState<{ verdict: boolean; proof: boolean }[]>([]);
  const next = useRef<HTMLButtonElement>(null);
  const statement = text.statements[at];
  const answered = verdict !== null && sentence !== null;

  useEffect(() => {
    if (answered) next.current?.focus({ preventScroll: true });
  }, [answered]);

  if (!statement) {
    const right = marks.filter((one) => one.verdict).length;
    const proved = marks.filter((one) => one.verdict && one.proof).length;
    return (
      <Finish
        key={round}
        lang={lang}
        kind="prove"
        practiceKey={text.id}
        score={proved}
        total={text.statements.length}
        say={
          right > proved
            ? {
                en: `${right} right, but only ${proved} with the right sentence. An answer you cannot prove is a guess, and guesses fail in the exam.`,
                bn: `${right}টা ঠিক, কিন্তু প্রমাণসহ মাত্র ${proved}টা। যে উত্তর প্রমাণ করা যায় না সেটা আন্দাজ, পরীক্ষায় আন্দাজ কাজে দেয় না।`,
              }
            : proved === text.statements.length
              ? { en: "Every answer right, and every one proved.", bn: "সব উত্তর ঠিক, সবগুলো প্রমাণসহ।" }
              : { en: "Each answer you gave right was proved. Look once more at the ones you missed.", bn: "যেগুলো ঠিক হয়েছে সবগুলোই প্রমাণসহ। যেগুলো হয়নি আরেকবার দেখুন।" }
        }
        back={back}
        onAgain={() => {
          setMarks([]);
          setAt(0);
          setRound(round + 1);
        }}
      />
    );
  }

  const ask: Text =
    verdict === null
      ? { en: "First: true, false or not given?", bn: "আগে বলুন: true, false, না not given?" }
      : verdict === "N"
        ? { en: "Now tap the sentence that comes nearest to it.", bn: "এবার যে sentence সবচেয়ে কাছাকাছি, সেটায় চাপুন।" }
        : { en: "Now tap the sentence that proves it.", bn: "এবার যে sentence সেটা প্রমাণ করে, সেটায় চাপুন।" };

  function tap(i: number) {
    if (verdict === null || sentence !== null) return;
    setSentence(i);
    setMarks([...marks, { verdict: verdict === statement!.verdict, proof: i === statement!.at }]);
  }

  return (
    <div className="grid gap-x-8 gap-y-5 lg:grid-cols-[minmax(0,1fr)_21rem]">
      <div lang="en" className="reading order-2 rounded-lg border border-line bg-sheet p-4 text-[1.0625rem] sm:p-5 lg:order-1">
        {text.sentences.map((one, i) => {
          const open = verdict !== null && sentence === null;
          const shown = sentence !== null;
          return (
            <button
              key={one}
              type="button"
              // Without a verdict there is nothing to prove yet, but the text can be read.
              aria-disabled={!open}
              aria-pressed={sentence === i}
              onClick={() => tap(i)}
              className={`mr-1 inline rounded-sm text-left ${
                shown && i === statement.at
                  ? "bg-correct-wash font-semibold"
                  : shown && i === sentence
                    ? "text-wrong underline decoration-2"
                    : open
                      ? "underline decoration-line decoration-2 underline-offset-4 hover:bg-brand-wash"
                      : "cursor-text"
              }`}
            >
              {one}
            </button>
          );
        })}
      </div>

      <div className="order-1 lg:order-2">
        <Steps lang={lang} at={at} marks={marks.map((one) => one.verdict && one.proof)} total={text.statements.length} />
        <p lang="en" className="text-xl font-semibold text-balance">
          {statement.text}
        </p>
        <p className="mt-2 text-brand" role="status">
          {!answered && pick(lang, ask)}
        </p>
        <div role="group" aria-label={statement.text} className="mt-2 grid grid-cols-3 gap-2">
          {(Object.keys(VERDICTS) as Verdict[]).map((one) => (
            <button
              key={one}
              type="button"
              aria-pressed={verdict === one}
              disabled={sentence !== null}
              onClick={() => setVerdict(one)}
              className={`stepped min-h-12 rounded-md border px-1 text-[0.9375rem] font-semibold ${
                answered && one === statement.verdict
                  ? "border-correct bg-correct-wash"
                  : answered && one === verdict
                    ? "border-wrong text-wrong"
                    : verdict === one
                      ? "border-brand bg-brand text-on-brand"
                      : "border-line bg-sheet"
              }`}
            >
              {VERDICTS[one]}
            </button>
          ))}
        </div>
        {answered && (
          <div className="mt-4 border-t border-line pt-3">
            <p className={`flex gap-2 font-semibold ${verdict === statement.verdict ? "text-correct" : "text-wrong"}`}>
              <Tick right={verdict === statement.verdict} />
              {VERDICTS[statement.verdict]}
            </p>
            <p className={`flex gap-2 font-semibold ${sentence === statement.at ? "text-correct" : "text-wrong"}`}>
              <Tick right={sentence === statement.at} />
              {sentence === statement.at
                ? pick(lang, { en: "The right sentence", bn: "ঠিক sentence" })
                : pick(lang, { en: "The marked sentence decides it", bn: "দাগ দেওয়া sentence-টাই আসল" })}
            </p>
            <p className="mt-1">
              <Bi lang={lang} text={statement.why} />
            </p>
            <button
              ref={next}
              type="button"
              className="button button-main mt-4 max-sm:w-full"
              onClick={() => {
                setVerdict(null);
                setSentence(null);
                setAt(at + 1);
              }}
            >
              {at + 1 < text.statements.length ? pick(lang, { en: "Next statement", bn: "পরেরটা" }) : pick(lang, { en: "See your result", bn: "ফল দেখুন" })}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
