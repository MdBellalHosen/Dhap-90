"use client";

import { useActionState } from "react";

import { FormMessage } from "@/components/form-message";
import { SettingsFields } from "@/components/settings-fields";
import { SubmitButton } from "@/components/submit-button";
import { type Lang, pick } from "@/lib/i18n";

import { saveSettings } from "./actions";
import type { UserSettings } from "./types";

export function SettingsForm({ lang, settings }: { lang: Lang; settings: UserSettings }) {
  const [state, action] = useActionState(saveSettings, {});
  return (
    <form action={action} className="grid gap-7">
      <SettingsFields lang={lang} settings={settings} />
      <div className="flex flex-wrap items-center gap-4">
        <SubmitButton>{pick(lang, { en: "Save settings", bn: "Settings save করুন" })}</SubmitButton>
        <FormMessage lang={lang} state={state} />
      </div>
    </form>
  );
}
