"use client";

import { useState } from "react";

import { Bi } from "@/components/bi";
import { type BandPaper, type BandRow, bandFor, neededForTarget, overallBand, rawNeeded } from "@/features/tests/bands";
import { SKILL_NAMES } from "@/features/tests/labels";
import type { ExamSkill } from "@/features/tests/types";
import { band, type Lang, num, pick } from "@/lib/i18n";

const BANDS = Array.from({ length: 11 }, (_, i) => 4 + i / 2);
const SKILLS = Object.keys(SKILL_NAMES) as ExamSkill[];

const PAPERS: { value: BandPaper; label: string }[] = [
  { value: "listening", label: "Listening" },
  { value: "reading_academic", label: "Reading, Academic" },
  { value: "reading_general", label: "Reading, General Training" },
];

export function RawToBand({ lang, rows }: { lang: Lang; rows: BandRow[] }) {
  const [paper, setPaper] = useState<BandPaper>("listening");
  const [raw, setRaw] = useState(23);
  const found = bandFor(rows, paper, raw);
  const next = rows
    .filter((row) => row.paper === paper && row.rawMin > raw)
    .sort((a, b) => a.rawMin - b.rawMin)[0];

  return (
    <section>
      <h2 className="text-2xl font-bold">{pick(lang, { en: "From right answers to a band", bn: "ঠিক উত্তর থেকে band" })}</h2>
      <div className="mt-4 grid max-w-xl gap-4 sm:grid-cols-2">
        <label className="grid gap-1">
          <span className="font-semibold">Paper</span>
          <select value={paper} onChange={(event) => setPaper(event.target.value as BandPaper)} className="field">
            {PAPERS.map((one) => (
              <option key={one.value} value={one.value}>
                {one.label}
              </option>
            ))}
          </select>
        </label>
        <label className="grid gap-1">
          <span className="font-semibold">
            {pick(lang, { en: `Right answers: ${raw} of 40`, bn: `ঠিক উত্তর: ৪০-এ ${num("bn", raw)}` })}
          </span>
          <input
            type="range"
            min={0}
            max={40}
            value={raw}
            onChange={(event) => setRaw(Number(event.target.value))}
            className="slider h-11"
          />
        </label>
      </div>
      <p aria-live="polite" className="mt-4 text-3xl font-bold">
        {found === null
          ? pick(lang, { en: "Below 2.5", bn: "২.৫-এর নিচে" })
          : pick(lang, { en: `Band ${band(lang, found)}`, bn: `Band ${band(lang, found)}` })}
      </p>
      {next && (
        <p className="mt-1">
          {pick(lang, {
            en: `${next.rawMin - raw} more for band ${band("en", next.band)}.`,
            bn: `আর ${num("bn", next.rawMin - raw)}টা ঠিক হলে band ${band("bn", next.band)}।`,
          })}
        </p>
      )}
      <p className="mt-2 max-w-prose text-soft">
        <Bi
          lang={lang}
          text={{
            en: "An estimate: ielts.org publishes only a few average marks, and the limits move a little from test to test.",
            bn: "আনুমানিক হিসাব: ielts.org শুধু কয়েকটা গড় নম্বর প্রকাশ করে, আর সীমা test ভেদে একটু বদলায়।",
          }}
        />
      </p>
    </section>
  );
}

export function Overall({ lang, start }: { lang: Lang; start: Record<ExamSkill, number> }) {
  const [bands, setBands] = useState(start);
  const all = SKILLS.map((skill) => bands[skill]) as [number, number, number, number];
  const average = all.reduce((sum, value) => sum + value, 0) / 4;
  return (
    <section>
      <h2 className="text-2xl font-bold">{pick(lang, { en: "Overall band", bn: "Overall band" })}</h2>
      <div className="mt-4 grid max-w-xl grid-cols-2 gap-4 sm:grid-cols-4">
        {SKILLS.map((skill) => (
          <label key={skill} className="grid gap-1">
            <span className="font-semibold">{SKILL_NAMES[skill]}</span>
            <select
              value={bands[skill]}
              onChange={(event) => setBands({ ...bands, [skill]: Number(event.target.value) })}
              className="field"
            >
              {BANDS.map((value) => (
                <option key={value} value={value}>
                  {band(lang, value)}
                </option>
              ))}
            </select>
          </label>
        ))}
      </div>
      <p aria-live="polite" className="mt-4 text-3xl font-bold">
        Overall {band(lang, overallBand(all))}
      </p>
      <p className="mt-1 max-w-prose text-soft">
        {pick(lang, {
          en: `The average is ${average}. An average ending in .25 goes up to the next half band, and .75 to the next whole band.`,
          bn: `গড় ${num("bn", average)}। গড়ের শেষে .25 থাকলে পরের half band, .75 থাকলে পরের whole band।`,
        })}
      </p>
    </section>
  );
}

const OTHERS = [5.5, 6, 6.5, 7, 7.5, 8];

export function TargetPlanner({ lang, rows, target: first }: { lang: Lang; rows: BandRow[]; target: number }) {
  const [target, setTarget] = useState(first);
  return (
    <section>
      <h2 className="text-2xl font-bold">{pick(lang, { en: "Plan your target", bn: "লক্ষ্যের হিসাব" })}</h2>
      <p className="mt-2 max-w-prose">
        <Bi
          lang={lang}
          text={{
            en: "You do not need your target in every skill. Writing is usually the lowest of the four, and high marks in Listening and Reading can carry it.",
            bn: "চারটা skill-এই লক্ষ্যের band লাগে না। চারটার মধ্যে সাধারণত Writing সবচেয়ে কম হয়, আর Listening ও Reading-এর বেশি নম্বর দিয়ে তা পুষিয়ে নেওয়া যায়।",
          }}
        />
      </p>
      <label className="mt-4 grid max-w-40 gap-1">
        <span className="font-semibold">{pick(lang, { en: "Overall target", bn: "Overall লক্ষ্য" })}</span>
        <select value={target} onChange={(event) => setTarget(Number(event.target.value))} className="field">
          {BANDS.filter((value) => value >= 5).map((value) => (
            <option key={value} value={value}>
              {band(lang, value)}
            </option>
          ))}
        </select>
      </label>
      <table className="mt-5 w-full max-w-xl text-left">
        <thead>
          <tr className="border-b-2 border-line align-bottom text-soft">
            <th scope="col" className="py-2 pr-3 font-normal">
              {pick(lang, { en: "Writing and Speaking, each", bn: "Writing ও Speaking, প্রতিটায়" })}
            </th>
            <th scope="col" className="px-3 py-2 font-normal">
              {pick(lang, { en: "Listening and Reading, each", bn: "Listening ও Reading, প্রতিটায়" })}
            </th>
            <th scope="col" className="py-2 pl-3 text-right font-normal">
              {pick(lang, { en: "Right answers of 40", bn: "৪০-এ ঠিক উত্তর" })}
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {OTHERS.map((others) => {
            const needed = neededForTarget(target, others);
            return (
              <tr key={others}>
                <th scope="row" className="py-2 pr-3 font-semibold">
                  {band(lang, others)}
                </th>
                <td className="px-3 py-2">
                  {needed === null ? (
                    <span className="text-soft">{pick(lang, { en: "not enough, even with 9.0", bn: "9.0 পেলেও হবে না" })}</span>
                  ) : (
                    band(lang, needed)
                  )}
                </td>
                <td className="py-2 pl-3 text-right tabular-nums">
                  {needed !== null && num(lang, rawNeeded(rows, "listening", needed) ?? 0)}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <p className="mt-2 max-w-prose text-soft">
        <Bi
          lang={lang}
          text={{
            en: "Right answers are for Listening. Academic Reading needs the same number, or one fewer at bands 5.0 and 5.5.",
            bn: "ঠিক উত্তরের সংখ্যা Listening-এর। Academic Reading-এ একই লাগে, 5.0 আর 5.5-এ একটা কম।",
          }}
        />
      </p>
    </section>
  );
}
