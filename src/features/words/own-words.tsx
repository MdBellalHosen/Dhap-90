"use client";

import { useActionState } from "react";

import { FormMessage } from "@/components/form-message";
import { SubmitButton } from "@/components/submit-button";
import { type Lang, num, pick } from "@/lib/i18n";

import { addWord, importWords } from "./actions";
import { PARTS_OF_SPEECH, POS_NAMES } from "./types";

/** Words the learner met somewhere else. */
export function AddWord({ lang }: { lang: Lang }) {
  const [state, action] = useActionState(addWord, {});
  return (
    <form action={action} className="grid max-w-xl gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1">
          {pick(lang, { en: "English word", bn: "ইংরেজি শব্দ" })}
          <input name="en" required maxLength={60} lang="en" autoComplete="off" autoCapitalize="off" className="field" />
        </label>
        <label className="grid gap-1">
          {pick(lang, { en: "Bangla meaning", bn: "বাংলা অর্থ" })}
          <input name="bn" required maxLength={120} lang="bn" autoComplete="off" className="field" />
        </label>
      </div>
      <details>
        <summary className="link min-h-10">
          {pick(lang, { en: "Add an example too", bn: "উদাহরণও যোগ করুন" })}
        </summary>
        <div className="mt-3 grid gap-4">
          <label className="grid gap-1">
            {pick(lang, { en: "Kind of word", bn: "শব্দের ধরন" })}
            <select name="pos" defaultValue="n" className="field max-w-60" lang="en">
              {PARTS_OF_SPEECH.map((pos) => (
                <option key={pos} value={pos}>
                  {POS_NAMES[pos]}
                </option>
              ))}
            </select>
          </label>
          <label className="grid gap-1">
            {pick(lang, { en: "A sentence with the word", bn: "শব্দটা দিয়ে একটা sentence" })}
            <input name="example" maxLength={300} lang="en" autoComplete="off" className="field" />
          </label>
          <label className="grid gap-1">
            {pick(lang, { en: "The sentence in Bangla", bn: "Sentence-টার বাংলা" })}
            <input name="exampleBn" maxLength={300} lang="bn" autoComplete="off" className="field" />
          </label>
        </div>
      </details>
      <FormMessage lang={lang} state={state} saved={{ en: "Added. It comes up for review tomorrow.", bn: "যোগ হয়েছে। কাল review-তে আসবে।" }} />
      <div>
        <SubmitButton>{pick(lang, { en: "Add word", bn: "শব্দ যোগ করুন" })}</SubmitButton>
      </div>
    </form>
  );
}

export function ImportWords({ lang, own }: { lang: Lang; own: number }) {
  const [state, action] = useActionState(importWords, {});
  return (
    <div className="grid max-w-xl gap-4">
      <p>
        {pick(lang, {
          en: "The first two columns are the word and its Bangla meaning. Kind of word, English meaning, example and the example in Bangla may follow.",
          bn: "প্রথম দুই column-এ শব্দ আর বাংলা অর্থ। এরপর চাইলে শব্দের ধরন, ইংরেজি অর্থ, উদাহরণ আর উদাহরণের বাংলা দিতে পারেন।",
        })}
      </p>
      <form action={action} className="flex flex-wrap items-center gap-3">
        <input
          type="file"
          name="file"
          required
          accept=".csv,.tsv,.txt,text/csv"
          aria-label={pick(lang, { en: "CSV file", bn: "CSV file" })}
          className="max-w-full"
        />
        <SubmitButton className="button button-plain">{pick(lang, { en: "Bring in words", bn: "শব্দ আনুন" })}</SubmitButton>
      </form>
      <div role="status">
        {state.error && <p className="font-semibold text-wrong">{pick(lang, state.error)}</p>}
        {state.added !== undefined && (
          <p className="font-semibold">
            {pick(lang, {
              en: `${state.added} words added.`,
              bn: `${num("bn", state.added)}টা শব্দ যোগ হয়েছে।`,
            })}{" "}
            {Boolean(state.same) &&
              pick(lang, {
                en: `${state.same} were in your list already.`,
                bn: `${num("bn", state.same!)}টা আগে থেকেই ছিল।`,
              })}{" "}
            {state.skipped && state.skipped.length > 0 &&
              pick(lang, {
                en: `Left out, because the word or the meaning is missing or too long: line ${state.skipped.slice(0, 10).join(", ")}${state.skipped.length > 10 ? " and more" : ""}.`,
                bn: `শব্দ বা অর্থ নেই অথবা বেশি লম্বা বলে বাদ গেছে: লাইন ${state.skipped.slice(0, 10).map((no) => num("bn", no)).join(", ")}${state.skipped.length > 10 ? " ইত্যাদি" : ""}।`,
              })}
          </p>
        )}
      </div>
      {own > 0 && (
        <p>
          <a href="/api/words/export" download className="link">
            {pick(lang, { en: `Download my ${own} words as CSV`, bn: `আমার ${num("bn", own)}টা শব্দ CSV হিসেবে নামান` })}
          </a>
        </p>
      )}
    </div>
  );
}
