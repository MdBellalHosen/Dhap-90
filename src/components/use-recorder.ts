"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export type Take = { blob: Blob; seconds: number } & Voice;

/** What the loudness of a recording says. All in seconds, but for the pauses. */
export type Voice = {
  /** Silences of a second or more between the first and the last word. */
  pauses: number;
  /** The longest of all silences between the first and the last word. */
  longest: number;
  /** Time with a voice in it. A breath is part of speaking, a stop is not. */
  spoken: number;
  /** Silence before the first word. */
  start: number;
  /** Silence after the last one. */
  end: number;
};

/** Small enough for a long answer, good enough for every sound of a voice. */
const BITS = 32_000;
const QUIET_SECONDS = 1;
const BREATH_SECONDS = 0.35;
const NOTHING: Voice = { pauses: 0, longest: 0, spoken: 0, start: 0, end: 0 };

/** Null when the browser cannot read the sound. */
async function listenTo(blob: Blob): Promise<Voice | null> {
  try {
    // The sample rate does not matter here, and a low one is quick.
    const context = new OfflineAudioContext(1, 1, 8000);
    const buffer = await context.decodeAudioData(await blob.arrayBuffer());
    const samples = buffer.getChannelData(0);
    const size = Math.round(buffer.sampleRate / 20);
    const loud: number[] = [];
    for (let i = 0; i + size <= samples.length; i += size) {
      let sum = 0;
      for (let j = i; j < i + size; j++) sum += samples[j]! ** 2;
      loud.push(Math.sqrt(sum / size));
    }
    return voiceIn(loud, 20);
  } catch {
    return null;
  }
}

/** `loud` is the loudness of each window, `perSecond` how many windows make a second. */
export function voiceIn(loud: number[], perSecond: number): Voice {
  const sorted = [...loud].sort((a, b) => a - b);
  const floor = sorted[Math.floor(sorted.length * 0.1)] ?? 0;
  const voice = sorted[Math.floor(sorted.length * 0.9)] ?? 0;
  if (voice < 0.005) return NOTHING;
  const limit = floor + (voice - floor) * 0.15;
  const from = loud.findIndex((value) => value > limit);
  const to = loud.findLastIndex((value) => value > limit);
  let pauses = 0;
  let longest = 0;
  let silent = 0;
  let quiet = 0;
  for (let i = from; i <= to; i++) {
    if (loud[i]! > limit) {
      const seconds = quiet / perSecond;
      if (seconds >= QUIET_SECONDS) pauses++;
      if (seconds >= BREATH_SECONDS) silent += seconds;
      longest = Math.max(longest, seconds);
      quiet = 0;
    } else quiet++;
  }
  return { pauses, longest, spoken: (to - from + 1) / perSecond - silent, start: from / perSecond, end: (loud.length - 1 - to) / perSecond };
}

/** Keeps the microphone for a whole sitting, and records one answer at a time. */
export function useRecorder() {
  const stream = useRef<MediaStream | null>(null);
  const machine = useRef<{ recorder: MediaRecorder; began: number } | null>(null);
  const [level, setLevel] = useState(0);
  const meter = useRef<{ stop: () => void } | null>(null);

  const close = useCallback(() => {
    meter.current?.stop();
    meter.current = null;
    stream.current?.getTracks().forEach((track) => track.stop());
    stream.current = null;
  }, []);
  useEffect(() => close, [close]);

  /** Asks for the microphone. False when there is none, or the learner says no. */
  const open = useCallback(async (): Promise<boolean> => {
    if (stream.current?.active) return true;
    try {
      const found = await navigator.mediaDevices.getUserMedia({ audio: true });
      stream.current = found;
      const context = new AudioContext();
      const analyser = context.createAnalyser();
      analyser.fftSize = 1024;
      context.createMediaStreamSource(found).connect(analyser);
      const data = new Float32Array(analyser.fftSize);
      const timer = window.setInterval(() => {
        analyser.getFloatTimeDomainData(data);
        const loud = Math.sqrt(data.reduce((sum, value) => sum + value * value, 0) / data.length);
        setLevel(Math.min(1, loud * 8));
      }, 100);
      meter.current = {
        stop: () => {
          window.clearInterval(timer);
          void context.close();
        },
      };
      return true;
    } catch {
      return false;
    }
  }, []);

  const start = useCallback(() => {
    if (!stream.current) return;
    const recorder = new MediaRecorder(stream.current, { audioBitsPerSecond: BITS });
    recorder.start();
    machine.current = { recorder, began: performance.now() };
  }, []);

  const stop = useCallback(
    () =>
      new Promise<Take | null>((resolve) => {
        const running = machine.current;
        machine.current = null;
        if (!running || running.recorder.state === "inactive") return resolve(null);
        const { recorder, began } = running;
        const seconds = (performance.now() - began) / 1000;
        const pieces: Blob[] = [];
        recorder.ondataavailable = (event) => pieces.push(event.data);
        recorder.onstop = async () => {
          const blob = new Blob(pieces, { type: recorder.mimeType });
          resolve({ blob, seconds, ...((await listenTo(blob)) ?? NOTHING) });
        };
        recorder.stop();
      }),
    [],
  );

  return { open, close, start, stop, level };
}
