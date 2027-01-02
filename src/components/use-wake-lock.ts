"use client";

import { useEffect } from "react";

/** A phone that goes dark stops the recording and the sound. Browsers without this simply go on as before. */
export function useWakeLock(on: boolean) {
  useEffect(() => {
    if (!on || !("wakeLock" in navigator)) return;
    let lock: WakeLockSentinel | null = null;
    let ended = false;
    const ask = async () => {
      if (document.visibilityState !== "visible") return;
      try {
        lock = await navigator.wakeLock.request("screen");
        if (ended) void lock.release();
      } catch {
        // Low battery, or not allowed here.
      }
    };
    void ask();
    // The lock is lost whenever the learner leaves the page for a moment.
    document.addEventListener("visibilitychange", ask);
    return () => {
      ended = true;
      document.removeEventListener("visibilitychange", ask);
      void lock?.release();
    };
  }, [on]);
}
