"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import type { Take } from "@/components/use-recorder";

const RETRY_EVERY = 4_000;

/** Sends each answer as soon as it is recorded, and again until it has arrived. */
export function useUploads(id: number) {
  const waiting = useRef(new Map<number, Take>());
  const busy = useRef(false);
  const [left, setLeft] = useState(0);
  const [failing, setFailing] = useState<"no" | "offline" | "signed_out" | "too_big">("no");

  const send = useCallback(async () => {
    if (busy.current) return;
    busy.current = true;
    try {
      for (const [no, take] of waiting.current) {
        const response = await fetch(`/api/attempts/${id}/recordings/${no}`, {
          method: "PUT",
          headers: {
            "content-type": take.blob.type || "audio/webm",
            "x-seconds": take.seconds.toFixed(1),
            "x-pauses": String(take.pauses),
          },
          body: take.blob,
        });
        // An answer that the server will never take must not stop the ones after it.
        if (!response.ok && response.status !== 413 && response.status !== 400) {
          setFailing(response.status === 401 ? "signed_out" : "offline");
          return;
        }
        setFailing(response.ok ? "no" : "too_big");
        waiting.current.delete(no);
        setLeft(waiting.current.size);
      }
    } catch {
      setFailing("offline");
    } finally {
      busy.current = false;
    }
  }, [id]);

  useEffect(() => {
    const timer = window.setInterval(() => waiting.current.size > 0 && void send(), RETRY_EVERY);
    const leaving = (event: BeforeUnloadEvent) => {
      if (waiting.current.size > 0) event.preventDefault();
    };
    window.addEventListener("beforeunload", leaving);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener("beforeunload", leaving);
    };
  }, [send]);

  const add = useCallback(
    (no: number, take: Take) => {
      waiting.current.set(no, take);
      setLeft(waiting.current.size);
      void send();
    },
    [send],
  );

  return { add, left, failing };
}
