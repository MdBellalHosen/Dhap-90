"use client";

import Link from "next/link";

import type { SavedKind } from "@/features/labs/kinds";
import { SaveNote } from "@/features/labs/save-note";
import { type Lang, num, pick, type Text } from "@/lib/i18n";

/** How far along a set is: one piece for each question. */
export function Steps({ lang, at, marks, total }: { lang: Lang; at: number; marks: boolean[]; total: number }) {
  return (
    <>
      <ol aria-hidden="true" className="flex gap-1">
        {Array.from({ length: total }, (_, i) => (
          <li key={i} className={`h-2 grow rounded-sm ${i < marks.length ? (marks[i] ? "bg-correct" : "bg-wrong") : i === at ? "bg-soft" : "bg-line"}`} />
        ))}
      </ol>
      <p className="mt-2 mb-4 text-soft tabular-nums">
        {num(lang, at + 1)} / {num(lang, total)}
      </p>
    </>
  );
}

/** The result of a set, what it means, and where to go from here. */
export function Finish({
  lang,
  kind,
  practiceKey,
  score,
  total,
  speed,
  say,
  back,
  onAgain,
  children,
}: {
  lang: Lang;
  kind: SavedKind;
  practiceKey: string;
  score: number;
  total: number;
  speed?: number;
  /** One line of advice. */
  say: Text;
  back: { href: string; text: Text };
  onAgain: () => void;
  children?: React.ReactNode;
}) {
  return (
    <div className="max-w-2xl" role="status">
      <p className="font-wide text-4xl tabular-nums">
        {num(lang, score)} / {num(lang, total)}
      </p>
      <p className="mt-2 max-w-prose">{pick(lang, say)}</p>
      <SaveNote lang={lang} result={{ kind, key: practiceKey, score, total, speed: speed ?? null }} />
      {children}
      <div className="mt-6 flex flex-wrap gap-3">
        <Link href={back.href} className="button button-main">
          {pick(lang, back.text)}
        </Link>
        <button type="button" className="button button-plain" onClick={onAgain}>
          {pick(lang, { en: "Do it again", bn: "আবার করুন" })}
        </button>
      </div>
    </div>
  );
}
