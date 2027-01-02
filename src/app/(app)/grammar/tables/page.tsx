import { ARTICLES, LINKERS, PREPOSITIONS, TENSES } from "@content/grammar/tables";
import type { Metadata } from "next";
import Link from "next/link";

import { PrintButton } from "@/components/print-button";
import { requireUser } from "@/lib/auth/session";
import { num, pick } from "@/lib/i18n";
import { getLang } from "@/lib/prefs";

export const metadata: Metadata = { title: "Grammar tables" };

export default async function TablesPage() {
  await requireUser();
  const lang = await getLang();
  return (
    <div className="grid max-w-3xl grid-cols-[minmax(0,1fr)] gap-10">
      <div>
        <Link href="/grammar" className="link print:hidden">
          Grammar
        </Link>
        <h1 className="mt-2 text-3xl">{pick(lang, { en: "Grammar tables", bn: "Grammar-এর table" })}</h1>
        <div className="mt-4 print:hidden">
          <PrintButton lang={lang} plain />
        </div>
      </div>

      <section>
        <h2 className="text-2xl">{pick(lang, { en: "The 12 tenses", bn: "১২টা tense" })}</h2>
        {TENSES.map(({ time, tenses }) => (
          <div key={time.en} className="mt-4">
            <h3 className="font-semibold text-brand">{pick(lang, time)}</h3>
            <ul className="mt-1 divide-y divide-line border-y border-line">
              {tenses.map((tense) => (
                <li key={tense.name} className="grid gap-x-6 gap-y-1 py-3 break-inside-avoid sm:grid-cols-[13rem_minmax(0,1fr)]">
                  <div lang="en">
                    <Link href={`/lessons/${tense.lesson}`} className="link">
                      {tense.name}
                    </Link>
                    <p className="text-soft">{tense.form}</p>
                  </div>
                  <div>
                    <p>{pick(lang, tense.use)}</p>
                    <p lang="en" className="font-semibold">
                      {tense.example[0]}
                    </p>
                    {lang !== "en" && (
                      <p lang="bn" className="text-soft">
                        {tense.example[1]}
                      </p>
                    )}
                    <p className="text-[0.9375rem] text-soft">
                      {pick(lang, { en: "Signs:", bn: "চিহ্ন:" })} <span lang="en">{tense.signs}</span>
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <section>
        <h2 className="text-2xl">{pick(lang, { en: "a, an, the, or nothing", bn: "a, an, the, না কিছুই না" })}</h2>
        <p className="mt-1">{pick(lang, { en: "Ask in this order. Stop at the first yes.", bn: "এই ক্রমে জিজ্ঞেস করুন। প্রথম হ্যাঁ-তেই থামুন।" })}</p>
        <ol className="mt-3 divide-y divide-line border-y border-line">
          {ARTICLES.map((row, i) => (
            <li key={row.then} className="grid grid-cols-[2rem_minmax(0,1fr)_auto] items-baseline gap-3 py-3">
              <span className="font-wide text-xl text-brand">{num(lang, i + 1)}</span>
              <span>
                {pick(lang, row.ask)}
                <span lang="en" className="block text-soft">
                  {row.example}
                </span>
              </span>
              <strong lang="en" className="text-lg">
                {row.then === "nothing" ? pick(lang, { en: "nothing", bn: "কিছু না" }) : row.then}
              </strong>
            </li>
          ))}
        </ol>
      </section>

      <section>
        <h2 className="text-2xl">{pick(lang, { en: "Linking words", bn: "জোড়া লাগানোর শব্দ" })}</h2>
        <table className="mt-3 w-full text-left">
          <thead className="text-soft">
            <tr className="border-b border-line">
              <th scope="col" className="w-[22%] py-2 pr-2 font-normal">{pick(lang, { en: "For", bn: "কাজ" })}</th>
              <th scope="col" className="w-[35%] py-2 pr-2 font-normal">Speaking</th>
              <th scope="col" className="py-2 font-normal">Writing</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line align-top">
            {LINKERS.map((row) => (
              <tr key={row.use.en}>
                <th scope="row" className="py-2 pr-2">{pick(lang, row.use)}</th>
                <td lang="en" className="py-2 pr-2">{row.speech}</td>
                <td lang="en" className="py-2">{row.essay}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section>
        <h2 className="text-2xl">{pick(lang, { en: "Prepositions that belong to a word", bn: "যে শব্দের সাথে যে preposition" })}</h2>
        {PREPOSITIONS.map((group) => (
          <div key={group.title.en} className="mt-4 break-inside-avoid">
            <h3 className="font-semibold text-brand">{pick(lang, group.title)}</h3>
            <ul className="mt-1 grid gap-x-8 border-t border-line sm:grid-cols-2">
              {group.rows.map(([en, bn]) => (
                <li key={en} className="flex justify-between gap-4 border-b border-line py-1.5">
                  <span lang="en" className="font-semibold">
                    {en}
                  </span>
                  <span lang="bn" className="text-right text-soft">
                    {bn}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>
    </div>
  );
}
