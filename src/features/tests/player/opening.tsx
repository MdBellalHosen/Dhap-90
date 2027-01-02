"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import { type Lang, pick } from "@/lib/i18n";

import type { AttemptState, ReceivedState } from "../api";
import { clearLocal } from "./progress";

/** Asks the server for the time and the saved answers first, then shows the test. */
export function Opening({
  id,
  lang,
  after,
  children,
}: {
  id: number;
  lang: Lang;
  /** Where a sitting that is already over leads. */
  after: string;
  children: (first: ReceivedState) => React.ReactNode;
}) {
  const router = useRouter();
  const [state, setState] = useState<ReceivedState | "failed" | null>(null);
  const [round, setRound] = useState(0);

  useEffect(() => {
    let stopped = false;
    (async () => {
      try {
        const asked = Date.now();
        const response = await fetch(`/api/attempts/${id}`, { cache: "no-store" });
        if (response.status === 401) return router.replace("/login");
        if (!response.ok) throw new Error(String(response.status));
        const next = (await response.json()) as AttemptState;
        if (stopped) return;
        if (next.submitted) {
          clearLocal(id);
          return router.replace(after);
        }
        setState({ ...next, received: (asked + Date.now()) / 2 });
      } catch {
        if (!stopped) setState("failed");
      }
    })();
    return () => {
      stopped = true;
    };
  }, [id, after, round, router]);

  if (state === null) {
    return <p className="p-6">{pick(lang, { en: "Opening the test", bn: "Test খোলা হচ্ছে" })}</p>;
  }
  if (state === "failed") {
    return (
      <div className="p-6">
        <p role="alert" className="mb-4">
          {pick(lang, {
            en: "The test did not open. Your saved answers are safe. Check your connection and try again.",
            bn: "Test খোলেনি। Save করা উত্তর ঠিক আছে। Internet দেখে আবার চেষ্টা করুন।",
          })}
        </p>
        <button
          type="button"
          className="button button-main"
          onClick={() => {
            setState(null);
            setRound((n) => n + 1);
          }}
        >
          {pick(lang, { en: "Try again", bn: "আবার চেষ্টা করুন" })}
        </button>
      </div>
    );
  }
  return children(state);
}
