import { Bi } from "@/components/bi";
import { band as bandText, type Lang, num, pick } from "@/lib/i18n";

import { CORRECTION_NAMES, criterionAbout, criterionName } from "./labels";
import { placesOf } from "./marks";
import { bandFrom, rangeOf } from "./rules";
import type { Score } from "./score";
import type { Correction } from "./types";

/** "6.0 to 7.0": an AI cannot be more exact than that. */
export function bandRange(lang: Lang, band: number): string {
  const [low, high] = rangeOf(band);
  return pick(lang, { en: `${bandText(lang, low)} to ${bandText(lang, high)}`, bn: `${bandText(lang, low)} থেকে ${bandText(lang, high)}` });
}

export function Estimate({ lang, band, offset = 0 }: { lang: Lang; band: number; offset?: number }) {
  return (
    <div>
      <p className="text-soft">{pick(lang, { en: "Band, estimated by AI", bn: "Band, AI-এর আন্দাজ" })}</p>
      <p className="text-3xl font-bold">{bandRange(lang, band)}</p>
      {offset !== 0 && (
        <p className="text-soft">
          {pick(lang, {
            en: `Moved by ${offset > 0 ? "+" : ""}${offset} after your calibration.`,
            bn: `আপনার calibration অনুযায়ী ${offset > 0 ? "+" : "-"}${num("bn", Math.abs(offset))} বদলানো।`,
          })}
        </p>
      )}
    </div>
  );
}

/** The four criteria: each with its band, the learner's own words, and what would lift it. */
export function CriteriaList({ lang, score, part }: { lang: Lang; score: Score; part: number }) {
  if (score.criteria.length === 0) return null;
  return (
    <ul className="divide-y divide-line border-y border-line">
      {score.criteria.map((one) => (
        <li key={one.key} className="grid gap-x-6 gap-y-2 py-4 sm:grid-cols-[4rem_1fr]">
          <p className="text-3xl font-bold tabular-nums">{one.band === null ? "–" : num(lang, one.band)}</p>
          <div className="grid gap-2">
            <h4 className="text-lg font-bold">
              {criterionName(one.key, part)}
              <span className="block text-base font-normal text-soft">
                <Bi lang={lang} text={criterionAbout(one.key, part)} />
              </span>
            </h4>
            <p>
              <Bi lang={lang} text={one.why} />
            </p>
            {one.evidence.length > 0 && (
              <ul className="grid gap-1">
                {one.evidence.map((quote) => (
                  <li key={quote} lang="en" className="reading border-l-3 border-petrol pl-3">
                    {quote}
                  </li>
                ))}
              </ul>
            )}
            <p>
              <span className="font-semibold">{pick(lang, { en: "To go up: ", bn: "বাড়াতে হলে: " })}</span>
              <Bi lang={lang} text={one.next} />
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}

export function Limits({ lang, score }: { lang: Lang; score: Score }) {
  if (score.feedback.limits.length === 0) return null;
  return (
    <ul className="grid max-w-prose gap-1 font-semibold text-brick">
      {score.feedback.limits.map((limit) => (
        <li key={limit.en}>
          <Bi lang={lang} text={limit} />
        </li>
      ))}
    </ul>
  );
}

export function Corrections({ lang, list }: { lang: Lang; list: Correction[] }) {
  if (list.length === 0) return null;
  return (
    <ol className="divide-y divide-line border-y border-line">
      {list.map((one, i) => (
        <li key={i} className="grid grid-cols-[2rem_1fr] gap-x-3 py-3">
          <span className="font-bold tabular-nums">{num(lang, i + 1)}</span>
          <div>
            <p lang="en" className="reading">
              <span className="sr-only">You wrote: </span>
              <del className="text-brick decoration-1">{one.wrong}</del>{" "}
              <span className="sr-only">Better: </span>
              <ins className="font-semibold no-underline">{one.right}</ins>
            </p>
            <p>
              <span className="text-soft">{pick(lang, CORRECTION_NAMES[one.kind])}: </span>
              <Bi lang={lang} text={one.why} />
            </p>
          </div>
        </li>
      ))}
    </ol>
  );
}

/** The learner's text, with a number at every correction. */
export function MarkedText({ text, corrections }: { text: string; corrections: Correction[] }) {
  const places = placesOf(text, corrections);
  const parts: React.ReactNode[] = [];
  let at = 0;
  for (const place of places) {
    parts.push(text.slice(at, place.start));
    parts.push(
      <mark key={place.no} className="border-b-2 border-brick bg-transparent text-inherit">
        {text.slice(place.start, place.end)}
        <sup className="ml-0.5 font-sans font-bold text-brick">{place.no}</sup>
      </mark>,
    );
    at = place.end;
  }
  parts.push(text.slice(at));
  return (
    <p lang="en" className="reading max-w-prose whitespace-pre-wrap">
      {parts}
    </p>
  );
}

export function ModelName({ lang, score }: { lang: Lang; score: Score }) {
  return (
    <p className="text-soft">
      {pick(lang, { en: `Scored by ${score.model}.`, bn: `Score দিয়েছে ${score.model}।` })}
    </p>
  );
}

export const scoreBand = (score: Score): number | null => (score.average === null ? null : bandFrom(score.average, score.offset));
