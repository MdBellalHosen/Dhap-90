import Link from "next/link";

import type { BandPaper, BandRow } from "@/features/tests/bands";
import { rawNeeded } from "@/features/tests/bands";
import { band, type Lang, num, pick } from "@/lib/i18n";

import type { Score } from "./queries";

/** "31 of 40. Band 8 needs 35: four more marks." Nearer and clearer than a band. */
export function Gap({ lang, scores, rows, paper, target }: { lang: Lang; scores: Score[]; rows: BandRow[]; paper: BandPaper; target: number }) {
  const skill = paper === "listening" ? "listening" : "reading";
  const last = scores.find((score) => score.skill === skill && score.raw !== null);
  const need = rawNeeded(rows, paper, target);
  if (need === null) return null;
  const mistakes = 40 - need;
  if (!last) {
    return (
      <p className="max-w-prose">
        {pick(lang, {
          en: `For band ${band("en", target)} you need about ${need} of 40: no more than ${mistakes} mistakes.`,
          bn: `Band ${band("bn", target)}-এর জন্য ৪০-এ প্রায় ${num("bn", need)} লাগবে: সর্বোচ্চ ${num("bn", mistakes)}টা ভুল।`,
        })}{" "}
        <Link href="/mock" className="link">
          {pick(lang, { en: "Measure yourself", bn: "নিজেকে মাপুন" })}
        </Link>
      </p>
    );
  }
  const more = need - last.raw!;
  return (
    <div>
      <p>
        <span className="font-wide text-4xl tabular-nums">{num(lang, last.raw!)}</span>
        <span className="text-xl text-soft"> / {num(lang, 40)}</span>
      </p>
      {/* Forty marks in a row: those won, those still missing for the target, and the mistakes that are allowed. */}
      <div aria-hidden="true" className="mt-2 flex h-3 max-w-md gap-px">
        {Array.from({ length: 40 }, (_, i) => (
          <span key={i} className={`grow ${i < last.raw! ? "bg-brand" : i < need ? "bg-accent" : "bg-line"}`} />
        ))}
      </div>
      <p className="mt-2 max-w-prose">
        {more > 0
          ? pick(lang, {
              en: `Band ${band("en", target)} needs about ${need}: ${more} more ${more === 1 ? "mark" : "marks"}.`,
              bn: `Band ${band("bn", target)}-এর জন্য প্রায় ${num("bn", need)} লাগে: আর ${num("bn", more)}টা নম্বর।`,
            })
          : pick(lang, { en: `That is enough for band ${band("en", target)}. Now do it twice more.`, bn: `Band ${band("bn", target)}-এর জন্য যথেষ্ট। এবার আরও দুবার করে দেখান।` })}
      </p>
    </div>
  );
}
