"use client";

import { useCallback, useEffect, useRef } from "react";

type Voice = Pick<SpeechSynthesisVoice, "lang" | "name" | "localService">;

/** The examiner sounds British when the device has such a voice. Newer voices say so in their names. */
export function bestVoice<V extends Voice>(voices: V[]): V | null {
  const rank = (voice: V) => {
    const lang = voice.lang.replace("_", "-").toLowerCase();
    return (
      (lang === "en-gb" ? 8 : lang === "en-au" || lang === "en-nz" || lang === "en-ie" ? 6 : lang === "en-us" ? 4 : 2) +
      (/natural|neural|premium|enhanced|google|siri/i.test(voice.name) ? 1 : 0)
    );
  };
  const english = voices.filter((voice) => /^en\b/i.test(voice.lang.replace("_", "-")));
  return [...english].sort((a, b) => rank(b) - rank(a))[0] ?? null;
}

/** Slower than people talk, and a little more: then something has gone wrong. */
const longest = (text: string) => 4_000 + text.split(/\s+/).length * 900;

/** Reads a text aloud with the voice of the device. It costs nothing and needs no service. */
export function useSpeech() {
  // Chrome forgets an utterance that nobody holds, and then never says that it has ended.
  const current = useRef<SpeechSynthesisUtterance | null>(null);

  const hush = useCallback(() => {
    current.current = null;
    if (typeof speechSynthesis !== "undefined") speechSynthesis.cancel();
  }, []);

  useEffect(() => {
    // Asking once makes the browser load its voices.
    if (typeof speechSynthesis !== "undefined") speechSynthesis.getVoices();
    return hush;
  }, [hush]);

  /** True when it was spoken to the end. False when this device has no English voice, or stays silent. */
  const say = useCallback(
    (text: string): Promise<boolean> =>
      new Promise((resolve) => {
        if (typeof speechSynthesis === "undefined") return resolve(false);
        hush();
        const one = new SpeechSynthesisUtterance(text);
        const voice = bestVoice(speechSynthesis.getVoices());
        if (voice) one.voice = voice;
        one.lang = voice?.lang ?? "en-GB";
        one.rate = 0.95;
        let begun = false;
        const end = (heard: boolean) => {
          window.clearTimeout(silent);
          window.clearTimeout(late);
          one.onstart = one.onend = one.onerror = null;
          resolve(heard);
        };
        const silent = window.setTimeout(() => {
          if (begun) return;
          hush();
          end(false);
        }, 3_000);
        const late = window.setTimeout(() => {
          hush();
          end(begun);
        }, longest(text));
        one.onstart = () => {
          begun = true;
        };
        one.onend = () => end(begun);
        one.onerror = () => end(false);
        current.current = one;
        speechSynthesis.speak(one);
      }),
    [hush],
  );

  return { say, hush };
}
