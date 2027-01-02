"use client";

import { useActionState } from "react";

import { FormMessage } from "@/components/form-message";
import { SubmitButton } from "@/components/submit-button";
import { type Lang, pick } from "@/lib/i18n";

import { markChecked } from "./actions";

export function MarkForm({ lang, id }: { lang: Lang; id: string }) {
  const [state, action] = useActionState(markChecked, {});
  return (
    <form action={action} className="grid max-w-md gap-3">
      <input type="hidden" name="id" value={id} />
      <label className="grid gap-1">
        <span className="font-semibold">{pick(lang, { en: "Checked by", bn: "যিনি মিলিয়েছেন" })}</span>
        <input name="by" required minLength={2} maxLength={80} autoComplete="off" className="field" />
      </label>
      <SubmitButton className="button button-main justify-self-start">
        {pick(lang, { en: "Mark as checked", bn: "মেলানো হয়েছে" })}
      </SubmitButton>
      <FormMessage lang={lang} state={state} />
    </form>
  );
}

export function PrintButton({ lang }: { lang: Lang }) {
  return (
    <button type="button" className="button button-main" onClick={() => window.print()}>
      {pick(lang, { en: "Print, or save as PDF", bn: "Print করুন, বা PDF রাখুন" })}
    </button>
  );
}
