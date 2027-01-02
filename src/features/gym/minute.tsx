"use client";

import { useState } from "react";

import { useHeld } from "@/components/use-held";
import { type Take, useRecorder } from "@/components/use-recorder";
import { useWakeLock } from "@/components/use-wake-lock";
import { type Lang, num, pick, type Text } from "@/lib/i18n";

import { Clock, NoMic, TakePlayer, useCountdown } from "./mic";
import { Finish } from "./shell";

const SECONDS = 60;
/** Longer than this and a listener notices. */
const TOO_LONG = 2;
/** Seconds with a voice in them, out of sixty. */
const ENOUGH = 35;

/** One minute on any subject, without a silence that a listener would notice. */
export function Minute({ lang, questions: fresh, back }: { lang: Lang; questions: Text[]; back: { href: string; text: Text } }) {
  const recorder = useRecorder();
  const [questions] = useHeld(fresh);
  const [at, setAt] = useState(0);
  const [talking, setTalking] = useState(false);
  const [take, setTake] = useState<Take | null>(null);
  const [refused, setRefused] = useState(false);
  const question = questions[at % questions.length]!;
  useWakeLock(talking);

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

  if (take) {
    // Saying nothing at the beginning or at the end is a silence too.
    const worst = Math.round(Math.max(take.longest, take.start, take.end) * 10) / 10;
    const good = worst <= TOO_LONG && take.spoken >= ENOUGH;
    return (
      <Finish
        key={at}
        lang={lang}
        kind="minute"
        practiceKey="all"
        score={Math.min(SECONDS, Math.round(take.spoken))}
        total={SECONDS}
        say={
          good
            ? { en: "Seconds with your voice in them, and no silence longer than two. Try a harder question now.", bn: "এত সেকেন্ড আপনার কণ্ঠ ছিল, দুই সেকেন্ডের বেশি কোথাও থামেননি। এবার কঠিন একটা প্রশ্ন।" }
            : {
                en: `Seconds with your voice in them. The longest silence was ${worst} seconds. Next time fill it with “I suppose...” or “What I mean is...”.`,
                bn: `এত সেকেন্ড আপনার কণ্ঠ ছিল। সবচেয়ে লম্বা চুপ ${num("bn", worst)} সেকেন্ড। পরের বার সেখানে বলুন “I suppose...” বা “What I mean is...”।`,
              }
        }
        back={back}
        onAgain={() => {
          // The list goes on where it is: only the first one of a visit is chosen by the page.
          setTake(null);
          setAt(at + 1);
        }}
      >
        <div className="mt-5">
          <TakePlayer take={take} label={pick(lang, { en: "Your minute", bn: "আপনার এক মিনিট" })} />
        </div>
      </Finish>
    );
  }

  return (
    <div className="max-w-2xl">
      <p lang="en" className="text-2xl font-semibold">
        {question.en}
      </p>
      <p lang="bn" className="text-soft">
        {question.bn}
      </p>
      <div className="mt-5">
        {talking ? (
          <Clock left={left} level={recorder.level} />
        ) : (
          <div className="flex flex-wrap gap-3">
            <button type="button" className="button button-main" onClick={() => void begin()}>
              {pick(lang, { en: "Talk for one minute", bn: "এক মিনিট বলুন" })}
            </button>
            <button type="button" className="button button-plain" onClick={() => setAt(at + 1)}>
              {pick(lang, { en: "Another question", bn: "অন্য প্রশ্ন" })}
            </button>
          </div>
        )}
        {refused && <NoMic lang={lang} />}
      </div>
    </div>
  );
}
