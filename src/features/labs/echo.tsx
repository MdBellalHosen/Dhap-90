"use client";

import { useEffect, useState } from "react";

import { useClip } from "@/components/clip-button";
import { useRecorder } from "@/components/use-recorder";
import type { Clip } from "@/features/lessons/types";
import { type Lang, pick } from "@/lib/i18n";

/** Hear it, say it, and hear both. The learner's voice never leaves this page. */
export function Echo({
  lang,
  audio,
  clip,
  onSaid,
}: {
  lang: Lang;
  audio: string;
  clip: Clip;
  onSaid?: () => void;
}) {
  const { play, state } = useClip(audio, clip);
  const recorder = useRecorder();
  const [recording, setRecording] = useState(false);
  const [mine, setMine] = useState<string | null>(null);
  const [refused, setRefused] = useState(false);
  useEffect(
    () => () => {
      if (mine) URL.revokeObjectURL(mine);
    },
    [mine],
  );

  async function toggle() {
    if (recording) {
      setRecording(false);
      const take = await recorder.stop();
      if (!take) return;
      const url = URL.createObjectURL(take.blob);
      setMine(url);
      onSaid?.();
      void new Audio(url).play().catch(() => undefined);
      return;
    }
    const heard = await recorder.open();
    setRefused(!heard);
    if (!heard) return;
    recorder.start();
    setRecording(true);
  }

  return (
    <div>
      <div className="flex flex-wrap gap-3">
        <button type="button" className="button button-plain" disabled={recording} onClick={() => void play()}>
          {pick(lang, { en: "Listen", bn: "শুনুন" })}
        </button>
        <button type="button" className="button button-plain" disabled={recording} onClick={() => void play(0.75)}>
          {pick(lang, { en: "Slowly", bn: "ধীরে" })}
        </button>
        <button type="button" aria-pressed={recording} className={`button ${recording ? "button-main" : "button-plain"}`} onClick={() => void toggle()}>
          {recording
            ? pick(lang, { en: "Stop, and hear yourself", bn: "থামুন, নিজেরটা শুনুন" })
            : pick(lang, { en: "Say it", bn: "এবার বলুন" })}
        </button>
        {mine && !recording && (
          <button type="button" className="button button-plain" onClick={() => void new Audio(mine).play().catch(() => undefined)}>
            {pick(lang, { en: "Hear mine", bn: "আমারটা শুনুন" })}
          </button>
        )}
      </div>
      <p role="status" className="mt-2 text-soft">
        {recording && pick(lang, { en: "Recording. Speak now.", bn: "Record হচ্ছে। এবার বলুন।" })}
        {state === "failed" && pick(lang, { en: "The sound did not load. Check your connection.", bn: "শব্দ খোলেনি। Internet দেখুন।" })}
        {refused &&
          pick(lang, {
            en: "There is no microphone. Allow it for this site, or just say it aloud.",
            bn: "Microphone পাওয়া যায়নি। এই site-কে অনুমতি দিন, বা শুধু জোরে বলুন।",
          })}
      </p>
    </div>
  );
}
