"use client";

import { type Lang, pick } from "@/lib/i18n";

export function PrintButton({ lang, plain = false }: { lang: Lang; plain?: boolean }) {
  return (
    <button type="button" className={`button ${plain ? "button-plain" : "button-main"}`} onClick={() => window.print()}>
      {pick(lang, { en: "Print, or save as PDF", bn: "Print করুন, বা PDF রাখুন" })}
    </button>
  );
}
