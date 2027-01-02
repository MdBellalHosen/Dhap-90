"use client";

import { useEffect, useEffectEvent, useState } from "react";

import type { Take } from "@/components/use-recorder";
import { clock } from "@/features/tests/timing";
import { type Lang, pick } from "@/lib/i18n";

/** Plays one recording of the learner. It stays in this page and is gone when they leave. */
export function TakePlayer({ take, label }: { take: Take; label: string }) {
  const [url, setUrl] = useState<string | null>(null);
  useEffect(() => {
    const made = URL.createObjectURL(take.blob);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the address exists only in the browser, and has to be given back
    setUrl(made);
    return () => URL.revokeObjectURL(made);
  }, [take]);
  return url && <audio controls src={url} aria-label={label} className="h-11 w-full max-w-md" />;
}

export function NoMic({ lang }: { lang: Lang }) {
  return (
    <p role="alert" className="mt-4 max-w-prose border-l-4 border-wrong pl-3">
      {pick(lang, {
        en: "There is no microphone. Tap the sign beside the address of this site, allow the microphone, and start again.",
        bn: "Microphone পাওয়া যায়নি। Site-এর ঠিকানার পাশের চিহ্নে চেপে microphone-এর অনুমতি দিন, তারপর আবার শুরু করুন।",
      })}
    </p>
  );
}

/** Counts down and calls `onEnd` once. Give it a new key for a new run. */
export function useCountdown(seconds: number, running: boolean, onEnd: () => void): number {
  const [left, setLeft] = useState(seconds);
  const end = useEffectEvent(onEnd);
  useEffect(() => {
    if (!running) return;
    const began = performance.now();
    const timer = window.setInterval(() => {
      const now = Math.max(0, seconds - (performance.now() - began) / 1000);
      setLeft(now);
      if (now === 0) {
        window.clearInterval(timer);
        end();
      }
    }, 200);
    return () => {
      window.clearInterval(timer);
      // Ready for the next run.
      setLeft(seconds);
    };
  }, [seconds, running]);
  return left;
}

export function Clock({ left, level }: { left: number; level?: number }) {
  return (
    <div className="flex items-center gap-4">
      <span role="timer" className="font-wide text-5xl tabular-nums">
        {clock(Math.ceil(left))}
      </span>
      {level !== undefined && (
        <span aria-hidden="true" className="h-3 w-32 bg-line">
          <span className="block h-full bg-brand" style={{ width: `${Math.round(level * 100)}%` }} />
        </span>
      )}
    </div>
  );
}

/** How much of the time there was a voice. */
export const shareOf = (take: Take) => (take.seconds > 0 ? Math.min(100, Math.round((take.spoken / take.seconds) * 100)) : 0);
