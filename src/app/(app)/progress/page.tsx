import type { Metadata } from "next";
import Link from "next/link";

import { BandRail } from "@/components/band-rail";
import { Bi } from "@/components/bi";
import { ShareBar } from "@/components/share-bar";
import { isPassed } from "@/features/lessons/marking";
import { getLessons } from "@/features/lessons/queries";
import { examOf } from "@/features/settings/types";
import { getPlan } from "@/features/plan/queries";
import { studyTotals } from "@/features/plan/totals";
import { getResults } from "@/features/results/queries";
import { HistoryChart } from "@/features/scores/history-chart";
import { getScores, latestBand } from "@/features/scores/queries";
import { ReadinessMeter } from "@/features/scores/readiness";
import { overallBand } from "@/features/tests/bands";
import { SKILL_NAMES, TYPE_NAMES } from "@/features/tests/labels";
import { getAccuracy } from "@/features/tests/queries";
import type { ExamSkill } from "@/features/tests/types";
import { getWordDays } from "@/features/words/queries";
import { requireUser } from "@/lib/auth/session";
import { appToday, formatDate } from "@/lib/dates";
import { band, num, pick, singleLang } from "@/lib/i18n";
import { getLang } from "@/lib/prefs";

export const metadata: Metadata = { title: "Progress" };

const SKILLS = Object.keys(SKILL_NAMES) as ExamSkill[];

export default async function ProgressPage() {
  const user = await requireUser();
  const [lang, scores, accuracy, plan, lessons, results, wordDays] = await Promise.all([
    getLang(),
    getScores(user.id),
    getAccuracy(user.id),
    getPlan(user.id),
    getLessons(examOf(user.settings)),
    getResults(user.id, "lesson"),
    getWordDays(user.id),
  ]);
  const grammar = lessons.filter((lesson) => lesson.kind === "grammar");
  const passed = grammar.filter((lesson) => {
    const result = results.get(lesson.id);
    return result !== undefined && isPassed(result.last, result.total);
  }).length;
  const words = {
    learnt: wordDays.reduce((sum, day) => sum + day.learnt, 0),
    total: wordDays.reduce((sum, day) => sum + day.total, 0),
  };
  const { targetBand, dayLength } = user.settings;
  const now = SKILLS.map((skill) => latestBand(scores, skill));
  const overall = now.every((value) => value !== null)
    ? overallBand(now as [number, number, number, number])
    : null;

  const history = SKILLS.map((skill) => ({
    skill,
    points: scores
      .filter((score) => score.skill === skill && score.band !== null)
      .slice(0, 12)
      .reverse()
      .map((score) => ({ key: score.key, date: score.date, band: score.band! })),
  })).filter((one) => one.points.length >= 2);

  const ready = (["listening", "reading"] as const)
    .map((skill) => ({
      skill,
      marks: scores.flatMap((score) => (score.skill === skill && score.raw !== null ? [score.raw] : [])).slice(0, 3),
    }))
    .filter((one) => one.marks.length > 0);

  const weakest = accuracy
    .filter((row) => row.total >= 3 && row.right / row.total < 0.8)
    .sort((a, b) => a.right / a.total - b.right / b.total)
    .slice(0, 6);
  const totals = studyTotals(plan, appToday(), dayLength === "short");

  return (
    <div className="grid max-w-4xl gap-12">
      <div>
        <h1 className="text-4xl font-bold">{pick(lang, { en: "Progress", bn: "অগ্রগতি" })}</h1>
        <p className="mt-2">
          <Link href="/report" className="link py-1">
            {pick(lang, { en: "Report on the last seven days", bn: "শেষ সাত দিনের রিপোর্ট" })}
          </Link>
        </p>
        {scores.length === 0 && (
          <div className="mt-3 max-w-prose">
            <p>
              <Bi
                lang={lang}
                text={{
                  en: "Your bands appear here after the first whole test, in the app or from your own book.",
                  bn: "প্রথম পুরো test-এর পর আপনার band এখানে দেখা যাবে, app-এর test হোক বা নিজের বইয়ের।",
                }}
              />
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link href="/tests" className="button button-main">
                {pick(lang, { en: "See the tests", bn: "Test দেখুন" })}
              </Link>
              <Link href="/books" className="button button-plain">
                {pick(lang, { en: "Add a book score", bn: "বইয়ের score যোগ করুন" })}
              </Link>
            </div>
          </div>
        )}
      </div>

      {scores.length > 0 && (
        <section>
          <h2 className="text-2xl font-bold">{pick(lang, { en: "Where you are now", bn: "এখন কোথায় আছেন" })}</h2>
          {overall !== null && (
            <p className="mt-1 text-xl">
              Overall <strong>{band(lang, overall)}</strong>
            </p>
          )}
          <div className="mt-4 grid gap-x-12 gap-y-6 sm:grid-cols-2">
            {SKILLS.map((skill, i) => (
              <div key={skill}>
                <h3 className="text-xl font-bold">{SKILL_NAMES[skill]}</h3>
                <BandRail lang={lang} target={targetBand} now={now[i]} />
                {now[i] === null && (
                  <p className="text-soft">
                    {pick(lang, { en: "No whole test yet.", bn: "এখনও পুরো test হয়নি।" })}
                  </p>
                )}
              </div>
            ))}
          </div>
          <p className="mt-4 max-w-prose text-soft">
            <Bi
              lang={lang}
              text={{
                en: "Each band is an estimate from your latest whole test.",
                bn: "প্রতিটা band সবচেয়ে সাম্প্রতিক পুরো test থেকে আনুমানিক।",
              }}
            />
          </p>
        </section>
      )}

      {ready.length > 0 && (
        <section>
          <h2 className="text-2xl font-bold">{pick(lang, { en: "Are you ready for the exam?", bn: "পরীক্ষার জন্য তৈরি?" })}</h2>
          <p className="mt-1 max-w-prose">
            <Bi
              lang={lang}
              text={{
                en: "The average of your last three tests. For band 8 and higher, aim for 35 or more in both.",
                bn: "শেষ তিনটা test-এর গড়। Band 8 বা তার বেশি চাইলে দুটোতেই 35 বা বেশি লক্ষ্য রাখুন।",
              }}
            />
          </p>
          <div className="mt-5 grid gap-x-12 gap-y-8 sm:grid-cols-2">
            {ready.map((one) => (
              <ReadinessMeter key={one.skill} lang={lang} name={SKILL_NAMES[one.skill]} marks={one.marks} />
            ))}
          </div>
        </section>
      )}

      {history.length > 0 && (
        <section>
          <h2 className="text-2xl font-bold">{pick(lang, { en: "Test by test", bn: "একের পর এক test" })}</h2>
          <div className="mt-4 grid gap-x-12 gap-y-8 sm:grid-cols-2">
            {history.map((one) => (
              <HistoryChart
                key={one.skill}
                lang={lang}
                name={SKILL_NAMES[one.skill]}
                points={one.points}
                target={targetBand}
              />
            ))}
          </div>
        </section>
      )}

      {weakest.length > 0 && (
        <section className="max-w-3xl">
          <h2 className="text-2xl font-bold">
            {pick(lang, { en: "Question types to work on", bn: "যেসব ধরনে কাজ দরকার" })}
          </h2>
          <ul className="mt-4 grid gap-x-10 gap-y-4 sm:grid-cols-2">
            {weakest.map((row) => (
              <li key={`${row.skill}-${row.type}`}>
                <ShareBar
                  lang={lang}
                  label={
                    <Link href={`/practice/${row.type}`} className="link font-normal">
                      {pick(lang, TYPE_NAMES[row.type])}, {row.skill === "listening" ? "Listening" : "Reading"}
                    </Link>
                  }
                  right={row.right}
                  total={row.total}
                />
              </li>
            ))}
          </ul>
        </section>
      )}

      {plan.length > 0 && (
        <section className="max-w-md">
          <h2 className="text-2xl font-bold">{pick(lang, { en: "Study", bn: "পড়াশোনা" })}</h2>
          <dl className="mt-3 divide-y divide-line border-y border-line">
            {[
              {
                name: { en: "Days finished", bn: "শেষ হওয়া দিন" },
                value: pick(lang, { en: `${totals.days} of 90`, bn: `৯০ দিনের ${num("bn", totals.days)}` }),
              },
              {
                name: { en: "In the last 7 days", bn: "গত ৭ দিনে" },
                value: pick(lang, {
                  en: totals.week === 1 ? "1 day" : `${totals.week} days`,
                  bn: `${num("bn", totals.week)} দিন`,
                }),
              },
              {
                name: { en: "Grammar lessons at 80% or more", bn: "৮০% বা বেশি পাওয়া grammar lesson" },
                value: pick(lang, {
                  en: `${passed} of ${grammar.length}`,
                  bn: `${num("bn", grammar.length)}টার ${num("bn", passed)}টা`,
                }),
              },
              {
                name: { en: "Words learnt", bn: "শেখা শব্দ" },
                value: pick(lang, {
                  en: `${num("en", words.learnt)} of ${num("en", words.total)}`,
                  bn: `${num("bn", words.total)}টার ${num("bn", words.learnt)}টা`,
                }),
              },
              {
                name: { en: "Planned time of finished tasks", bn: "শেষ করা কাজের পরিকল্পিত সময়" },
                value: pick(lang, {
                  en: `${Math.round(totals.minutes / 60)} hours`,
                  bn: `${num("bn", Math.round(totals.minutes / 60))} ঘণ্টা`,
                }),
              },
            ].map((fact) => (
              <div key={fact.name.en} className="flex items-baseline justify-between gap-6 py-2">
                <dt className="text-soft">{pick(lang, fact.name)}</dt>
                <dd className="text-right font-semibold">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      {scores.length > 0 && (
        <section className="max-w-3xl">
          <h2 className="text-2xl font-bold">{pick(lang, { en: "Every test", bn: "সব test" })}</h2>
          <ul className="mt-3 divide-y divide-line border-y border-line">
            {scores.map((score) => (
              <li key={score.key} className="flex flex-wrap items-baseline justify-between gap-x-6 py-3">
                <p>
                  <span className="font-semibold">{SKILL_NAMES[score.skill]}</span>,{" "}
                  {score.from.kind === "app" ? (
                    <Link href={`/attempts/${score.from.attempt}/result`} className="link">
                      {pick(lang, score.from.title)}
                    </Link>
                  ) : (
                    score.from.name
                  )}
                  <span className="block text-soft">{formatDate(score.date, singleLang(lang))}</span>
                </p>
                <p className="tabular-nums">
                  {score.raw !== null && `${num(lang, score.raw)} / ${num(lang, 40)}, `}
                  <strong>
                    {score.band === null
                      ? pick(lang, { en: "below 2.5", bn: "২.৫-এর নিচে" })
                      : `band ${band(lang, score.band)}`}
                  </strong>
                </p>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
