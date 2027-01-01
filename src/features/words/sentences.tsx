"use client";

import Link from "next/link";
import { useState, useTransition } from "react";

import { type Lang, pick, type Text } from "@/lib/i18n";

import { saveSentences } from "./actions";
import { findWord } from "./forms";
import type { QuizWord } from "./quiz";

/** The third kind of practice: the learner uses the words. */
export function OwnSentences({ lang, words, next }: { lang: Lang; words: QuizWord[]; next: { href: string; text: Text } }) {
  const [texts, setTexts] = useState<Record<string, string>>({});
  const [state, setState] = useState<"open" | "saved" | "failed">("open");
  const [pending, startTransition] = useTransition();
  const written = words.filter((word) => texts[word.id]?.trim());

  return (
    <div>
      {words.length > 0 && state !== "saved" && (
        <form
          className="grid gap-4"
          onSubmit={(event) => {
            event.preventDefault();
            startTransition(async () => {
              try {
                await saveSentences(written.map((word) => ({ id: word.id, sentence: texts[word.id]! })));
                setState("saved");
              } catch {
                setState("failed");
              }
            });
          }}
        >
          <div>
            <h3 className="text-xl font-bold">
              {pick(lang, { en: "Use them: one sentence about yourself for each", bn: "কাজে লাগান: প্রতিটা দিয়ে নিজের একটা sentence" })}
            </h3>
            <p className="text-soft">
              {pick(lang, {
                en: "A word you have used yourself stays much longer. You can skip this.",
                bn: "নিজে ব্যবহার করা শব্দ অনেক বেশি দিন মনে থাকে। চাইলে বাদ দিতে পারেন।",
              })}
            </p>
          </div>
          {words.map((word) => {
            const text = texts[word.id] ?? "";
            const missing = text.trim().split(/\s+/).length >= 4 && !findWord(text, word.en);
            return (
              <label key={word.id} className="grid gap-1">
                <span>
                  <strong lang="en">{word.en}</strong>{" "}
                  <span lang="bn" className="text-soft">
                    {word.bn}
                  </span>
                </span>
                <input
                  type="text"
                  lang="en"
                  maxLength={300}
                  value={text}
                  onChange={(event) => setTexts({ ...texts, [word.id]: event.target.value })}
                  className="field"
                />
                {missing && (
                  <span className="text-soft">
                    {pick(lang, { en: `"${word.en}" is not in the sentence yet.`, bn: `Sentence-এ এখনও "${word.en}" নেই।` })}
                  </span>
                )}
              </label>
            );
          })}
          <div>
            <button type="submit" disabled={pending || written.length === 0} className="button button-plain">
              {pick(lang, { en: "Save my sentences", bn: "Sentence save করুন" })}
            </button>
          </div>
          {state === "failed" && (
            <p role="alert" className="font-semibold text-brick">
              {pick(lang, { en: "Not saved. Check your connection and try again.", bn: "Save হয়নি। Internet দেখে আবার চেষ্টা করুন।" })}
            </p>
          )}
        </form>
      )}
      {state === "saved" && (
        <p role="status" className="font-semibold text-petrol">
          {pick(lang, { en: "Saved. You find them beside each word.", bn: "Save হয়েছে। প্রতিটা শব্দের পাশে পাবেন।" })}
        </p>
      )}
      <Link href={next.href} className="button button-main mt-6">
        {pick(lang, next.text)}
      </Link>
    </div>
  );
}
