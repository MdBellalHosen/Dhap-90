"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import type { Screen } from "@/features/mock/types";

import type { AttemptState, ReceivedState } from "../api";
import { clearLocal, newest, type Progress, readLocal, writeLocal } from "./progress";

/** A wide window that is used with a finger is a tablet. */
function screenNow(): Screen {
  if (window.innerWidth < 768) return "phone";
  return window.matchMedia("(pointer: coarse)").matches ? "tablet" : "computer";
}

const SAVE_EVERY = 30_000;
const RETRY_EVERY = 5_000;

export type Handing = "no" | "sending" | "waiting" | "signed_out";

/** The answers of one sitting: kept in the browser at once, and on the server every half minute. */
export function useSitting(id: number, first: ReceivedState, onDone: () => void) {
  const [progress, setProgress] = useState<Progress>(() => newest(first, readLocal(id)));
  const [clockState, setClockState] = useState({
    startedAt: first.startedAt,
    deadlineAt: first.deadlineAt,
    // The server's time minus the device's time.
    offset: first.now - first.received,
  });
  const [handing, setHanding] = useState<Handing>("no");
  const [online, setOnline] = useState(true);

  const latest = useRef(progress);
  const saved = useRef(first.revision);
  const done = useRef(false);

  useEffect(() => {
    latest.current = progress;
    if (!done.current) writeLocal(id, progress);
  }, [id, progress]);

  /** Changes that go to the server. */
  const change = useCallback((edit: (current: Progress) => Partial<Progress>) => {
    setProgress((current) => ({ ...current, ...edit(current), revision: current.revision + 1 }));
  }, []);

  /** Flags, highlights and the like, which stay on this device. */
  const keep = useCallback((edit: (current: Progress) => Partial<Progress>) => {
    setProgress((current) => ({ ...current, ...edit(current) }));
  }, []);

  const body = () => {
    const { responses, partSeconds, revision } = latest.current;
    return JSON.stringify({ responses, partSeconds, revision });
  };

  const save = useCallback(
    async (leaving = false) => {
      const { revision } = latest.current;
      if (done.current || revision === saved.current) return;
      try {
        const response = await fetch(`/api/attempts/${id}`, {
          method: "PUT",
          headers: { "content-type": "application/json" },
          body: body(),
          keepalive: leaving,
        });
        setOnline(response.ok);
        if (!response.ok) return;
        const state = (await response.json()) as AttemptState;
        if (state.revision <= revision) {
          saved.current = Math.max(saved.current, revision);
          return;
        }
        // Another tab or device has saved more. Keep its answers, and put this page's on top.
        setProgress((current) => ({
          ...current,
          responses: {
            ...state.responses,
            ...Object.fromEntries(Object.entries(current.responses).filter(([, value]) => value.trim())),
          },
          revision: Math.max(state.revision, current.revision) + 1,
        }));
      } catch {
        setOnline(false);
      }
    },
    [id],
  );

  useEffect(() => {
    const timer = window.setInterval(() => void save(), SAVE_EVERY);
    const leave = () => void save(true);
    const hide = () => document.visibilityState === "hidden" && leave();
    const back = () => void save();
    window.addEventListener("pagehide", leave);
    window.addEventListener("online", back);
    document.addEventListener("visibilitychange", hide);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener("pagehide", leave);
      window.removeEventListener("online", back);
      document.removeEventListener("visibilitychange", hide);
      leave();
    };
  }, [save]);

  const begin = useCallback(async (): Promise<boolean> => {
    try {
      const asked = Date.now();
      const response = await fetch(`/api/attempts/${id}/begin`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ screen: screenNow() }),
      });
      if (!response.ok) return false;
      const state = (await response.json()) as AttemptState;
      const offset = state.now - (asked + Date.now()) / 2;
      setClockState({ startedAt: state.startedAt, deadlineAt: state.deadlineAt, offset });
      return true;
    } catch {
      return false;
    }
  }, [id]);

  /** Hands the test in, and keeps trying while there is no connection. */
  const handIn = useCallback(() => {
    if (done.current) return;
    setHanding((current) => (current === "no" ? "sending" : current));
  }, []);

  useEffect(() => {
    if (handing === "no") return;
    let stopped = false;
    async function send() {
      if (stopped || done.current) return;
      try {
        const response = await fetch(`/api/attempts/${id}/submit`, {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: body(),
        });
        if (response.ok) {
          done.current = true;
          clearLocal(id);
          onDone();
          return;
        }
        if (!stopped) setHanding(response.status === 401 ? "signed_out" : "waiting");
      } catch {
        if (!stopped) setHanding("waiting");
      }
    }
    void send();
    const timer = window.setInterval(() => void send(), RETRY_EVERY);
    return () => {
      stopped = true;
      window.clearInterval(timer);
    };
    // Only the first step from "no" starts the sending: later states are its results.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [handing === "no", id, onDone]);

  const now = useCallback(() => Date.now() + clockState.offset, [clockState.offset]);

  return { progress, change, keep, clock: clockState, now, begin, handing, handIn, online };
}
