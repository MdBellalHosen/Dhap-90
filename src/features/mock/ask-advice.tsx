"use client";

import { useRouter } from "next/navigation";
import { useEffect, useEffectEvent, useRef, useState, useTransition } from "react";

import { type Lang, pick, type Text } from "@/lib/i18n";

const WHY: Record<string, Text> = {
  no_key: {
    en: "No AI service is set up yet, so the list below was made by counting. Add a free key as the README says.",
    bn: "এখনও কোনো AI service বসানো হয়নি, তাই নিচের তালিকা গুনে বানানো। README দেখে একটা free key বসান।",
  },
  refused: {
    en: "The AI services refused the request. Open “AI and changes” and press “Test the keys”. The list below was made by counting.",
    bn: "AI service-গুলো অনুরোধ মানেনি। “AI ও পরিবর্তন” খুলে “Key-গুলো পরীক্ষা করুন” চাপুন। নিচের তালিকা গুনে বানানো।",
  },
  other: {
    en: "The AI did not answer this time. The list below was made by counting, and is right without it.",
    bn: "এবার AI উত্তর দেয়নি। নিচের তালিকা গুনে বানানো, AI ছাড়াও এটা ঠিক।",
  },
};

/** Asks for the advice once the scores are in. Until then, and without an AI, the counted list stands. */
export function AskAdvice({ id, lang, again }: { id: number; lang: Lang; /** There is advice, but from before the last score. */ again: boolean }) {
  const router = useRouter();
  const [busy, setBusy] = useState(true);
  const [why, setWhy] = useState<string | null>(null);
  const [refreshing, startTransition] = useTransition();
  const asked = useRef(false);

  async function ask() {
    setBusy(true);
    setWhy(null);
    try {
      const response = await fetch(`/api/mock/${id}/advice`, { method: "POST" });
      const result = (await response.json()) as { state?: string; reason?: string };
      if (result.state === "done") startTransition(() => router.refresh());
      else setWhy(result.reason ?? "other");
    } catch {
      setWhy("other");
    } finally {
      setBusy(false);
    }
  }
  const first = useEffectEvent(() => void ask());
  useEffect(() => {
    if (asked.current) return;
    asked.current = true;
    first();
  }, []);

  return (
    <div className="mt-3">
      <p role="status" className="max-w-prose">
        {busy || refreshing
          ? again
            ? pick(lang, { en: "Something has changed. The AI is writing new advice.", bn: "কিছু বদলেছে। AI নতুন পরামর্শ লিখছে।" })
            : pick(lang, { en: "The AI teacher is looking at your whole test. About half a minute.", bn: "AI শিক্ষক আপনার পুরো test দেখছে। আধ মিনিটের মতো লাগবে।" })
          : why && pick(lang, WHY[why] ?? WHY.other!)}
      </p>
      {why && !busy && (
        <button type="button" className="button button-plain mt-3" onClick={() => void ask()}>
          {pick(lang, { en: "Ask the AI again", bn: "AI-কে আবার জিজ্ঞেস করুন" })}
        </button>
      )}
    </div>
  );
}
