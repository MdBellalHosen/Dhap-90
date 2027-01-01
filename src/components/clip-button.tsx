"use client";

import { useEffect, useRef, useState } from "react";

type Playing = { stop: () => void };
/** Only one recording speaks at a time. */
let current: Playing | null = null;

/** Plays one piece of a recording file. */
export function useClip(audio: string | null, clip: readonly [number, number] | undefined) {
  const element = useRef<HTMLAudioElement | null>(null);
  const [state, setState] = useState<"idle" | "playing" | "failed">("idle");

  const stop = () => {
    element.current?.pause();
    setState("idle");
  };

  useEffect(() => () => element.current?.pause(), []);

  async function play(speed = 1) {
    if (!audio || !clip) return;
    current?.stop();
    const player = (element.current ??= new Audio(`/audio/${audio}.mp3`));
    current = { stop };
    player.playbackRate = speed;
    player.ontimeupdate = () => {
      // A little before the next word begins.
      if (player.currentTime >= clip[1] + 0.05) stop();
    };
    player.onended = stop;
    try {
      setState("playing");
      if (player.readyState === 0) {
        await new Promise<void>((resolve, reject) => {
          player.onloadedmetadata = () => resolve();
          player.onerror = () => reject(new Error("audio"));
          player.load();
        });
      }
      player.currentTime = clip[0];
      await player.play();
    } catch (error) {
      // Pressing another button stops this one: that is no failure.
      if (error instanceof DOMException && error.name === "AbortError") return;
      element.current = null;
      setState("failed");
    }
  }

  return { play, stop, state };
}

export function SpeakerIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5 fill-none stroke-current stroke-2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 9v6h4l5 4V5L8 9zM16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11" />
    </svg>
  );
}

/** A round button beside a word. */
export function ClipButton({
  audio,
  clip,
  label,
}: {
  audio: string | null;
  clip: readonly [number, number] | null;
  label: string;
}) {
  const { play, state } = useClip(audio, clip ?? undefined);
  if (!audio || !clip) return null;
  return (
    <button
      type="button"
      onClick={() => play()}
      aria-label={label}
      className={`inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-line bg-sheet text-petrol ${state === "playing" ? "border-petrol" : ""} ${state === "failed" ? "text-brick" : ""}`}
    >
      <SpeakerIcon />
    </button>
  );
}
