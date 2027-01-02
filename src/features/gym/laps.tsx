"use client";

import { useState } from "react";

import { type Take, useRecorder } from "@/components/use-recorder";
import { useWakeLock } from "@/components/use-wake-lock";
import { type Lang, num, pick, type Text } from "@/lib/i18n";

import { Clock, NoMic, shareOf, TakePlayer, useCountdown } from "./mic";
import { Finish } from "./shell";

/** Seconds of the three talks. The long one is the one that was studied. */
const LENGTHS = { short: [120, 90, 60], long: [240, 180, 120] } as const;
type Length = keyof typeof LENGTHS;

const THINK = 60;

type Step = { kind: "choose" } | { kind: "think" } | { kind: "ready"; lap: number } | { kind: "talk"; lap: number } | { kind: "done" };

/** One subject, three times, each time with less time. */
export function Laps({ lang, id, task, points, back }: { lang: Lang; id: string; task: Text; points: string[]; back: { href: string; text: Text } }) {
  const recorder = useRecorder();
  const [length, setLength] = useState<Length>("short");
  const [step, setStep] = useState<Step>({ kind: "choose" });
  const [takes, setTakes] = useState<Take[]>([]);
  const [notes, setNotes] = useState("");
  const [refused, setRefused] = useState(false);
  const [round, setRound] = useState(0);
  const lengths = LENGTHS[length];
  const lap = "lap" in step ? step.lap : 0;
  useWakeLock(step.kind === "talk" || step.kind === "think");

  const thinking = useCountdown(THINK, step.kind === "think", () => setStep({ kind: "ready", lap: 0 }));

  async function begin() {
    const heard = await recorder.open();
    setRefused(!heard);
    if (heard) setStep({ kind: "think" });
  }
  function talk() {
    recorder.start();
    setStep({ kind: "talk", lap });
  }
  async function endLap() {
    const take = await recorder.stop();
    if (take) setTakes((old) => [...old, take]);
    if (lap === 2) recorder.close();
    setStep(lap === 2 ? { kind: "done" } : { kind: "ready", lap: lap + 1 });
  }

  const card = (
    <div className="rounded-lg border border-line bg-sheet p-4">
      <p className="text-xl font-semibold">{pick(lang, task)}</p>
      <ul className="mt-2 list-disc pl-5">
        {points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
    </div>
  );

  if (step.kind === "choose") {
    return (
      <div className="max-w-2xl">
        {card}
        <fieldset className="mt-6">
          <legend className="font-semibold">{pick(lang, { en: "How long?", bn: "কতক্ষণ করে?" })}</legend>
          <div className="mt-2 grid gap-2 sm:grid-cols-2">
            {(
              [
                ["short", { en: "2, then 1½, then 1 minute", bn: "২, তারপর দেড়, তারপর ১ মিনিট" }],
                ["long", { en: "4, then 3, then 2 minutes", bn: "৪, তারপর ৩, তারপর ২ মিনিট" }],
              ] as const
            ).map(([value, text]) => (
              <label key={value} className="choice flex cursor-pointer items-center gap-3 has-checked:border-brand has-checked:bg-brand-wash">
                <input type="radio" name="length" className="size-5 accent-brand" checked={length === value} onChange={() => setLength(value)} />
                {pick(lang, text)}
              </label>
            ))}
          </div>
        </fieldset>
        <button type="button" className="button button-main mt-5 max-sm:w-full" onClick={() => void begin()}>
          {pick(lang, { en: "Start with one minute to think", bn: "এক মিনিট ভেবে শুরু করুন" })}
        </button>
        {refused && <NoMic lang={lang} />}
      </div>
    );
  }

  if (step.kind === "think") {
    return (
      <div className="max-w-2xl">
        {card}
        <div className="mt-5">
          <Clock left={thinking} />
        </div>
        <label className="mt-4 block">
          <span className="font-semibold">{pick(lang, { en: "Up to six words as notes", bn: "সর্বোচ্চ ছয়টা শব্দে note" })}</span>
          <textarea rows={3} lang="en" value={notes} onChange={(event) => setNotes(event.target.value)} className="field mt-1 w-full" />
        </label>
        <button type="button" className="button button-plain mt-3" onClick={() => setStep({ kind: "ready", lap: 0 })}>
          {pick(lang, { en: "I am ready", bn: "আমি তৈরি" })}
        </button>
      </div>
    );
  }

  if (step.kind === "ready" || step.kind === "talk") {
    return (
      <div className="max-w-2xl">
        <ol className="flex gap-2" aria-label={pick(lang, { en: "Laps", bn: "চক্কর" })}>
          {lengths.map((seconds, i) => (
            <li
              key={i}
              aria-current={i === lap ? "step" : undefined}
              className={`border-t-4 pt-1 tabular-nums ${i < lap ? "border-correct" : i === lap ? "border-brand font-semibold" : "border-line text-soft"}`}
              style={{ flexGrow: seconds }}
            >
              {num(lang, seconds / 60)} {pick(lang, { en: "min", bn: "মিনিট" })}
            </li>
          ))}
        </ol>
        <div className="mt-5">{card}</div>
        {lap === 0 && notes && (
          <p lang="en" className="mt-3 whitespace-pre-wrap text-soft">
            {notes}
          </p>
        )}
        {step.kind === "ready" ? (
          <>
            <p className="mt-5 max-w-prose">
              {lap === 0
                ? pick(lang, { en: "Say everything you want to say. Do not stop for a word: describe it and go on.", bn: "যা বলতে চান সব বলুন। শব্দের জন্য থামবেন না: বর্ণনা করে এগিয়ে যান।" })
                : pick(lang, {
                    en: "The same subject and the same things, in less time. That it does not change is the whole point. Your notes are gone now.",
                    bn: "একই বিষয়, একই কথা, কম সময়ে। বিষয় না বদলানোটাই আসল। Note আর দেখা যাবে না।",
                  })}
            </p>
            <button type="button" autoFocus className="button button-main mt-4 max-sm:w-full" onClick={talk}>
              {pick(lang, { en: "Start talking", bn: "বলা শুরু করুন" })}
            </button>
          </>
        ) : (
          <Talking key={lap} lang={lang} seconds={lengths[lap]!} level={recorder.level} onEnd={() => void endLap()} />
        )}
      </div>
    );
  }

  // A lap counts when the learner talked for most of its time.
  const full = takes.filter((take, i) => take.seconds >= lengths[i]! * 0.85).length;
  return (
    <Finish
      key={round}
      lang={lang}
      kind="laps"
      practiceKey={id}
      score={full}
      total={3}
      say={{
        en: "Look at the last column: fewer stops and more talking is what this trains. Small studies found it in new subjects too.",
        bn: "শেষ ঘরটা দেখুন: কম থামা আর বেশি বলা, এটাই এই exercise-এর কাজ। ছোট গবেষণায় নতুন বিষয়েও এই উন্নতি দেখা গেছে।",
      }}
      back={back}
      onAgain={() => {
        setTakes([]);
        setNotes("");
        setRound(round + 1);
        setStep({ kind: "choose" });
      }}
    >
      <table className="mt-6 w-full max-w-xl text-left">
        <thead>
          <tr className="border-b border-line">
            <td />
            {takes.map((take, i) => (
              <th key={i} scope="col" className="py-2 text-right font-semibold tabular-nums">
                {num(lang, lengths[i]! / 60)} {pick(lang, { en: "min", bn: "মিনিট" })}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-line tabular-nums">
          {(
            [
              [{ en: "Stops in a minute", bn: "মিনিটে কতবার থামা" }, (take: Take) => num(lang, Math.round((take.pauses / Math.max(1, take.seconds)) * 600) / 10)],
              [{ en: "Longest silence", bn: "সবচেয়ে লম্বা চুপ" }, (take: Take) => `${num(lang, Math.round(take.longest * 10) / 10)} ${pick(lang, { en: "s", bn: "সে." })}`],
              [{ en: "Time with your voice", bn: "কণ্ঠ ছিল কত সময়" }, (take: Take) => `${num(lang, shareOf(take))}%`],
            ] as const
          ).map(([name, value]) => (
            <tr key={name.en}>
              <th scope="row" className="py-2 pr-2 font-normal">
                {pick(lang, name)}
              </th>
              {takes.map((take, i) => (
                <td key={i} className="py-2 text-right font-semibold">
                  {value(take)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <div className="mt-6 grid gap-3">
        {takes.map((take, i) => (
          <TakePlayer key={i} take={take} label={pick(lang, { en: `Lap ${i + 1}`, bn: `চক্কর ${num("bn", i + 1)}` })} />
        ))}
      </div>
      <div className="mt-6 border-l-4 border-accent pl-3">
        <p className="font-semibold">{pick(lang, { en: "Now one mistake", bn: "এবার একটা ভুল" })}</p>
        <p className="max-w-prose">
          {pick(lang, {
            en: "Laps make you fluent, not correct. Hear the last one and listen only for the past tense: is every verb of the story in the past? Say those sentences once more, correctly.",
            bn: "চক্কর কথা সাবলীল করে, শুদ্ধ করে না। শেষটা শুনুন, শুধু past tense-এর জন্য: গল্পের প্রতিটা verb কি past-এ? ভুল sentence-গুলো আরেকবার ঠিক করে বলুন।",
          })}
        </p>
      </div>
    </Finish>
  );
}

function Talking({ lang, seconds, level, onEnd }: { lang: Lang; seconds: number; level: number; onEnd: () => void }) {
  const left = useCountdown(seconds, true, onEnd);
  return (
    <div className="mt-5">
      <Clock left={left} level={level} />
      <p role="status" className="mt-1 text-soft">
        {pick(lang, { en: "Recording. Speak now.", bn: "Record হচ্ছে। এবার বলুন।" })}
      </p>
      <button type="button" className="button button-plain mt-3" onClick={onEnd}>
        {pick(lang, { en: "I have nothing more to say", bn: "আর কিছু বলার নেই" })}
      </button>
    </div>
  );
}
