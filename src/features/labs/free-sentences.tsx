"use client";

import { useState } from "react";

import { AskButton } from "@/features/chat/ask-button";
import { type Lang, pick } from "@/lib/i18n";

/** Sentences to say in one's own words. There are many right answers, so nothing is marked. */
export function FreeSentences({ lang, items }: { lang: Lang; items: { from: string; to: string }[] }) {
  return (
    <ol className="grid gap-8">
      {items.map((item) => (
        <li key={item.from}>
          <Sentence lang={lang} item={item} />
        </li>
      ))}
    </ol>
  );
}

function Sentence({ lang, item }: { lang: Lang; item: { from: string; to: string } }) {
  const [text, setText] = useState("");
  const [shown, setShown] = useState(false);
  const written = text.trim().length > 10;
  return (
    <div className="grid max-w-2xl gap-3">
      <p lang="en" className="text-lg font-semibold">
        {item.from}
      </p>
      <textarea
        value={text}
        onChange={(event) => setText(event.target.value)}
        rows={2}
        maxLength={400}
        lang="en"
        spellCheck={false}
        aria-label={pick(lang, { en: `In other words: ${item.from}`, bn: `অন্যভাবে লিখুন: ${item.from}` })}
        className="field"
      />
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
        <button type="button" className="button button-plain" disabled={!written} onClick={() => setShown(true)}>
          {pick(lang, { en: "Compare", bn: "মেলান" })}
        </button>
        <AskButton
          lang={lang}
          disabled={!written}
          label={{ en: "Ask the AI to check it", bn: "AI-কে দেখতে বলুন" }}
          text={pick(lang === "both" ? "bn" : lang, {
            en: `Is this a good paraphrase? Same meaning, natural English?\nSentence: ${item.from}\nMine: ${text.trim()}`,
            bn: `এই paraphrase-টা কি ঠিক আছে? অর্থ একই আছে তো, আর English স্বাভাবিক?\nমূল: ${item.from}\nআমার: ${text.trim()}`,
          })}
        />
      </div>
      {shown && (
        <p className="border-l-4 border-petrol pl-4">
          <span className="block text-soft">{pick(lang, { en: "One good way:", bn: "একটা ভালো উপায়:" })}</span>
          <span lang="en">{item.to}</span>
        </p>
      )}
    </div>
  );
}
