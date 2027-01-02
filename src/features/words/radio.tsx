"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

import { useWakeLock } from "@/components/use-wake-lock";
import type { Clip } from "@/features/lessons/types";
import { type Lang, num, pick } from "@/lib/i18n";

export type RadioWord = { id: string; en: string; bn: string; example: string; audio: string; clip: Clip };

const THINK = 2200;
const BETWEEN = 900;

/** A voice of the phone that reads Bangla. Many Android phones have one, other devices often do not. */
const banglaVoice = () => ("speechSynthesis" in window ? (window.speechSynthesis.getVoices().find((voice) => voice.lang.toLowerCase().startsWith("bn")) ?? null) : null);
const voicesChange = (change: () => void) => {
  if (!("speechSynthesis" in window)) return () => undefined;
  window.speechSynthesis.addEventListener("voiceschanged", change);
  return () => window.speechSynthesis.removeEventListener("voiceschanged", change);
};

/** Word, silence, meaning, word again, and on to the next, without a hand on the phone. */
export function Radio({ lang, words }: { lang: Lang; words: RadioWord[] }) {
  const [at, setAt] = useState(0);
  const [on, setOn] = useState(false);
  const [shown, setShown] = useState(false);
  const [aloud, setAloud] = useState(true);
  const [failed, setFailed] = useState(false);
  const player = useRef<HTMLAudioElement | null>(null);
  const voice = useSyncExternalStore(voicesChange, banglaVoice, () => null);
  const word = words[at];
  useWakeLock(on);

  useEffect(() => {
    if (!on || !word) return;
    let stopped = false;
    const wait = (ms: number) => new Promise<void>((resolve) => window.setTimeout(resolve, ms));
    const element = (player.current ??= new Audio());

    async function say({ audio, clip }: RadioWord) {
      const url = `/audio/${audio}.mp3`;
      if (!element.src.endsWith(url)) {
        element.src = url;
        await new Promise<void>((resolve, reject) => {
          element.onloadedmetadata = () => resolve();
          element.onerror = () => reject(new Error("audio"));
          element.load();
        });
      }
      element.currentTime = clip[0];
      await element.play();
      while (!stopped && !element.paused && element.currentTime < clip[1] + 0.05) await wait(40);
      element.pause();
    }
    const sayBangla = (text: string) =>
      new Promise<void>((resolve) => {
        const line = new SpeechSynthesisUtterance(text);
        line.voice = voice;
        line.lang = "bn-BD";
        line.onend = () => resolve();
        line.onerror = () => resolve();
        window.speechSynthesis.speak(line);
        // Some phones never say that they have finished.
        window.setTimeout(resolve, 6000);
      });

    (async () => {
      try {
        setShown(false);
        await say(word);
        await wait(THINK);
        if (stopped) return;
        setShown(true);
        if (voice && aloud) await sayBangla(word.bn);
        else await wait(THINK / 2);
        if (stopped) return;
        await say(word);
        await wait(BETWEEN);
        if (!stopped) setAt((now) => (now + 1) % words.length);
      } catch {
        if (stopped) return;
        setFailed(true);
        setOn(false);
      }
    })();
    return () => {
      stopped = true;
      element.pause();
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    };
    // `words` comes from the server and does not change while the page is open.
  }, [on, word, voice, aloud, words.length]);

  if (!word) {
    return <p>{pick(lang, { en: "No recordings for these words yet.", bn: "এই শব্দগুলোর recording এখনও নেই।" })}</p>;
  }

  const go = (step: number) => setAt((at + step + words.length) % words.length);
  return (
    <div>
      <div className="cloth grid min-h-64 place-content-center rounded-lg p-6 text-center">
        <p lang="en" className="text-5xl font-semibold text-balance">
          {word.en}
        </p>
        <p lang="bn" className={`mt-3 text-2xl ${shown || !on ? "" : "invisible"}`}>
          {word.bn}
        </p>
        <p lang="en" className={`mt-3 text-on-cloth-soft ${shown || !on ? "" : "invisible"}`}>
          {word.example}
        </p>
      </div>
      <p className="mt-3 text-center text-soft tabular-nums">
        {num(lang, at + 1)} / {num(lang, words.length)}
      </p>
      <div className="mt-3 grid grid-cols-3 gap-3">
        <button type="button" className="button button-plain" onClick={() => go(-1)}>
          {pick(lang, { en: "Back", bn: "আগের" })}
        </button>
        <button
          type="button"
          aria-pressed={on}
          className="button button-main"
          onClick={() => {
            setFailed(false);
            setOn(!on);
          }}
        >
          {on ? pick(lang, { en: "Pause", bn: "থামান" }) : pick(lang, { en: "Play", bn: "চালান" })}
        </button>
        <button type="button" className="button button-plain" onClick={() => go(1)}>
          {pick(lang, { en: "Next", bn: "পরের" })}
        </button>
      </div>
      {voice && (
        <label className="mt-4 flex min-h-11 items-center gap-3">
          <input type="checkbox" className="size-5 accent-brand" checked={aloud} onChange={(event) => setAloud(event.target.checked)} />
          {pick(lang, { en: "Say the Bangla meaning aloud, in the voice of this phone", bn: "বাংলা অর্থও বলুক, এই phone-এর কণ্ঠে" })}
        </label>
      )}
      <p role="status" className="mt-3 text-soft">
        {failed
          ? pick(lang, { en: "The sound did not load. Check your connection and press Play.", bn: "শব্দ খোলেনি। Internet দেখে আবার চালান চাপুন।" })
          : pick(lang, { en: "Keep this page open: most phones stop the sound when the screen is locked.", bn: "এই পাতা খোলা রাখুন: screen lock হলে বেশির ভাগ phone শব্দ থামিয়ে দেয়।" })}
      </p>
    </div>
  );
}
