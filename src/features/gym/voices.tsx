"use client";

import { useEffect, useEffectEvent, useState } from "react";

import { useHeld } from "@/components/use-held";
import { SpeakerIcon, useClip } from "@/components/clip-button";
import type { Clip } from "@/features/lessons/types";
import { type Lang, pick, type Text } from "@/lib/i18n";

import { Finish, Steps } from "./shell";

export type VoiceTrial = { word: string; pair: [string, string]; clip: Clip };

/** One of two words in one of four voices: which was it? */
export function Voices({ lang, id, audio, trials: fresh, back }: { lang: Lang; id: string; audio: string; trials: VoiceTrial[]; back: { href: string; text: Text } }) {
  const [trials, renew] = useHeld(fresh);
  const [round, setRound] = useState(0);
  const [at, setAt] = useState(-1);
  const [marks, setMarks] = useState<boolean[]>([]);
  const trial = trials[at];

  if (at === -1) {
    return (
      <div className="max-w-2xl">
        <p>
          {pick(lang, {
            en: "You hear one of two words, each time in another voice. Tap the one you heard.",
            bn: "দুটোর একটা শব্দ শুনবেন, প্রতিবার অন্য কণ্ঠে। যেটা শুনলেন সেটায় চাপুন।",
          })}
        </p>
        <button type="button" className="button button-main mt-4" onClick={() => setAt(0)}>
          {pick(lang, { en: "Start", bn: "শুরু" })}
        </button>
      </div>
    );
  }
  if (!trial) {
    const right = marks.filter(Boolean).length;
    return (
      <Finish
        key={round}
        lang={lang}
        kind="sounds"
        practiceKey={`${id}-voices`}
        score={right}
        total={trials.length}
        say={
          right / trials.length >= 0.9
            ? { en: "Your ear has it. Pass once more on another day, and then move to the next pair of sounds.", bn: "কান ধরে ফেলেছে। আরেক দিন আবার ৯০% পেলে পরের জোড়ায় যান।" }
            : { en: "Hear the two beside each other once more, then come back. 90 per cent on two days is the goal.", bn: "দুটো পাশাপাশি আরেকবার শুনে ফিরে আসুন। লক্ষ্য: দুই দিন ৯০%।" }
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
      <Steps lang={lang} at={at} marks={marks} total={trials.length} />
      <Trial key={`${round}-${at}`} lang={lang} audio={audio} trial={trial} onMark={(right) => setMarks([...marks, right])} onNext={() => setAt(at + 1)} />
    </div>
  );
}

function Trial({ lang, audio, trial, onMark, onNext }: { lang: Lang; audio: string; trial: VoiceTrial; onMark: (right: boolean) => void; onNext: () => void }) {
  const { play, state } = useClip(audio, trial.clip);
  const [choice, setChoice] = useState<string | null>(null);
  const begin = useEffectEvent(() => void play());
  useEffect(() => {
    const timer = window.setTimeout(() => begin(), 250);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div>
      <button type="button" className="button button-plain" disabled={state === "playing"} onClick={() => void play()}>
        <SpeakerIcon />
        {pick(lang, { en: "Hear it again", bn: "আবার শুনুন" })}
      </button>
      <div role="group" aria-label={pick(lang, { en: "Which word?", bn: "কোন শব্দ?" })} className="mt-4 grid grid-cols-2 gap-3">
        {trial.pair.map((word) => (
          <button
            key={word}
            type="button"
            lang="en"
            disabled={choice !== null}
            onClick={() => {
              setChoice(word);
              onMark(word === trial.word);
              // Right: straight on. Wrong: time to hear it once more.
              if (word === trial.word) window.setTimeout(onNext, 500);
              else void play();
            }}
            className={`stepped min-h-20 rounded-lg border text-2xl font-bold ${
              choice !== null && word === trial.word ? "border-correct bg-correct-wash" : choice === word ? "border-wrong text-wrong" : "border-line bg-sheet enabled:hover:border-brand"
            }`}
          >
            {word}
          </button>
        ))}
      </div>
      <div role="status">
        {choice !== null && choice !== trial.word && (
          <button type="button" autoFocus className="button button-main mt-5 max-sm:w-full" onClick={onNext}>
            {pick(lang, { en: "Next", bn: "পরেরটা" })}
          </button>
        )}
        {state === "failed" && (
          <p role="alert" className="mt-3 font-semibold text-wrong">
            {pick(lang, { en: "The recording did not load. Press again.", bn: "Recording load হয়নি। আবার চাপুন।" })}
          </p>
        )}
      </div>
    </div>
  );
}
