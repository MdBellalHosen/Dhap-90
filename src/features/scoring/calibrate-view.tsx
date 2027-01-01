"use client";

import { useRouter } from "next/navigation";
import { useActionState, useState } from "react";

import { FormMessage } from "@/components/form-message";
import { SubmitButton } from "@/components/submit-button";
import { type Lang, num, pick } from "@/lib/i18n";

import { addEssay } from "./calibration";

/** Scores one essay after the other, so a free plan is not flooded. */
export function MeasureButton({ lang, ids }: { lang: Lang; ids: number[] }) {
  const router = useRouter();
  const [at, setAt] = useState<number | null>(null);
  const [failed, setFailed] = useState(false);

  async function run() {
    setFailed(false);
    for (const [i, id] of ids.entries()) {
      setAt(i + 1);
      const response = await fetch(`/api/calibration/${id}`, { method: "POST" }).catch(() => null);
      if (!response?.ok) {
        setFailed(true);
        break;
      }
    }
    setAt(null);
    router.refresh();
  }

  return (
    <div className="flex flex-wrap items-center gap-4">
      <button type="button" className="button button-main" disabled={at !== null || ids.length === 0} onClick={() => void run()}>
        {pick(lang, { en: "Let the AI score them all", bn: "AI-কে সবগুলো score করতে দিন" })}
      </button>
      <p role="status">
        {at !== null &&
          pick(lang, { en: `Essay ${at} of ${ids.length}. Keep this page open.`, bn: `${num("bn", ids.length)}টার মধ্যে ${num("bn", at)} নম্বর। এই page খোলা রাখুন।` })}
        {failed && (
          <span className="font-semibold text-brick">
            {pick(lang, {
              en: "It stopped: the AI service is busy or not set up. What is done is kept. Try again later.",
              bn: "থেমে গেছে: AI service ব্যস্ত, বা বসানো হয়নি। যা হয়েছে তা আছে। পরে আবার চেষ্টা করুন।",
            })}
          </span>
        )}
      </p>
    </div>
  );
}

export function EssayForm({ lang }: { lang: Lang }) {
  const [state, action] = useActionState(addEssay, {});
  return (
    <form action={action} className="grid max-w-2xl gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1">
          <span className="font-semibold">Task</span>
          <select name="part" defaultValue="2" className="field">
            <option value="2">Task 2</option>
            <option value="1">Task 1</option>
          </select>
        </label>
        <label className="grid gap-1">
          <span className="font-semibold">{pick(lang, { en: "Band from the examiner", bn: "Examiner-এর দেওয়া band" })}</span>
          <input name="known" type="number" min={1} max={9} step={0.5} inputMode="decimal" required className="field" />
        </label>
      </div>
      <label className="grid gap-1">
        <span className="font-semibold">{pick(lang, { en: "The question", bn: "প্রশ্ন" })}</span>
        <textarea name="question" rows={3} required maxLength={2000} className="field" />
      </label>
      <label className="grid gap-1">
        <span className="font-semibold">{pick(lang, { en: "The whole essay, with its mistakes", bn: "পুরো essay, ভুলসহ" })}</span>
        <textarea name="text" rows={10} required maxLength={8000} spellCheck={false} className="field" />
      </label>
      <div className="flex flex-wrap items-center gap-4">
        <SubmitButton className="button button-plain">{pick(lang, { en: "Add this essay", bn: "এই essay যোগ করুন" })}</SubmitButton>
        <FormMessage lang={lang} state={state} />
      </div>
    </form>
  );
}
