"use client";

import { useActionState } from "react";

import { FormMessage } from "@/components/form-message";
import { SettingsFields } from "@/components/settings-fields";
import { SubmitButton } from "@/components/submit-button";
import type { UserSettings } from "@/features/settings/types";
import { type Lang, pick } from "@/lib/i18n";

import { startPlan } from "./actions";

export function StartForm({ lang, today, settings }: { lang: Lang; today: string; settings: UserSettings }) {
  const [state, action] = useActionState(startPlan, {});
  return (
    <form action={action} className="mt-8 grid max-w-xl gap-7">
      <label className="block">
        <span className="mb-1 block font-semibold">{pick(lang, { en: "First day", bn: "প্রথম দিন" })}</span>
        <input
          type="date"
          name="startDate"
          defaultValue={today}
          min={today}
          required
          className="field sm:max-w-60"
        />
      </label>
      <SettingsFields lang={lang} settings={settings} />
      <FormMessage lang={lang} state={state} />
      <SubmitButton className="button button-main justify-self-start">
        {pick(lang, { en: "Start the plan", bn: "Plan শুরু করুন" })}
      </SubmitButton>
    </form>
  );
}
