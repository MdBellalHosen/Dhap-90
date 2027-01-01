"use client";

import { useActionState } from "react";

import { FormMessage } from "@/components/form-message";
import { SubmitButton } from "@/components/submit-button";
import { type Lang, pick } from "@/lib/i18n";

import { moveRemainingTo } from "./actions";

export function MoveForm({ lang, today }: { lang: Lang; today: string }) {
  const [state, action] = useActionState(moveRemainingTo, {});
  return (
    <form action={action} className="grid gap-3">
      <div className="flex flex-wrap items-end gap-3">
        <label>
          <span className="mb-1 block font-semibold">{pick(lang, { en: "Carry on from", bn: "আবার শুরু" })}</span>
          <input type="date" name="date" defaultValue={today} min={today} required className="field" />
        </label>
        <SubmitButton className="button button-plain">
          {pick(lang, { en: "Move the days left", bn: "বাকি দিন সরান" })}
        </SubmitButton>
      </div>
      <FormMessage lang={lang} state={state} />
    </form>
  );
}
