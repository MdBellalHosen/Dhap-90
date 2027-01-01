"use client";

import { useState } from "react";

import { Bi } from "@/components/bi";
import { AskButton } from "@/features/chat/ask-button";
import { wordsOf } from "@/features/scoring/rules";
import { type Lang, pick, type Text } from "@/lib/i18n";

import { checkOverview } from "./overview";
import { SaveNote } from "./save-note";

/** Write the overview first, then see what it should say. */
export function OverviewWriter({ lang, id, overview, data }: { lang: Lang; id: string; overview: Text; data: string }) {
  const [text, setText] = useState("");
  const [shown, setShown] = useState(false);
  const checks = checkOverview(text);
  const enough = wordsOf(text).length >= 12;

  return (
    <div className="grid max-w-2xl gap-5">
      <label className="grid gap-1">
        <span className="text-xl font-bold">{pick(lang, { en: "Your overview, in one or two sentences", bn: "আপনার overview, এক বা দুই sentence-এ" })}</span>
        <textarea
          value={text}
          onChange={(event) => setText(event.target.value)}
          readOnly={shown}
          rows={4}
          maxLength={800}
          lang="en"
          spellCheck={false}
          placeholder="Overall, ..."
          className="field"
        />
      </label>
      {!shown && (
        <div>
          <button type="button" className="button button-main" disabled={!enough} onClick={() => setShown(true)}>
            {pick(lang, { en: "Compare", bn: "মেলান" })}
          </button>
          {!enough && (
            <p className="mt-2 text-soft">{pick(lang, { en: "Write at least 12 words.", bn: "কমপক্ষে ১২টা শব্দ লিখুন।" })}</p>
          )}
        </div>
      )}
      {shown && (
        <>
          <ul className="grid gap-2">
            {checks.map((check) => (
              <li key={check.text.en} className="flex gap-3">
                <span aria-hidden="true" className={`font-bold ${check.ok ? "text-petrol" : "text-brick"}`}>
                  {check.ok ? "✓" : "✗"}
                </span>
                <span>
                  <span className="sr-only">{check.ok ? "OK: " : "Not yet: "}</span>
                  <Bi lang={lang} text={check.text} />
                </span>
              </li>
            ))}
          </ul>
          <div className="border-l-4 border-petrol pl-4">
            <p className="text-soft">{pick(lang, { en: "What it should say:", bn: "যা থাকা উচিত:" })}</p>
            <p>
              <Bi lang={lang} text={overview} />
            </p>
          </div>
          <SaveNote lang={lang} result={{ kind: "chart", key: id, score: checks.filter((check) => check.ok).length, total: checks.length }} />
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <AskButton
              lang={lang}
              label={{ en: "Ask the AI about my overview", bn: "আমার overview নিয়ে AI-কে জিজ্ঞেস করুন" }}
              text={pick(lang === "both" ? "bn" : lang, {
                en: `Is this a good Task 1 overview?\n${text.trim()}\n\nThe picture:\n${data}`,
                bn: `এটা কি Task 1-এর ভালো overview?\n${text.trim()}\n\nছবির তথ্য:\n${data}`,
              })}
            />
            <button
              type="button"
              className="link min-h-9"
              onClick={() => {
                setShown(false);
                setText("");
              }}
            >
              {pick(lang, { en: "Try again", bn: "আবার চেষ্টা করুন" })}
            </button>
          </div>
        </>
      )}
    </div>
  );
}
