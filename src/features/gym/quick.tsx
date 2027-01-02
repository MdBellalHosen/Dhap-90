"use client";

import { useEffect, useEffectEvent, useState } from "react";

import { useHeld } from "@/components/use-held";
import { useClip } from "@/components/clip-button";
import { type Take, useRecorder } from "@/components/use-recorder";
import { useWakeLock } from "@/components/use-wake-lock";
import { type Lang, num, pick, type Text } from "@/lib/i18n";

import { Clock, NoMic, TakePlayer, useCountdown } from "./mic";
import { Finish, Steps } from "./shell";

export type QuickQuestion = { en: string; bn: string; audio: string | null; clip: readonly [number, number] | null };

const SECONDS = 25;
/** Waiting longer than this before the first word sounds like not knowing. */
const START = 2;
/** An answer with a reason lasts at least this long. */
const LONG = 10;

const isGood = (take: Take) => take.start <= START && take.seconds - take.start >= LONG;

/** The examiner asks, and the answer has to begin at once: answer, reason, example. */
export function Quick({ lang, questions: fresh, back }: { lang: Lang; questions: QuickQuestion[]; back: { href: string; text: Text } }) {
  const recorder = useRecorder();
  const [questions, renew] = useHeld(fresh);
  const [at, setAt] = useState(-1);
  const [takes, setTakes] = useState<Take[]>([]);
  const [refused, setRefused] = useState(false);
  const [round, setRound] = useState(0);
  const question = questions[at];
  useWakeLock(question !== undefined);

  async function begin() {
    const heard = await recorder.open();
    setRefused(!heard);
    if (heard) setAt(0);
  }

  if (at === -1) {
    return (
      <div className="max-w-2xl">
        <p className="max-w-prose">
          {pick(lang, {
            en: `${questions.length} questions. The examiner speaks, then the recording starts by itself. Begin within two seconds: answer, reason, example.`,
            bn: `${num("bn", questions.length)}টা প্রশ্ন। Examiner বলবেন, তারপর নিজে থেকেই record শুরু হবে। দুই সেকেন্ডের মধ্যে শুরু করুন: উত্তর, কারণ, উদাহরণ।`,
          })}
        </p>
        <button type="button" className="button button-main mt-4 max-sm:w-full" onClick={() => void begin()}>
          {pick(lang, { en: "Start", bn: "শুরু" })}
        </button>
        {refused && <NoMic lang={lang} />}
      </div>
    );
  }

  if (!question) {
    return (
      <Finish
        key={round}
        lang={lang}
        kind="quick"
        practiceKey="all"
        score={takes.filter(isGood).length}
        total={questions.length}
        say={{
          en: "Answers that began within two seconds and lasted ten or more. Hear one of them: did the first sentence answer the question?",
          bn: "যে উত্তরগুলো দুই সেকেন্ডের মধ্যে শুরু হয়ে দশ সেকেন্ড বা বেশি চলেছে। একটা শুনে দেখুন: প্রথম sentence-এই কি প্রশ্নের উত্তর ছিল?",
        }}
        back={back}
        onAgain={() => {
          renew();
          setTakes([]);
          setRound(round + 1);
          setAt(-1);
        }}
      >
        <ol className="mt-5 divide-y divide-line border-y border-line">
          {takes.map((take, i) => (
            <li key={i} className="py-3">
              <p lang="en" className="font-semibold">
                {questions[i]!.en}
              </p>
              <p className={isGood(take) ? "text-correct" : "text-wrong"}>
                {pick(lang, {
                  en: `Began after ${Math.round(take.start * 10) / 10} s, lasted ${Math.round(take.seconds - take.start)} s`,
                  bn: `শুরু ${num("bn", Math.round(take.start * 10) / 10)} সে. পর, চলেছে ${num("bn", Math.round(take.seconds - take.start))} সে.`,
                })}
              </p>
              <div className="mt-2">
                <TakePlayer take={take} label={questions[i]!.en} />
              </div>
            </li>
          ))}
        </ol>
      </Finish>
    );
  }

  return (
    <div className="max-w-2xl">
      <Steps lang={lang} at={at} marks={takes.map(isGood)} total={questions.length} />
      <One
        key={`${round}-${at}`}
        lang={lang}
        question={question}
        recorder={recorder}
        onTake={(take) => {
          if (take) setTakes((old) => [...old, take]);
          if (at + 1 === questions.length) recorder.close();
          // Without a recording the question comes again.
          if (take) setAt(at + 1);
          else setAt(-1);
        }}
      />
    </div>
  );
}

function One({
  lang,
  question,
  recorder,
  onTake,
}: {
  lang: Lang;
  question: QuickQuestion;
  recorder: ReturnType<typeof useRecorder>;
  onTake: (take: Take | null) => void;
}) {
  const { play, state } = useClip(question.audio, question.clip ?? undefined);
  const [step, setStep] = useState<"ask" | "answer" | "saving">("ask");

  const answer = useEffectEvent(() => {
    recorder.start();
    setStep("answer");
  });
  const ask = useEffectEvent(() => {
    void play();
    const seconds = question.clip ? question.clip[1] - question.clip[0] + 0.3 : 1.5;
    return window.setTimeout(answer, seconds * 1000);
  });
  useEffect(() => {
    const timer = ask();
    return () => window.clearTimeout(timer);
  }, []);

  async function end() {
    if (step === "saving") return;
    setStep("saving");
    onTake(await recorder.stop());
  }
  const left = useCountdown(SECONDS, step === "answer", () => void end());

  return (
    <div>
      <p lang="en" className="text-2xl font-semibold">
        {question.en}
      </p>
      <p lang="bn" className="text-soft">
        {question.bn}
      </p>
      <div className="mt-5 min-h-28">
        {step === "ask" ? (
          <p role="status" className="text-soft">
            {state === "failed" ? pick(lang, { en: "The sound did not load. Read the question.", bn: "শব্দ খোলেনি। প্রশ্নটা পড়ে নিন।" }) : pick(lang, { en: "The examiner is asking...", bn: "Examiner জিজ্ঞেস করছেন..." })}
          </p>
        ) : (
          <>
            <Clock left={left} level={recorder.level} />
            <button type="button" disabled={step === "saving"} className="button button-main mt-3 max-sm:w-full" onClick={() => void end()}>
              {pick(lang, { en: "Next question", bn: "পরের প্রশ্ন" })}
            </button>
          </>
        )}
      </div>
    </div>
  );
}
