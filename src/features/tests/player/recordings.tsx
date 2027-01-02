"use client";

import { type RefObject, useCallback, useEffect, useRef, useState } from "react";

import { type Lang, pick } from "@/lib/i18n";

import { clock, recordingAt } from "../timing";

const source = (audio: string) => `/audio/${audio}.mp3`;

export type Loading =
  { state: "loading"; done: number } | { state: "ready"; urls: string[] } | { state: "failed" };

/** Downloads every recording before the clock starts, so a slow connection cannot spoil the test. */
export function useRecordings(files: string[]): { loading: Loading; retry: () => void } {
  const [loading, setLoading] = useState<Loading>({ state: "loading", done: 0 });
  const [round, setRound] = useState(0);
  const list = files.join("|");

  useEffect(() => {
    const stop = new AbortController();
    const urls: string[] = [];
    (async () => {
      try {
        for (const file of list ? list.split("|") : []) {
          const response = await fetch(source(file), { signal: stop.signal });
          if (!response.ok || !response.headers.get("content-type")?.startsWith("audio"))
            throw new Error(file);
          urls.push(URL.createObjectURL(await response.blob()));
          setLoading({ state: "loading", done: urls.length });
        }
        setLoading({ state: "ready", urls });
      } catch {
        if (!stop.signal.aborted) setLoading({ state: "failed" });
      }
    })();
    return () => {
      stop.abort();
      for (const url of urls) URL.revokeObjectURL(url);
    };
  }, [list, round]);

  const retry = useCallback(() => {
    setLoading({ state: "loading", done: 0 });
    setRound((n) => n + 1);
  }, []);
  return { loading, retry };
}

/** How far the recording may drift from the clock before it is moved. */
const DRIFT = 1.5;

/**
 * Plays the recordings against the clock: once, without a pause. After a refresh
 * it picks up where the clock is, as it would in the exam room.
 */
export function useTimedRecording({
  audioRef,
  urls,
  lengths,
  elapsed,
  running,
  onPart,
}: {
  audioRef: RefObject<HTMLAudioElement | null>;
  urls: string[] | null;
  lengths: number[];
  /** Seconds since the clock started, read at the moment of asking. */
  elapsed: () => number;
  running: boolean;
  onPart: (part: number) => void;
}): { blocked: boolean; resume: () => void } {
  const [blocked, setBlocked] = useState(false);
  const part = useRef(-1);

  const follow = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || !urls) return;
    const target = recordingAt(lengths, elapsed());
    if (!target) {
      if (!audio.paused) audio.pause();
      return;
    }
    if (part.current !== target.part) {
      part.current = target.part;
      audio.src = urls[target.part]!;
      audio.currentTime = target.offset;
      onPart(target.part);
    } else if (Math.abs(audio.currentTime - target.offset) > DRIFT && !audio.seeking && !audio.ended) {
      audio.currentTime = target.offset;
    }
    if (audio.paused && !audio.ended) {
      audio.play().then(
        () => setBlocked(false),
        (error: unknown) => {
          // Browsers refuse sound until the page has been touched.
          if (error instanceof DOMException && error.name === "NotAllowedError") setBlocked(true);
        },
      );
    }
  }, [audioRef, urls, lengths, elapsed, onPart]);

  useEffect(() => {
    if (!running) return;
    follow();
    const timer = window.setInterval(follow, 500);
    return () => window.clearInterval(timer);
  }, [running, follow]);

  return { blocked, resume: follow };
}

/** One recording that plays once, used in the placement test. */
export function OnceRecording({
  lang,
  audio,
  seconds,
  played,
  onPlayed,
}: {
  lang: Lang;
  audio: string;
  seconds: number;
  played: number;
  onPlayed: (seconds: number) => void;
}) {
  const player = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const finished = played >= seconds - 1;

  async function play() {
    const element = player.current!;
    setFailed(false);
    try {
      if (element.currentTime < played - DRIFT) element.currentTime = played;
      await element.play();
    } catch {
      setFailed(true);
    }
  }

  return (
    <div className="mb-6 rounded-lg border border-line bg-sheet p-4">
      <audio
        ref={player}
        src={source(audio)}
        preload="auto"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onTimeUpdate={(event) => onPlayed(Math.floor(event.currentTarget.currentTime))}
        onEnded={() => {
          setPlaying(false);
          onPlayed(Math.ceil(seconds));
        }}
      />
      {finished ? (
        <p>{pick(lang, { en: "The recording has finished.", bn: "Recording শেষ।" })}</p>
      ) : playing ? (
        <p role="status">
          {pick(lang, { en: "Playing. You will hear it once.", bn: "চলছে। একবারই শুনবেন।" })}
        </p>
      ) : (
        <div className="flex flex-wrap items-center gap-4">
          <button type="button" className="button button-main" onClick={play}>
            {played > 0
              ? pick(lang, { en: "Continue the recording", bn: "বাকিটা শুনুন" })
              : pick(lang, { en: "Play the recording", bn: "Recording চালান" })}
          </button>
          <p>{pick(lang, { en: "It plays once, without a pause.", bn: "থামা ছাড়া একবারই বাজবে।" })}</p>
        </div>
      )}
      {failed && (
        <p role="alert" className="mt-3 font-semibold text-wrong">
          {pick(lang, {
            en: "The recording did not load. Check your connection and press the button again.",
            bn: "Recording load হয়নি। Internet দেখে বোতামটা আবার চাপুন।",
          })}
        </p>
      )}
      <progress max={seconds} value={played} aria-label="Recording" className="progress mt-3" />
    </div>
  );
}

const SPEEDS = [0.75, 1, 1.25];

/** Pause, go back and change the speed: for practice and for the result page. */
export function PracticeRecording({
  lang,
  audio,
  seconds,
  audioRef,
}: {
  lang: Lang;
  audio: string;
  seconds: number;
  audioRef: RefObject<HTMLAudioElement | null>;
}) {
  const [playing, setPlaying] = useState(false);
  const [at, setAt] = useState(0);
  const [speed, setSpeed] = useState(1);
  const [failed, setFailed] = useState(false);

  function move(to: number) {
    const element = audioRef.current!;
    element.currentTime = Math.min(Math.max(0, to), seconds);
    setAt(element.currentTime);
  }

  return (
    <div className="rounded-lg border border-line bg-sheet p-3">
      <audio
        ref={audioRef}
        src={source(audio)}
        preload="metadata"
        onPlay={(event) => {
          event.currentTarget.playbackRate = speed;
          setPlaying(true);
          setFailed(false);
        }}
        onPause={() => setPlaying(false)}
        onTimeUpdate={(event) => setAt(event.currentTarget.currentTime)}
        onError={() => setFailed(true)}
      />
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          className="button button-main min-w-24"
          onClick={() => {
            const element = audioRef.current!;
            if (element.paused) element.play().catch(() => setFailed(true));
            else element.pause();
          }}
        >
          {playing ? pick(lang, { en: "Pause", bn: "থামান" }) : pick(lang, { en: "Play", bn: "চালান" })}
        </button>
        <button type="button" className="button button-plain px-3" onClick={() => move(at - 5)}>
          {pick(lang, { en: "Back 5 s", bn: "৫ সেকেন্ড পেছনে" })}
        </button>
        <label className="flex items-center gap-2">
          <span>{pick(lang, { en: "Speed", bn: "গতি" })}</span>
          <select
            value={speed}
            onChange={(event) => {
              const next = Number(event.target.value);
              setSpeed(next);
              if (audioRef.current) audioRef.current.playbackRate = next;
            }}
            className="field w-auto"
          >
            {SPEEDS.map((value) => (
              <option key={value} value={value}>
                {value}x
              </option>
            ))}
          </select>
        </label>
        <span className="ml-auto tabular-nums">
          {clock(Math.floor(at))} / {clock(Math.floor(seconds))}
        </span>
      </div>
      <input
        type="range"
        min={0}
        max={Math.floor(seconds)}
        value={Math.floor(at)}
        onChange={(event) => move(Number(event.target.value))}
        aria-label={pick(lang, { en: "Place in the recording", bn: "Recording-এর জায়গা" })}
        aria-valuetext={clock(Math.floor(at))}
        className="slider mt-2"
      />
      {failed && (
        <p role="alert" className="mt-2 font-semibold text-wrong">
          {pick(lang, {
            en: "The recording did not load. Check your connection, then press Play again.",
            bn: "Recording load হয়নি। Internet দেখে আবার চালান।",
          })}
        </p>
      )}
    </div>
  );
}

export function SoundCheck({ volume, onVolume }: { volume: number; onVolume: (volume: number) => void }) {
  const player = useRef<HTMLAudioElement>(null);
  useEffect(() => {
    if (player.current) player.current.volume = volume;
  }, [volume]);
  return (
    <div className="flex flex-wrap items-center gap-4">
      <audio ref={player} src={source("sound-check")} preload="auto" />
      <button
        type="button"
        className="button button-plain"
        onClick={() => {
          const element = player.current!;
          element.currentTime = 0;
          element.play().catch(() => undefined);
        }}
      >
        Play the sound check
      </button>
      <VolumeSlider volume={volume} onVolume={onVolume} />
    </div>
  );
}

export function VolumeSlider({ volume, onVolume }: { volume: number; onVolume: (volume: number) => void }) {
  return (
    <label className="flex items-center gap-2">
      <span>Volume</span>
      <input
        type="range"
        min={0}
        max={1}
        step={0.05}
        value={volume}
        onChange={(event) => onVolume(Number(event.target.value))}
        className="slider w-28"
      />
    </label>
  );
}
