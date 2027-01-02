import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Bi } from "@/components/bi";
import { PrintButton } from "@/components/print-button";
import { SubmitButton } from "@/components/submit-button";
import { aiReady } from "@/features/ai/routes";
import { dropRun, nextPaperOf } from "@/features/mock/actions";
import { canAdvise, stateOf } from "@/features/mock/advise";
import { AskAdvice } from "@/features/mock/ask-advice";
import { LossBar } from "@/features/mock/loss-bar";
import { PLACES } from "@/features/mock/places";
import { getJudged, getMarked, getRun, type MockRun } from "@/features/mock/queries";
import { gainsOf, lossesOf, type MarkedAnswer } from "@/features/mock/report";
import type { Screen } from "@/features/mock/types";
import { bandRange } from "@/features/scoring/feedback-view";
import { criterionName } from "@/features/scoring/labels";
import { ScorePanel } from "@/features/scoring/score-panel";
import { type BandPaper, type BandRow, rawNeeded } from "@/features/tests/bands";
import { SKILL_NAMES, TYPE_NAMES } from "@/features/tests/labels";
import { PAPERS } from "@/features/tests/mock";
import { getBandRows } from "@/features/tests/queries";
import { byType } from "@/features/tests/result/items";
import type { ExamSkill } from "@/features/tests/types";
import { requireUser } from "@/lib/auth/session";
import { formatDate, todayIn } from "@/lib/dates";
import { band, type Lang, num, pick, singleLang, type Text } from "@/lib/i18n";
import { getLang } from "@/lib/prefs";

type Props = { params: Promise<{ id: string }> };

export const metadata: Metadata = { title: "Mock result" };

const SCREEN_NAMES: Record<Screen, Text> = {
  phone: { en: "on a phone", bn: "phone-এ" },
  tablet: { en: "on a tablet", bn: "tablet-এ" },
  computer: { en: "on a computer", bn: "computer-এ" },
};

const NEXT: Record<ExamSkill, Text> = {
  listening: { en: "The recording plays once.", bn: "Recording একবারই বাজবে।" },
  reading: { en: "60 minutes, three passages. In the exam it begins at once, without a break.", bn: "৬০ মিনিট, তিনটা passage। পরীক্ষায় বিরতি ছাড়াই শুরু হয়।" },
  writing: { en: "60 minutes, two tasks. Task 2 counts twice as much.", bn: "৬০ মিনিট, দুটো task। Task 2-এর ওজন দ্বিগুণ।" },
  speaking: {
    en: "You need a quiet room and a microphone. Take it now, or on another day this week, as in the exam.",
    bn: "চুপচাপ ঘর আর microphone লাগবে। এখনই দিন, বা পরীক্ষার মতো এ সপ্তাহের অন্য দিনে।",
  },
};

export default async function RunPage({ params }: Props) {
  const user = await requireUser();
  const run = await getRun(user.id, Number((await params).id));
  if (!run) notFound();
  const handedIn = PAPERS.flatMap((paper) => (run.papers[paper]?.submittedAt ? [run.papers[paper]] : []));
  const ids = handedIn.map((paper) => paper.id);
  const [lang, rows, answers, { works, judged }] = await Promise.all([getLang(), getBandRows(), getMarked(ids), getJudged(ids)]);
  const target = user.settings.targetBand;
  const next = PAPERS.find((paper) => !run.papers[paper]?.submittedAt);
  const started = handedIn.length > 0;
  const gains = gainsOf(answers, judged, target);
  const open = works.filter((work) => work.state !== "done");
  const fresh = run.advice !== null && run.adviceFor === stateOf(run);
  // Advice made in the middle of the test would be out of date an hour later.
  const ready = canAdvise(run) && (!next || next === "speaking") && open.length === 0;
  const zone = process.env.APP_TIMEZONE?.trim() || "Asia/Dhaka";
  const screens = [...new Set(handedIn.flatMap((paper) => (paper.screen ? [paper.screen] : [])))];

  return (
    <div className="grid max-w-3xl grid-cols-[minmax(0,1fr)] gap-10">
      <div>
        <Link href="/mock" className="link print:hidden">
          Mock Test
        </Link>
        <h1 className="mt-2 text-3xl">{pick(lang, run.title)}</h1>
        <p className="text-soft">
          {[formatDate(todayIn(zone, run.startedAt), singleLang(lang)), ...screens.map((screen) => pick(lang, SCREEN_NAMES[screen]))].join(", ")}
        </p>
        {run.overall !== null && (
          <p className="mt-4">
            <span className="block text-soft">{pick(lang, { en: "Overall band, estimated", bn: "Overall band, আনুমানিক" })}</span>
            <span className="font-wide text-7xl tabular-nums">{band(lang, run.overall)}</span>{" "}
            <span className="text-soft">{pick(lang, { en: `target ${band("en", target)}`, bn: `লক্ষ্য ${band("bn", target)}` })}</span>
          </p>
        )}
      </div>

      {next && (
        <section className="cloth overflow-hidden rounded-t-lg print:hidden">
          <div className="p-4 sm:p-6">
            <h2 className="text-3xl">{pick(lang, { en: `Next: ${SKILL_NAMES[next]}`, bn: `এরপর: ${SKILL_NAMES[next]}` })}</h2>
            <p className="mt-1 max-w-prose">{pick(lang, NEXT[next])}</p>
            <form action={nextPaperOf} className="mt-4">
              <input type="hidden" name="run" value={run.id} />
              <SubmitButton className="button button-main max-sm:w-full">
                {run.papers[next]
                  ? pick(lang, { en: `Go back to ${SKILL_NAMES[next]}`, bn: `${SKILL_NAMES[next]}-এ ফিরুন` })
                  : pick(lang, { en: `Start ${SKILL_NAMES[next]}`, bn: `${SKILL_NAMES[next]} শুরু করুন` })}
              </SubmitButton>
            </form>
          </div>
          <div className="cloth-edge" aria-hidden="true" />
        </section>
      )}

      {started && (
        <section>
          <h2 className="text-2xl">{pick(lang, { en: "Scores", bn: "Score" })}</h2>
          <ul className="mt-3 divide-y divide-line border-y border-line">
            {PAPERS.map((paper) => (
              <PaperRow key={paper} lang={lang} run={run} paper={paper} rows={rows} target={target} />
            ))}
          </ul>
          {open.map((work) => (
            <div key={work.id} className="mt-4">
              <p className="mb-1 font-semibold">{SKILL_NAMES[work.skill]}</p>
              <ScorePanel lang={lang} id={work.id} state={work.state} problem={work.problem} ready={aiReady()} speaking={work.skill === "speaking"} />
            </div>
          ))}
          <p className="mt-3 max-w-prose text-soft">
            {pick(lang, {
              en: "Every band here is an estimate. Writing and Speaking are judged by an AI, which is often too strict above band 7.",
              bn: "সব band আনুমানিক। Writing আর Speaking দেখে AI, band 7-এর ওপরে সে প্রায়ই বেশি কড়া।",
            })}
          </p>
        </section>
      )}

      {(ready || run.advice) && (
        <section>
          <h2 className="text-2xl">{pick(lang, { en: "What to improve first", bn: "আগে কী ঠিক করবেন" })}</h2>
          {ready && !fresh && <AskAdvice id={run.id} lang={lang} again={run.advice !== null} />}
          {run.advice ? (
            <div className={fresh ? "" : "mt-4 opacity-60"}>
              <p className="mt-3 max-w-prose text-lg">
                <Bi lang={lang} text={run.advice.summary} />
              </p>
              <ol className="mt-5 grid gap-6">
                {run.advice.first.map((one, i) => {
                  const place = PLACES[one.place];
                  return (
                    <li key={one.place} className="grid break-inside-avoid grid-cols-[2.25rem_minmax(0,1fr)] gap-x-2">
                      <span aria-hidden="true" className="font-wide text-3xl leading-none text-brand">
                        {num(lang, i + 1)}
                      </span>
                      <div>
                        <h3 className="text-xl font-semibold">
                          <Bi lang={lang} text={one.title} />
                        </h3>
                        <p className="max-w-prose text-soft">
                          <Bi lang={lang} text={one.why} />
                        </p>
                        <p className="mt-1 max-w-prose">
                          <Bi lang={lang} text={one.how} />
                        </p>
                        {place && (
                          <Link href={place.href} className="button button-plain mt-2 print:hidden">
                            {pick(lang, place.name)}
                          </Link>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ol>
              <p className="mt-6 max-w-prose border-l-4 border-correct pl-3">
                <span className="block font-semibold text-correct">{pick(lang, { en: "Keep this as it is", bn: "এটা এমনই রাখুন" })}</span>
                <Bi lang={lang} text={run.advice.keep} />
              </p>
              <p className="mt-3 text-soft">{pick(lang, { en: `Written by ${run.advice.model}, from the counts on this page.`, bn: `লিখেছে ${run.advice.model}, এই পাতার হিসাব দেখে।` })}</p>
            </div>
          ) : (
            <ul className="mt-4 divide-y divide-line border-y border-line">
              {gains.slice(0, 3).map((gain) => (
                <li key={gain.place}>
                  <Link href={PLACES[gain.place]!.href} className="block py-3">
                    <span className="text-lg font-semibold text-brand">
                      {SKILL_NAMES[gain.skill]}: {pick(lang, gain.title)}
                    </span>
                    <span className="block text-soft">
                      <Bi lang={lang} text={gain.why} />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}

      {(["listening", "reading"] as const).map((skill) => {
        const paper = run.papers[skill];
        const mine = answers.filter((answer) => answer.skill === skill);
        return paper && mine.length > 0 ? <Lost key={skill} lang={lang} skill={skill} id={paper.id} answers={mine} waiting={next !== undefined && next !== "speaking"} /> : null;
      })}

      {judged.length > 0 && (
        <section>
          <h2 className="text-2xl">{pick(lang, { en: "Writing and Speaking, by criterion", bn: "Writing ও Speaking, criterion ধরে" })}</h2>
          <table className="mt-3 w-full text-left">
            <tbody className="divide-y divide-line">
              {judged.flatMap((work, i) =>
                work.criteria.map((one) => (
                  <tr key={`${i}-${one.key}`}>
                    <th scope="row" className="py-2 pr-3 font-normal">
                      <span className="text-soft">{work.skill === "writing" ? `Task ${work.part || i + 1}` : "Speaking"}:</span> {criterionName(one.key, work.part)}
                    </th>
                    <td className={`py-2 text-right font-semibold tabular-nums ${one.band !== null && one.band < target ? "" : "text-correct"}`}>
                      {one.band === null ? "–" : band(lang, one.band)}
                    </td>
                  </tr>
                )),
              )}
            </tbody>
          </table>
        </section>
      )}

      <div className="flex flex-wrap items-center gap-4 border-t border-line pt-6 print:hidden">
        {started && !next && <PrintButton lang={lang} plain />}
        <form action={dropRun}>
          <input type="hidden" name="run" value={run.id} />
          <SubmitButton className="link">
            {next ? pick(lang, { en: "Stop this mock", bn: "এই mock বন্ধ করুন" }) : pick(lang, { en: "Remove this report", bn: "এই report মুছুন" })}
          </SubmitButton>
        </form>
        <p className="text-soft">{pick(lang, { en: "Papers that you handed in stay under Tests.", bn: "জমা দেওয়া paper Test-এর পাতায় থেকে যাবে।" })}</p>
      </div>
    </div>
  );
}

function PaperRow({ lang, run, paper, rows, target }: { lang: Lang; run: MockRun; paper: ExamSkill; rows: BandRow[]; target: number }) {
  const one = run.papers[paper];
  if (!one?.submittedAt) {
    return (
      <li className="flex items-baseline justify-between gap-4 py-3 text-soft">
        <span className="text-lg">{SKILL_NAMES[paper]}</span>
        {pick(lang, { en: "not taken yet", bn: "এখনও দেননি" })}
      </li>
    );
  }
  const table: BandPaper = paper === "listening" ? "listening" : one.exam === "general" ? "reading_general" : "reading_academic";
  const need = one.raw === null ? null : rawNeeded(rows, table, target);
  const more = need === null ? 0 : need - one.raw!;
  return (
    <li className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-4 py-3">
      <Link href={`/attempts/${one.id}/result`} className="link justify-self-start text-lg font-semibold">
        {SKILL_NAMES[paper]}
      </Link>
      <span className="text-right font-wide text-2xl tabular-nums">
        {one.band === null ? (one.raw === null ? "–" : pick(lang, { en: "below 2.5", bn: "২.৫-এর নিচে" })) : one.raw === null ? bandRange(lang, one.band) : band(lang, one.band)}
      </span>
      <span className="text-soft">
        {one.raw !== null
          ? more > 0
            ? pick(lang, { en: `${more} more ${more === 1 ? "mark" : "marks"} for band ${target}`, bn: `Band ${num("bn", target)}-এর জন্য আর ${num("bn", more)}টা নম্বর` })
            : pick(lang, { en: "Target reached", bn: "লক্ষ্য পূরণ" })
          : one.band !== null
            ? pick(lang, { en: "estimated by AI", bn: "AI-এর আন্দাজ" })
            : pick(lang, { en: "no score yet", bn: "এখনও score নেই" })}
      </span>
      <span className="text-right text-soft tabular-nums">{one.raw !== null && `${num(lang, one.raw)} / ${num(lang, one.max!)}`}</span>
    </li>
  );
}

function Lost({ lang, skill, id, answers, waiting }: { lang: Lang; skill: "listening" | "reading"; id: number; answers: MarkedAnswer[]; /** The test is still going on. */ waiting: boolean }) {
  const losses = lossesOf(answers);
  const tried = answers.some((answer) => answer.secondRight !== null);
  if (losses.total === 0 || waiting) return null;
  const weakest = byType(answers).filter((score) => score.right < score.total).slice(0, 3);
  return (
    <section>
      <h2 className="text-2xl">
        {pick(lang, {
          en: `${SKILL_NAMES[skill]}: where ${losses.total} ${losses.total === 1 ? "mark" : "marks"} went`,
          bn: `${SKILL_NAMES[skill]}: ${num("bn", losses.total)}টা নম্বর কোথায় গেল`,
        })}
      </h2>
      <div className="mt-3">
        <LossBar lang={lang} losses={losses} tried={tried} />
      </div>
      {!tried && (
        <div className="mt-4 border-l-4 border-accent pl-3 print:hidden">
          <p className="max-w-prose">
            {pick(lang, {
              en: "Before you look at the answers, try the lost ones again without a clock. Then you see which marks went to time, and which to English.",
              bn: "উত্তর দেখার আগে হারানো প্রশ্নগুলো ঘড়ি ছাড়া আবার করুন। তখন বোঝা যাবে কোন নম্বর সময়ের জন্য গেছে, কোনটা English-এর জন্য।",
            })}
          </p>
          <Link href={`/attempts/${id}/second`} className="button button-plain mt-2">
            {pick(lang, { en: "Try them again", bn: "আবার চেষ্টা করুন" })}
          </Link>
        </div>
      )}
      <h3 className="mt-5 font-semibold">{pick(lang, { en: "Weakest question types", bn: "সবচেয়ে দুর্বল ধরন" })}</h3>
      <ul className="mt-1 divide-y divide-line">
        {weakest.map((score) => (
          <li key={score.type} className="flex items-baseline justify-between gap-4 py-2">
            <Link href={`/practice/${score.type}`} className="link">
              {pick(lang, TYPE_NAMES[score.type])}
            </Link>
            <span className="tabular-nums">
              {num(lang, score.right)} / {num(lang, score.total)}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
