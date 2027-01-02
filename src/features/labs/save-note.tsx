"use client";

import { useEffect, useEffectEvent, useState } from "react";

import { type Lang, pick } from "@/lib/i18n";

import { saveResult } from "./actions";

type Result = Parameters<typeof saveResult>[0];

/** Keeps a result once, when it appears, and offers to try again if that fails. */
export function SaveNote({ lang, result }: { lang: Lang; result: Result }) {
  const [failed, setFailed] = useState(false);
  const save = () => {
    setFailed(false);
    saveResult(result).catch(() => setFailed(true));
  };
  const first = useEffectEvent(save);
  useEffect(() => {
    // In development effects run twice: the timer lets only one through.
    const timer = window.setTimeout(() => first(), 0);
    return () => window.clearTimeout(timer);
  }, []);

  if (!failed) return null;
  return (
    <div role="alert" className="mt-4">
      <p className="font-semibold text-wrong">
        {pick(lang, { en: "Your result was not saved.", bn: "আপনার ফল save হয়নি।" })}
      </p>
      <button type="button" className="button button-plain mt-2" onClick={save}>
        {pick(lang, { en: "Save it again", bn: "আবার save করুন" })}
      </button>
    </div>
  );
}
