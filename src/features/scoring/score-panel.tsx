"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState, useTransition } from "react";

import { type Lang, pick, type Text } from "@/lib/i18n";

import type { ScoreState } from "./types";

/** Asks for the score, waits for it, and says what to do when none comes. */
export function ScorePanel({
  lang,
  id,
  state,
  problem,
  ready,
  speaking = false,
  ask = { en: "Get feedback", bn: "Feedback নিন" },
}: {
  lang: Lang;
  id: number;
  state: ScoreState;
  problem: Text | null;
  /** An AI service is set up. */
  ready: boolean;
  speaking?: boolean;
  ask?: Text;
}) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [offline, setOffline] = useState(false);
  const [refreshing, startTransition] = useTransition();
  const asked = useRef(false);

  const score = useCallback(async () => {
    setBusy(true);
    setOffline(false);
    try {
      const response = await fetch(`/api/submissions/${id}/score`, { method: "POST" });
      if (response.status === 401) return router.replace("/login");
      // A server that gave up after its time limit answers without JSON. The page shows what was saved.
      startTransition(() => router.refresh());
    } catch {
      setOffline(true);
    } finally {
      setBusy(false);
    }
  }, [id, router]);

  // A new piece of work is scored without being asked. Once: a failure waits for the learner.
  useEffect(() => {
    if (state !== "pending" || !ready || asked.current) return;
    asked.current = true;
    void Promise.resolve().then(score);
  }, [state, ready, score]);

  // Another tab is at it: look again from time to time.
  useEffect(() => {
    if (state !== "scoring" || busy) return;
    const timer = window.setInterval(() => startTransition(() => router.refresh()), 5_000);
    return () => window.clearInterval(timer);
  }, [state, busy, router]);

  const working = busy || refreshing || state === "scoring";
  return (
    <div className="rounded-xl border border-line bg-sheet p-5">
      <p role="status" className="max-w-prose">
        {working
          ? speaking
            ? pick(lang, {
                en: "The AI is listening to your answers. This can take a minute or two. You may leave this page.",
                bn: "AI আপনার উত্তরগুলো শুনছে। এক-দুই মিনিট লাগতে পারে। এই page ছেড়ে গেলেও চলবে।",
              })
            : pick(lang, {
                en: "The AI is reading your text. This usually takes less than a minute. You may leave this page.",
                bn: "AI আপনার লেখা পড়ছে। সাধারণত এক মিনিটের কম লাগে। এই page ছেড়ে গেলেও চলবে।",
              })
          : offline
            ? pick(lang, {
                en: "There is no connection. Your work is saved. Check the internet and try again.",
                bn: "সংযোগ নেই। আপনার কাজ save আছে। Internet দেখে আবার চেষ্টা করুন।",
              })
            : problem
              ? pick(lang, problem)
              : ready
                ? pick(lang, {
                    en: "An AI can look at your work and show what to correct.",
                    bn: "AI আপনার কাজ দেখে কী ঠিক করতে হবে তা দেখাতে পারে।",
                  })
                : pick(lang, {
                    en: "No AI service is set up yet, so there is no score. Your work is saved. The README shows how to add a free key.",
                    bn: "এখনও কোনো AI service বসানো হয়নি, তাই score নেই। আপনার কাজ save আছে। Free key কীভাবে বসাবেন তা README-তে আছে।",
                  })}
      </p>
      {!working && ready && (
        <button type="button" className="button button-main mt-4" onClick={() => void score()}>
          {state === "failed" || offline ? pick(lang, { en: "Score again", bn: "আবার score করুন" }) : pick(lang, ask)}
        </button>
      )}
    </div>
  );
}
