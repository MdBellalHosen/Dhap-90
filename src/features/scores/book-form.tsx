"use client";

import { useActionState, useState } from "react";

import { FormMessage } from "@/components/form-message";
import { SubmitButton } from "@/components/submit-button";
import { SKILL_NAMES } from "@/features/tests/labels";
import type { ExamSkill } from "@/features/tests/types";
import { type Lang, pick } from "@/lib/i18n";

import { addBookScore } from "./actions";

export function BookScoreForm({ lang, today }: { lang: Lang; today: string }) {
  const [state, action] = useActionState(addBookScore, {});
  const [skill, setSkill] = useState<ExamSkill>("listening");
  const [book, setBook] = useState("");
  const counted = skill === "listening" || skill === "reading";

  return (
    <form action={action} className="grid max-w-xl gap-4">
      <div className="grid gap-4 sm:grid-cols-[1fr_7rem]">
        <label className="grid gap-1">
          <span className="font-semibold">{pick(lang, { en: "Book", bn: "বই" })}</span>
          <input
            name="book"
            value={book}
            onChange={(event) => setBook(event.target.value)}
            maxLength={80}
            required
            className="field"
          />
        </label>
        <label className="grid gap-1">
          <span className="font-semibold">Test</span>
          <input name="testNo" type="number" min={1} max={20} defaultValue={1} required className="field" />
        </label>
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <label className="grid content-start gap-1">
          <span className="font-semibold">Skill</span>
          <select
            name="skill"
            value={skill}
            onChange={(event) => setSkill(event.target.value as ExamSkill)}
            className="field"
          >
            {(Object.keys(SKILL_NAMES) as ExamSkill[]).map((one) => (
              <option key={one} value={one}>
                {SKILL_NAMES[one]}
              </option>
            ))}
          </select>
        </label>
        <label className="grid content-start gap-1">
          <span className="font-semibold">
            {counted
              ? pick(lang, { en: "Right, out of 40", bn: "৪০-এ কতটা ঠিক" })
              : pick(lang, { en: "Band", bn: "Band" })}
          </span>
          <input
            key={counted ? "raw" : "band"}
            name="result"
            type="number"
            inputMode="decimal"
            min={counted ? 0 : 1}
            max={counted ? 40 : 9}
            step={counted ? 1 : 0.5}
            required
            className="field"
          />
        </label>
        <label className="grid content-start gap-1">
          <span className="font-semibold">{pick(lang, { en: "Date", bn: "তারিখ" })}</span>
          <input name="takenOn" type="date" max={today} defaultValue={today} required className="field" />
        </label>
      </div>
      <div className="flex flex-wrap items-center gap-4">
        <SubmitButton>{pick(lang, { en: "Add score", bn: "Score যোগ করুন" })}</SubmitButton>
        <FormMessage lang={lang} state={state} />
      </div>
    </form>
  );
}
