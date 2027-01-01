"use client";

import { useActionState } from "react";

import { FormMessage } from "@/components/form-message";
import { SubmitButton } from "@/components/submit-button";
import { SKILL_NAMES } from "@/features/tests/labels";
import type { ExamSkill } from "@/features/tests/types";
import { type Lang, pick } from "@/lib/i18n";

import { addMistake } from "./actions";

/** A mistake from a book, a class or an essay. */
export function AddMistakeForm({ lang }: { lang: Lang }) {
  const [state, action] = useActionState(addMistake, {});
  return (
    <form action={action} className="grid max-w-xl gap-4">
      <label className="grid gap-1">
        <span className="font-semibold">Skill</span>
        <select name="skill" defaultValue="writing" className="field">
          {(Object.keys(SKILL_NAMES) as ExamSkill[]).map((skill) => (
            <option key={skill} value={skill}>
              {SKILL_NAMES[skill]}
            </option>
          ))}
        </select>
      </label>
      <label className="grid gap-1">
        <span className="font-semibold">{pick(lang, { en: "What I wrote or said", bn: "আমি যা লিখেছি বা বলেছি" })}</span>
        <textarea name="note" rows={2} maxLength={500} required className="field" />
      </label>
      <label className="grid gap-1">
        <span className="font-semibold">{pick(lang, { en: "The right version", bn: "ঠিক রূপ" })}</span>
        <textarea name="rightAnswer" rows={2} maxLength={500} required className="field" />
      </label>
      <div className="flex flex-wrap items-center gap-4">
        <SubmitButton>{pick(lang, { en: "Add mistake", bn: "ভুল যোগ করুন" })}</SubmitButton>
        <FormMessage lang={lang} state={state} />
      </div>
    </form>
  );
}
