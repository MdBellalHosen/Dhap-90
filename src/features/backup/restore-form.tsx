"use client";

import { useRef, useState } from "react";

import { type Lang, num, pick, type Text } from "@/lib/i18n";

import { isBackup, type Summary, summaryOf } from "./file";
import { compress, saveBackup } from "./save";

type State =
  | { at: "start"; error?: Text }
  | { at: "look"; text: string; summary: Summary }
  | { at: "busy" }
  | { at: "done"; left: number };

const ERRORS: Record<string, Text> = {
  not_a_backup: { en: "This is not a backup of this app.", bn: "এটা এই app-এর backup নয়।" },
  too_new: {
    en: "This backup comes from a newer version of the app. Update the app first.",
    bn: "এই backup app-এর নতুন version-এর। আগে app update করুন।",
  },
  not_restored: {
    en: "The file could not be read to the end, so nothing was changed.",
    bn: "File-টা পুরো পড়া যায়নি, তাই কিছুই বদলায়নি।",
  },
  signed_out: { en: "You are signed out. Sign in and try again.", bn: "আপনি sign out হয়ে গেছেন। Sign in করে আবার চেষ্টা করুন।" },
  no_copy: {
    en: "A copy of what you have now could not be saved, so nothing was changed. Try again.",
    bn: "এখনকার data-র copy নামানো যায়নি, তাই কিছু বদলানো হয়নি। আবার চেষ্টা করুন।",
  },
  offline: {
    en: "The app did not answer. Look at your progress before you try again: it may have worked.",
    bn: "App সাড়া দেয়নি। আবার চেষ্টার আগে progress দেখে নিন, কাজটা হয়েও থাকতে পারে।",
  },
};

const day = (made: string, lang: "en" | "bn") =>
  new Intl.DateTimeFormat(lang === "en" ? "en-GB" : "bn-BD", { dateStyle: "long", timeStyle: "short" }).format(new Date(made));

/** Puts a saved file in the place of everything that is there now. Shows what is in it first. */
export function RestoreForm({ lang, today }: { lang: Lang; today: string }) {
  const [state, setState] = useState<State>({ at: "start" });
  const input = useRef<HTMLInputElement>(null);

  async function look(file: File | undefined) {
    if (!file) return;
    try {
      const text = await file.text();
      const content: unknown = JSON.parse(text);
      setState(isBackup(content) ? { at: "look", text, summary: summaryOf(content) } : { at: "start", error: ERRORS.not_a_backup });
    } catch {
      setState({ at: "start", error: ERRORS.not_a_backup });
    }
    if (input.current) input.current.value = "";
  }

  async function restore(text: string) {
    setState({ at: "busy" });
    if (!(await saveBackup(today))) return setState({ at: "start", error: ERRORS.no_copy });
    try {
      const response = await fetch("/api/backup", {
        method: "POST",
        headers: { "content-type": "application/gzip" },
        body: await compress(text),
      });
      const answer: { left?: number; error?: string } = await response.json();
      if (response.ok) setState({ at: "done", left: answer.left ?? 0 });
      else setState({ at: "start", error: ERRORS[answer.error ?? ""] ?? ERRORS.not_restored });
    } catch {
      setState({ at: "start", error: ERRORS.offline });
    }
  }

  if (state.at === "done") {
    return (
      <div role="status">
        <p className="font-semibold">{pick(lang, { en: "Your backup is back.", bn: "Backup ফিরে এসেছে।" })}</p>
        {state.left > 0 && (
          <p className="mt-1">
            {pick(lang, {
              en: `${state.left} entries belong to tests or words that are no longer in the app, and were left out.`,
              bn: `${num("bn", state.left)}টা entry এমন test বা শব্দের, যা app-এ আর নেই। সেগুলো বাদ গেছে।`,
            })}
          </p>
        )}
        {/* A full load, so that nothing on the page is left from before. */}
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <a href="/" className="button button-main mt-4">
          {pick(lang, { en: "Open Today", bn: "আজকের পাতা খুলুন" })}
        </a>
      </div>
    );
  }

  if (state.at === "look") {
    const { summary } = state;
    return (
      <div className="rounded-xl border-2 border-wrong bg-sheet p-5">
        <h3 className="text-lg font-bold">
          {pick(lang, { en: `Backup of ${day(summary.made, "en")}`, bn: `${day(summary.made, "bn")}-এর backup` })}
        </h3>
        <p className="mt-1">
          {pick(lang, {
            en: `${summary.days} days finished, ${summary.tests} tests and drills, ${summary.essays} pieces of writing and speaking, ${summary.words} words in review.`,
            bn: `${num("bn", summary.days)} দিন শেষ, ${num("bn", summary.tests)}টা test ও drill, ${num("bn", summary.essays)}টা লেখা ও বলা, review-তে ${num("bn", summary.words)}টা শব্দ।`,
          })}
        </p>
        <p className="mt-3 font-semibold">
          {pick(lang, {
            en: "It replaces everything you have now. A copy of today's state is saved on your device first.",
            bn: "এখন যা আছে সবকিছুর জায়গায় এটা বসবে। তার আগে আজকের অবস্থার একটা copy আপনার device-এ নামবে।",
          })}
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <button type="button" className="button button-main" onClick={() => restore(state.text)}>
            {pick(lang, { en: "Replace everything", bn: "সব বদলে দিন" })}
          </button>
          <button type="button" className="button button-plain" onClick={() => setState({ at: "start" })}>
            {pick(lang, { en: "Keep what I have", bn: "যা আছে থাক" })}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <label className="grid gap-1.5">
        <span className="font-semibold">{pick(lang, { en: "Bring back a backup", bn: "Backup ফিরিয়ে আনুন" })}</span>
        <input
          ref={input}
          type="file"
          accept="application/json,.json"
          disabled={state.at === "busy"}
          onChange={(event) => look(event.target.files?.[0])}
          className="w-full min-w-0 file:mr-4 file:min-h-11 file:cursor-pointer file:rounded-lg file:border file:border-line file:bg-sheet file:px-4 file:font-semibold file:text-ink"
        />
      </label>
      <p role="status" className="mt-2">
        {state.at === "busy" && pick(lang, { en: "Putting it back. Keep this page open...", bn: "ফেরত আনা হচ্ছে। পাতাটা খোলা রাখুন..." })}
        {state.at === "start" && state.error && <span className="text-wrong">{pick(lang, state.error)}</span>}
      </p>
    </div>
  );
}
