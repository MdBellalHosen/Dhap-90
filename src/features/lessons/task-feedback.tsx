"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";

import { Bi } from "@/components/bi";
import { lessonWork } from "@/features/scoring/actions";
import { Corrections, ModelName } from "@/features/scoring/feedback-view";
import type { Work } from "@/features/scoring/queries";
import { type Lang, pick } from "@/lib/i18n";

/** What an AI teacher says about the writing or speaking of a lesson. Only when the learner asks. */
export function TaskFeedback({
  lang,
  lessonId,
  work,
  speaking,
  prepare,
}: {
  lang: Lang;
  lessonId: string;
  work: Work | null;
  speaking: boolean;
  /** Puts the text or the recording on the server. Null: there is nothing to send yet. */
  prepare: (() => Promise<void>) | null;
}) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const [refreshing, startTransition] = useTransition();
  const working = busy || refreshing;

  async function ask() {
    setBusy(true);
    setFailed(false);
    try {
      await prepare!();
      const id = await lessonWork(lessonId);
      if (id) await fetch(`/api/submissions/${id}/score`, { method: "POST" });
      startTransition(() => router.refresh());
    } catch {
      setFailed(true);
    } finally {
      setBusy(false);
    }
  }

  const score = work?.score;
  return (
    <section className="grid gap-4">
      <div>
        <h2 className="text-xl font-bold">{pick(lang, { en: "Feedback from the AI", bn: "AI-এর feedback" })}</h2>
        <p className="mt-1 max-w-prose text-soft">
          <Bi
            lang={lang}
            text={
              speaking
                ? {
                    en: "Your recording is sent to the AI service you set up, only when you press the button.",
                    bn: "বোতাম চাপলে তবেই recording আপনার বসানো AI service-এ পাঠানো হয়।",
                  }
                : {
                    en: "Your text is sent to the AI service you set up, only when you press the button.",
                    bn: "বোতাম চাপলে তবেই লেখাটা আপনার বসানো AI service-এ পাঠানো হয়।",
                  }
            }
          />
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-4">
        <button type="button" className="button button-plain" disabled={!prepare || working} aria-busy={working} onClick={() => void ask()}>
          {score ? pick(lang, { en: "Ask again", bn: "আবার জিজ্ঞেস করুন" }) : pick(lang, { en: "Get feedback", bn: "Feedback নিন" })}
        </button>
        <p role="status">
          {working && pick(lang, { en: "The AI is looking at your work. This can take a minute.", bn: "AI আপনার কাজ দেখছে। এক মিনিট লাগতে পারে।" })}
          {!working && failed && (
            <span className="font-semibold text-brick">
              {pick(lang, { en: "It could not be sent. Check your connection and try again.", bn: "পাঠানো যায়নি। Internet দেখে আবার চেষ্টা করুন।" })}
            </span>
          )}
          {!working && !failed && work?.state === "failed" && work.problem && <span>{pick(lang, work.problem)}</span>}
        </p>
      </div>
      {score && !working && (
        <div className="grid gap-5">
          <p className="text-lg">
            <Bi lang={lang} text={score.feedback.summary} />
          </p>
          {speaking && work.text && (
            <div>
              <h3 className="font-bold">{pick(lang, { en: "What it heard", bn: "যা শুনেছে" })}</h3>
              <p lang="en" className="reading">
                {work.text}
              </p>
            </div>
          )}
          <Corrections lang={lang} list={score.feedback.corrections} />
          <details className="rounded-xl border border-line bg-sheet p-5">
            <summary className="link">{pick(lang, { en: "Your own words, corrected", bn: "আপনার কথাই, ঠিক করা" })}</summary>
            <p lang="en" className="reading mt-3 whitespace-pre-wrap">
              {score.feedback.better[0]?.text}
            </p>
          </details>
          <ModelName lang={lang} score={score} />
        </div>
      )}
    </section>
  );
}
