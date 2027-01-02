"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, useTransition } from "react";

import { type Lang, pick, type Text } from "@/lib/i18n";

const WHY: Record<string, Text> = {
  no_key: {
    en: "No AI service is set up yet. Your talk is saved. Add a free key as the README says, and come back.",
    bn: "এখনও কোনো AI service বসানো হয়নি। কথাগুলো save আছে। README দেখে একটা free key বসিয়ে ফিরে আসুন।",
  },
  refused: {
    en: "The AI services refused the request. Your talk is saved. Open “AI and changes” and press “Test the keys”.",
    bn: "AI service-গুলো অনুরোধ মানেনি। কথাগুলো save আছে। “AI ও পরিবর্তন” খুলে “Key-গুলো পরীক্ষা করুন” চাপুন।",
  },
  other: {
    en: "The feedback did not come this time. Your talk is saved. Try again in a minute.",
    bn: "এবার feedback আসেনি। কথাগুলো save আছে। এক মিনিট পর আবার চেষ্টা করুন।",
  },
};

/** Asks for the feedback by itself, once, as soon as the finished talk is on the screen. */
export function AskFeedback({ id, lang }: { id: number; lang: Lang }) {
  const router = useRouter();
  const [busy, setBusy] = useState(true);
  const [why, setWhy] = useState<string | null>(null);
  const [refreshing, startTransition] = useTransition();
  const asked = useRef(false);

  async function ask() {
    setBusy(true);
    setWhy(null);
    try {
      const response = await fetch(`/api/talks/${id}/feedback`, { method: "POST" });
      const result = (await response.json()) as { state?: string; reason?: string };
      if (result.state === "done") startTransition(() => router.refresh());
      else setWhy(result.reason ?? "other");
    } catch {
      setWhy("other");
    } finally {
      setBusy(false);
    }
  }

  useEffect(() => {
    if (asked.current) return;
    asked.current = true;
    void ask();
    // Once for this talk, whatever else changes on the page.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <section>
      <p role="status" className="text-lg">
        {busy || refreshing
          ? pick(lang, {
              en: "The AI is reading your answers again. The corrections come here in a few seconds.",
              bn: "AI আপনার উত্তরগুলো আবার পড়ছে। কয়েক সেকেন্ডে সংশোধন এখানে আসবে।",
            })
          : why && <span className="font-semibold text-wrong">{pick(lang, WHY[why] ?? WHY.other!)}</span>}
      </p>
      {why && !busy && (
        <button type="button" className="button button-main mt-4" onClick={() => void ask()}>
          {pick(lang, { en: "Get the feedback", bn: "Feedback নিন" })}
        </button>
      )}
    </section>
  );
}
