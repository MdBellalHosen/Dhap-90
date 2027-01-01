"use client";

import Link from "next/link";
import { useState } from "react";

import { Bi } from "@/components/bi";
import { AskButton } from "@/features/chat/ask-button";
import { markExercise } from "@/features/lessons/marking";
import { type Lang, num, pick } from "@/lib/i18n";

import { SaveNote } from "./save-note";
import type { BanglaSet } from "./types";

/** From a Bangla thought to an English sentence, one step at a time. */
export function BanglaWriter({ lang, set }: { lang: Lang; set: BanglaSet }) {
  const [place, setPlace] = useState(0);
  const [steps, setSteps] = useState(0);
  const [text, setText] = useState("");
  const [checked, setChecked] = useState<boolean | null>(null);
  const [right, setRight] = useState(0);
  const item = set.items[place];

  if (!item) {
    return (
      <div className="mt-6">
        <p className="text-3xl font-bold tabular-nums">
          {num(lang, right)} / {num(lang, set.items.length)}
        </p>
        <SaveNote lang={lang} result={{ kind: "bangla", key: set.id, score: right, total: set.items.length }} />
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/bangla-to-english" className="button button-main">
            {pick(lang, { en: "Choose another set", bn: "আরেকটা set বাছুন" })}
          </Link>
        </div>
      </div>
    );
  }

  const answer = text.trim();
  return (
    <div className="mt-6 grid max-w-2xl gap-6">
      <p className="text-soft">
        {pick(lang, {
          en: `Sentence ${place + 1} of ${set.items.length}`,
          bn: `${num("bn", set.items.length)}টার মধ্যে ${num("bn", place + 1)} নম্বর`,
        })}
      </p>
      <p lang="bn" className="text-2xl font-semibold">
        {item.bn}
      </p>
      <ol className="grid list-decimal gap-2 pl-6">
        {item.steps.slice(0, steps).map((step) => (
          <li key={step.en} className="pl-1">
            <Bi lang={lang} text={step} />
          </li>
        ))}
      </ol>
      {steps < item.steps.length && checked === null && (
        <div>
          <button type="button" className="button button-plain" onClick={() => setSteps(steps + 1)}>
            {steps === 0 ? pick(lang, { en: "Show the first step", bn: "প্রথম ধাপ দেখান" }) : pick(lang, { en: "Next step", bn: "পরের ধাপ" })}
          </button>
        </div>
      )}
      <form
        className="grid gap-3"
        onSubmit={(event) => {
          event.preventDefault();
          if (!answer || checked !== null) return;
          const ok = markExercise({ kind: "fix", accepted: item.accepted }, answer).correct;
          setChecked(ok);
          if (ok) setRight(right + 1);
          setSteps(item.steps.length);
        }}
      >
        <label className="grid gap-1">
          <span className="font-semibold">{pick(lang, { en: "In English", bn: "English-এ" })}</span>
          <input
            value={text}
            readOnly={checked !== null}
            onChange={(event) => setText(event.target.value)}
            maxLength={300}
            lang="en"
            autoComplete="off"
            autoCapitalize="sentences"
            spellCheck={false}
            className="field"
          />
        </label>
        {checked === null && (
          <div>
            <button type="submit" className="button button-main" disabled={!answer}>
              {pick(lang, { en: "Check", bn: "দেখুন" })}
            </button>
          </div>
        )}
      </form>
      <div role="status">
        {checked !== null && (
          <div className="grid gap-3">
            <p className={`text-xl font-bold ${checked ? "text-petrol" : ""}`}>
              {checked
                ? pick(lang, { en: "That is right.", bn: "ঠিক হয়েছে।" })
                : pick(lang, { en: "Compare it with this one.", bn: "এটার সাথে মিলিয়ে দেখুন।" })}
            </p>
            <p lang="en" className="reading">
              {item.accepted[0]}
            </p>
            {!checked && (
              <p className="text-soft">
                {pick(lang, {
                  en: "There is often more than one way. If you think yours is right too, ask.",
                  bn: "অনেক সময় একাধিকভাবে বলা যায়। আপনারটাও ঠিক মনে হলে জিজ্ঞেস করুন।",
                })}
              </p>
            )}
          </div>
        )}
      </div>
      {checked !== null && (
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <button
            type="button"
            className="button button-main"
            onClick={() => {
              setPlace(place + 1);
              setSteps(0);
              setText("");
              setChecked(null);
            }}
          >
            {pick(lang, { en: "Next", bn: "পরেরটা" })}
          </button>
          {!checked && (
            <AskButton
              lang={lang}
              label={{ en: "Ask the AI about mine", bn: "আমারটা নিয়ে AI-কে জিজ্ঞেস করুন" }}
              text={pick(lang === "both" ? "bn" : lang, {
                en: `I wanted to say: ${item.bn}\nI wrote: ${answer}\nIs it right? If not, what is wrong?`,
                bn: `আমি বলতে চেয়েছি: ${item.bn}\nলিখেছি: ${answer}\nএটা কি ঠিক? না হলে কোথায় ভুল?`,
              })}
            />
          )}
        </div>
      )}
    </div>
  );
}

/** The learner's own thought: Bangla first, then English, then a teacher's eye. */
export function OwnThought({ lang }: { lang: Lang }) {
  const [bn, setBn] = useState("");
  const [en, setEn] = useState("");
  const ready = bn.trim().length > 3 && en.trim().length > 3;
  return (
    <div className="grid max-w-2xl gap-4">
      <label className="grid gap-1">
        <span className="font-semibold">{pick(lang, { en: "What you want to say, in Bangla", bn: "কী বলতে চান, বাংলায়" })}</span>
        <textarea value={bn} onChange={(event) => setBn(event.target.value)} rows={3} maxLength={800} lang="bn" className="field" />
      </label>
      <label className="grid gap-1">
        <span className="font-semibold">{pick(lang, { en: "Your English. Short sentences are fine.", bn: "আপনার English। ছোট sentence হলেও চলবে।" })}</span>
        <textarea value={en} onChange={(event) => setEn(event.target.value)} rows={4} maxLength={1200} lang="en" spellCheck={false} className="field" />
      </label>
      <div>
        <AskButton
          lang={lang}
          className="button button-main"
          disabled={!ready}
          label={{ en: "Ask the AI to check it", bn: "AI-কে দেখতে বলুন" }}
          text={pick(lang === "both" ? "bn" : lang, {
            en: `I want to say (Bangla): ${bn.trim()}\nMy English: ${en.trim()}\nShow me my mistakes one by one, and then a natural way to say it.`,
            bn: `আমি বলতে চাই: ${bn.trim()}\nআমার English: ${en.trim()}\nভুলগুলো একটা একটা করে দেখাও, তারপর স্বাভাবিকভাবে কীভাবে বলা যায় দেখাও।`,
          })}
        />
      </div>
    </div>
  );
}
