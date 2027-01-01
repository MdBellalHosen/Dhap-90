"use client";

import { type Lang, pick, type Text } from "@/lib/i18n";

import type { About } from "./answer";

export const ASK_EVENT = "dhap:ask";
export type AskDetail = { text: string; about?: About };

/** "Explain this": opens the chat with the question beside it (PRD 11, AI Tutor). */
export function AskButton({
  lang,
  about,
  text,
  label = { en: "Explain this", bn: "এটা বোঝাও" },
  className = "link min-h-9",
  disabled = false,
}: {
  lang: Lang;
  about?: About;
  /** What is asked. Without it: an explanation of the question. */
  text?: string;
  label?: Text;
  className?: string;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      className={className}
      disabled={disabled}
      onClick={() =>
        window.dispatchEvent(
          new CustomEvent<AskDetail>(ASK_EVENT, {
            detail: {
              text: text ?? pick(lang, { en: "Please explain this question to me.", bn: "এই প্রশ্নটা আমাকে বুঝিয়ে দাও।" }),
              about,
            },
          }),
        )
      }
    >
      {pick(lang, label)}
    </button>
  );
}
