"use client";

import { useState } from "react";

import { useHeld } from "@/components/use-held";
import { type Take, useRecorder } from "@/components/use-recorder";
import { type Lang, pick, type Text } from "@/lib/i18n";

import { Clock, NoMic, TakePlayer, useCountdown } from "./mic";
import { Finish, Steps } from "./shell";

export type DescribeItem = { word: string; bn: string; not: [string, string, string]; model: string };

const SECONDS = 30;

/** Say what it is without saying it. The learner hears the recording and is the judge. */
export function Describe({ lang, words: fresh, back }: { lang: Lang; words: DescribeItem[]; back: { href: string; text: Text } }) {
  const recorder = useRecorder();
  const [words, renew] = useHeld(fresh);
  const [at, setAt] = useState(0);
  const [talking, setTalking] = useState(false);
  const [take, setTake] = useState<Take | null>(null);
  const [marks, setMarks] = useState<boolean[]>([]);
  const [refused, setRefused] = useState(false);
  const [round, setRound] = useState(0);
  const one = words[at];

  async function end() {
    setTalking(false);
    setTake(await recorder.stop());
  }
  const left = useCountdown(SECONDS, talking, () => void end());

  async function begin() {
    const heard = await recorder.open();
    setRefused(!heard);
    if (!heard) return;
    recorder.start();
    setTalking(true);
  }

  if (!one) {
    return (
      <Finish
        key={round}
        lang={lang}
        kind="describe"
        practiceKey="all"
        score={marks.filter(Boolean).length}
        total={words.length}
        say={{
          en: "In the exam a missing word is never a reason to stop. “It's a thing you use to...” and “It's how you feel when...” work for almost everything.",
          bn: "পরীক্ষায় শব্দ মনে না পড়লে থামার দরকার নেই। “It's a thing you use to...” আর “It's how you feel when...” প্রায় সবকিছুতেই চলে।",
        }}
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

  const judge = (good: boolean) => {
    setMarks([...marks, good]);
    setTake(null);
    if (at + 1 === words.length) recorder.close();
    setAt(at + 1);
  };

  return (
    <div className="max-w-2xl">
      <Steps lang={lang} at={at} marks={marks} total={words.length} />
      <p className="text-3xl font-semibold">
        <span lang="en">{one.word}</span>{" "}
        <span lang="bn" className="text-xl font-normal text-soft">
          {one.bn}
        </span>
      </p>
      <p className="mt-3">{pick(lang, { en: "You may not say the word, or:", bn: "শব্দটা বলা যাবে না, এগুলোও না:" })}</p>
      <ul className="mt-1 flex flex-wrap gap-2" lang="en">
        {one.not.map((word) => (
          <li key={word} className="rounded-sm border border-wrong px-2 py-0.5 text-wrong line-through">
            {word}
          </li>
        ))}
      </ul>

      {take ? (
        <div className="mt-6">
          <TakePlayer take={take} label={pick(lang, { en: "Your description", bn: "আপনার বর্ণনা" })} />
          <p className="mt-4 font-semibold">{pick(lang, { en: "One way to say it", bn: "এভাবে বলা যায়" })}</p>
          <p lang="en">{one.model}</p>
          <p className="mt-4">
            {pick(lang, {
              en: "Hear yourself. Would a stranger know the word, and did you leave out the forbidden ones?",
              bn: "নিজেরটা শুনুন। অচেনা কেউ কি শব্দটা বুঝতেন, আর নিষেধ করা শব্দ কি বাদ ছিল?",
            })}
          </p>
          <div className="mt-2 flex flex-wrap gap-3">
            <button type="button" className="button button-main" onClick={() => judge(true)}>
              {pick(lang, { en: "Yes", bn: "হ্যাঁ" })}
            </button>
            <button type="button" className="button button-plain" onClick={() => judge(false)}>
              {pick(lang, { en: "Not yet", bn: "এখনও না" })}
            </button>
          </div>
        </div>
      ) : talking ? (
        <div className="mt-6">
          <Clock left={left} level={recorder.level} />
          <button type="button" className="button button-main mt-3 max-sm:w-full" onClick={() => void end()}>
            {pick(lang, { en: "Done", bn: "বলা শেষ" })}
          </button>
        </div>
      ) : (
        <div className="mt-6">
          <button type="button" className="button button-main max-sm:w-full" onClick={() => void begin()}>
            {pick(lang, { en: "Describe it in 30 seconds", bn: "৩০ সেকেন্ডে বোঝান" })}
          </button>
          {refused && <NoMic lang={lang} />}
        </div>
      )}
    </div>
  );
}
