"use client";

import { useEffect, useRef, useState } from "react";

import { SpeakerIcon, useClip } from "@/components/clip-button";
import { TRAP_REASONS, type TrapReason } from "@/features/labs/types";
import type { Clip } from "@/features/lessons/types";
import { Tick } from "@/features/tests/result/part-review";
import { type Lang, pick, type Text } from "@/lib/i18n";

import { Finish, Steps } from "./shell";

const REASONS: Record<TrapReason, Text> = {
  changed: { en: "Agreed, then changed", bn: "ঠিক হয়েছিল, পরে বদলেছে" },
  refused: { en: "Suggested, but refused or wrong", bn: "প্রস্তাব এসেছে, কিন্তু না বলা হয়েছে বা ভুল" },
  time: { en: "True at another time", bn: "অন্য সময়ে সত্যি" },
  other: { en: "About somebody or something else", bn: "অন্য কারও বা অন্য কিছুর কথা" },
  condition: { en: "Only in some cases", bn: "শুধু বিশেষ ক্ষেত্রে" },
};

export type TrapTalk = {
  question: string;
  /** Mixed on the server. */
  options: { text: string; reason: TrapReason | null }[];
  why: string;
  lines: string[];
  clip: Clip;
};

/** Every answer is heard, and one stays. First which one, and then why the others went. */
export function Traps({ lang, id, audio, talks, back }: { lang: Lang; id: string; audio: string; talks: TrapTalk[]; back: { href: string; text: Text } }) {
  const [round, setRound] = useState(0);
  const [at, setAt] = useState(0);
  const [marks, setMarks] = useState<number[]>([]);
  const talk = talks[at];

  if (!talk) {
    const score = marks.reduce((sum, one) => sum + one, 0);
    return (
      <Finish
        key={round}
        lang={lang}
        kind="traps"
        practiceKey={id}
        score={score}
        total={talks.length * 4}
        say={{
          en: "Two marks for the answer that stayed, one for each reason. In the exam keep your pencil still until the speaker has moved on.",
          bn: "যে উত্তর টিকল তার জন্য দুই, প্রতিটা কারণের জন্য এক। পরীক্ষায় বক্তা পরের কথায় না যাওয়া পর্যন্ত উত্তর পাকা করবেন না।",
        }}
        back={back}
        onAgain={() => {
          setMarks([]);
          setAt(0);
          setRound(round + 1);
        }}
      />
    );
  }
  return (
    <div className="max-w-2xl">
      <Steps lang={lang} at={at} marks={marks.map((one) => one === 4)} total={talks.length} />
      <Talk key={`${round}-${at}`} lang={lang} audio={audio} talk={talk} last={at + 1 === talks.length} onMark={(mark) => setMarks([...marks, mark])} onNext={() => setAt(at + 1)} />
    </div>
  );
}

function Talk({ lang, audio, talk, last, onMark, onNext }: { lang: Lang; audio: string; talk: TrapTalk; last: boolean; onMark: (mark: number) => void; onNext: () => void }) {
  const { play, state } = useClip(audio, talk.clip);
  const [heard, setHeard] = useState(false);
  const [choice, setChoice] = useState<string | null>(null);
  const [reasons, setReasons] = useState<Record<string, TrapReason>>({});
  const next = useRef<HTMLButtonElement>(null);
  const stays = talk.options.find((option) => option.reason === null)!;
  const out = talk.options.filter((option) => option.reason !== null);
  const done = choice !== null && out.every((option) => reasons[option.text]);

  useEffect(() => {
    if (done) next.current?.scrollIntoView({ block: "nearest" });
  }, [done]);

  function explain(option: string, reason: TrapReason) {
    if (reasons[option]) return;
    const all = { ...reasons, [option]: reason };
    setReasons(all);
    if (out.every((one) => all[one.text])) onMark((choice === stays.text ? 2 : 0) + out.filter((one) => all[one.text] === one.reason).length);
  }

  return (
    <div>
      <h2 lang="en" className="text-xl">
        {talk.question}
      </h2>
      <button
        type="button"
        className="button button-main mt-4"
        disabled={state === "playing" || (heard && !done && state !== "failed")}
        onClick={() => {
          void play();
          setHeard(true);
        }}
      >
        <SpeakerIcon />
        {state === "playing"
          ? pick(lang, { en: "Playing", bn: "চলছে" })
          : heard && !done && state !== "failed"
            ? pick(lang, { en: "Played once, as in the exam", bn: "একবারই বাজে, পরীক্ষার মতো" })
            : pick(lang, { en: "Listen", bn: "শুনুন" })}
      </button>
      {state === "failed" && (
        <p role="alert" className="mt-2 font-semibold text-wrong">
          {pick(lang, { en: "The recording did not load. Press Listen again.", bn: "Recording load হয়নি। আবার চাপুন।" })}
        </p>
      )}

      <div role="group" aria-label={talk.question} className="mt-5 grid gap-2">
        {talk.options.map((option) => (
          <button
            key={option.text}
            type="button"
            lang="en"
            disabled={!heard || choice !== null}
            onClick={() => setChoice(option.text)}
            className={`choice text-left disabled:cursor-default ${
              choice !== null && option.reason === null ? "border-correct bg-correct-wash font-semibold" : choice === option.text ? "border-wrong text-wrong" : ""
            }`}
          >
            {choice !== null && (option.reason === null || choice === option.text) && <Tick right={option.reason === null} />}
            {option.text}
          </button>
        ))}
      </div>

      {choice !== null &&
        out.map((option) => (
          <fieldset key={option.text} className="mt-5">
            <legend className="font-semibold">
              {pick(lang, { en: "Why not", bn: "কেন নয়" })} <span lang="en">“{option.text}”</span>?
            </legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {TRAP_REASONS.map((reason) => {
                const given = reasons[option.text];
                return (
                  <button
                    key={reason}
                    type="button"
                    disabled={given !== undefined}
                    aria-pressed={given === reason}
                    onClick={() => explain(option.text, reason)}
                    className={`min-h-11 rounded-md border px-3 text-left text-[0.9375rem] disabled:cursor-default ${
                      given && reason === option.reason
                        ? "border-correct bg-correct-wash font-semibold"
                        : given === reason
                          ? "border-wrong text-wrong"
                          : "border-line bg-sheet enabled:hover:border-brand"
                    }`}
                  >
                    {pick(lang, REASONS[reason])}
                  </button>
                );
              })}
            </div>
          </fieldset>
        ))}

      {done && (
        <div className="mt-5 border-t border-line pt-4">
          <p lang="bn">{talk.why}</p>
          <details className="mt-3">
            <summary className="link min-h-10">{pick(lang, { en: "Read what they said", bn: "কথাগুলো পড়ুন" })}</summary>
            <ol lang="en" className="mt-2 grid gap-1.5">
              {talk.lines.map((line, i) => (
                <li key={line} className={i % 2 ? "ml-6" : ""}>
                  {line}
                </li>
              ))}
            </ol>
          </details>
          <button ref={next} type="button" className="button button-main mt-4 max-sm:w-full" onClick={onNext}>
            {last ? pick(lang, { en: "See your result", bn: "ফল দেখুন" }) : pick(lang, { en: "Next one", bn: "পরেরটা" })}
          </button>
        </div>
      )}
    </div>
  );
}
