"use client";

import { useActionState, useState, useSyncExternalStore } from "react";

import { FormMessage } from "@/components/form-message";
import { SubmitButton } from "@/components/submit-button";
import { type Lang, num, pick } from "@/lib/i18n";

import { saveVersion } from "./actions";
import { wordsOf } from "./rules";

const key = (id: number) => `dhap-rewrite-${id}`;

function draftOf(id: number): string {
  try {
    return localStorage.getItem(key(id)) ?? "";
  } catch {
    return "";
  }
}

const never = () => () => undefined;

export function RewriteForm({ lang, id, text, words }: { lang: Lang; id: number; text: string; words: number }) {
  const [state, action] = useActionState(saveVersion, {});
  const [value, setValue] = useState(text);
  const [restored, setRestored] = useState(false);
  const draft = useSyncExternalStore(never, () => draftOf(id), () => "");
  const count = wordsOf(value).length;

  return (
    <form action={action} className="grid gap-3">
      <input type="hidden" name="id" value={id} />
      <textarea
        name="text"
        value={value}
        onChange={(event) => {
          setValue(event.target.value);
          setRestored(true);
          try {
            localStorage.setItem(key(id), event.target.value);
          } catch {}
        }}
        rows={18}
        maxLength={20_000}
        lang="en"
        spellCheck={false}
        aria-label={pick(lang, { en: "Your new version", bn: "আপনার নতুন version" })}
        className="field min-h-96 p-4 leading-relaxed"
      />
      <p className="tabular-nums">
        {pick(lang, { en: `${count} of at least ${words} words`, bn: `${num("bn", count)}টা শব্দ, লাগবে কমপক্ষে ${num("bn", words)}টা` })}
      </p>
      {!restored && draft && draft !== text && (
        <p>
          <button
            type="button"
            className="link"
            onClick={() => {
              setValue(draft);
              setRestored(true);
            }}
          >
            {pick(lang, { en: "Bring back the draft you did not save", bn: "Save না করা খসড়াটা ফিরিয়ে আনুন" })}
          </button>
        </p>
      )}
      <div className="flex flex-wrap items-center gap-4">
        <SubmitButton>{pick(lang, { en: "Save this version and score it", bn: "এই version save করে score করুন" })}</SubmitButton>
        <FormMessage lang={lang} state={state} />
      </div>
    </form>
  );
}
