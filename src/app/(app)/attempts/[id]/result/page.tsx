import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";

import { BandRail } from "@/components/band-rail";
import { Bi } from "@/components/bi";
import { ShareBar } from "@/components/share-bar";
import { getDb } from "@/db";
import { WorkResult } from "@/features/scoring/work-result";
import { LossBar } from "@/features/mock/loss-bar";
import { lossesOf } from "@/features/mock/report";
import { trackFor } from "@/features/tests/bands";
import { paperName, partsName, percent, SKILL_NAMES, TRACK_NAMES, TYPE_NAMES } from "@/features/tests/labels";
import { type Attempt, getAnswers, getAttempt, getFinished, getPaper } from "@/features/tests/queries";
import { byType, nextSteps, type ReviewItem, reviewItems } from "@/features/tests/result/items";
import { PartReview } from "@/features/tests/result/part-review";
import { clock } from "@/features/tests/timing";
import { requireUser } from "@/lib/auth/session";
import { appToday } from "@/lib/dates";
import { band, type Lang, num, pick } from "@/lib/i18n";
import { getLang } from "@/lib/prefs";

type Props = { params: Promise<{ id: string }> };

export const metadata: Metadata = { title: "Result" };

export default async function ResultPage({ params }: Props) {
  const user = await requireUser();
  const attempt = await getAttempt(user.id, Number((await params).id));
  if (!attempt) notFound();
  if (!attempt.submittedAt) redirect(`/attempts/${attempt.id}`);

  if (attempt.paper === "writing" || attempt.paper === "speaking") {
    const earlier = (await getFinished(user.id)).find(
      (other) => other.paper === attempt.paper && other.band !== null && other.submittedAt < attempt.submittedAt!,
    );
    return (
      <WorkResult
        lang={await getLang()}
        attempt={attempt}
        target={user.settings.targetBand}
        previous={earlier?.band ?? null}
      />
    );
  }

  const [lang, sections, answers, finished] = await Promise.all([
    getLang(),
    getPaper(getDb(), attempt),
    getAnswers(attempt.id),
    getFinished(user.id),
  ]);
  const parts = sections.map((section) => ({ section, items: reviewItems(section, answers) }));
  const items = parts.flatMap((part) => part.items);
  const raw = attempt.raw ?? 0;
  const max = attempt.max ?? items.length;
  const before = finished.find(
    (other) => other.paper === attempt.paper && other.band !== null && other.submittedAt < attempt.submittedAt!,
  );
  const skill = sections[0]?.skill === "listening" ? "listening" : "reading";
  const steps = attempt.paper === "placement" ? [] : nextSteps(items, skill, appToday());
  const types = byType(items);
  const lost = items.filter((item) => !item.correct).length;
  const tried = items.some((item) => item.secondRight !== null);
  // Seeing the answers first would spoil the second try. It is offered, and never forced.
  const offer = attempt.mode === "test" && attempt.paper !== "placement" && lost > 0 && !tried;

  return (
    <div className="grid gap-12">
      <div className="max-w-3xl">
        {attempt.runId !== null && (
          <Link href={`/mock/run/${attempt.runId}`} className="link">
            {pick(lang, { en: "The whole mock", bn: "পুরো mock" })}
          </Link>
        )}
        {attempt.paper !== "placement" && (
          <p className="text-soft">
            {[
              pick(lang, attempt.title),
              partsName(attempt.parts),
              attempt.screen === "phone" ? pick(lang, { en: "on a phone", bn: "phone-এ" }) : "",
            ]
              .filter(Boolean)
              .join(", ")}
          </p>
        )}
        <h1 className="text-4xl font-bold">
          {attempt.paper === "drill"
            ? pick(lang, { en: "Drill result", bn: "Drill-এর ফল" })
            : pick(lang, {
                en: `${paperName(attempt.paper, attempt.mode).en} result`,
                bn: `${paperName(attempt.paper, attempt.mode).bn}-এর ফল`,
              })}
        </h1>

        {attempt.paper === "placement" ? (
          <Placement lang={lang} raw={raw} max={max} parts={parts.map((part) => part.items)} />
        ) : (
          <Score lang={lang} attempt={attempt} raw={raw} max={max} target={user.settings.targetBand} before={before?.band ?? null} />
        )}
      </div>

      {offer && (
        <section className="max-w-3xl border-l-4 border-accent pl-4">
          <h2 className="text-2xl">{pick(lang, { en: "First, a second try", bn: "আগে আরেকবার চেষ্টা" })}</h2>
          <p className="mt-1 max-w-prose">
            {pick(lang, {
              en: `Try the ${lost} lost ${lost === 1 ? "question" : "questions"} again without a clock, before you look at the answers. Then you know what was lost to time, and what has to be learnt.`,
              bn: `উত্তর দেখার আগে হারানো ${num("bn", lost)}টা প্রশ্ন ঘড়ি ছাড়া আবার করুন। তখন বোঝা যাবে কোনটা সময়ের জন্য গেছে, কোনটা শিখতে হবে।`,
            })}
          </p>
          <Link href={`/attempts/${attempt.id}/second`} className="button button-main mt-3">
            {pick(lang, { en: "Try them again", bn: "আবার চেষ্টা করুন" })}
          </Link>
        </section>
      )}

      {tried && (
        <section className="max-w-3xl">
          <h2 className="text-2xl">{pick(lang, { en: `Where ${lost} marks went`, bn: `${num("bn", lost)}টা নম্বর কোথায় গেল` })}</h2>
          <div className="mt-3">
            <LossBar lang={lang} losses={lossesOf(items.map((item) => ({ ...item, skill, partNo: 0 })))} tried />
          </div>
        </section>
      )}

      {steps.length > 0 && (
        <section className="max-w-3xl">
          <h2 className="text-2xl font-bold">
            {pick(lang, { en: "What to do in the next 7 days", bn: "পরের ৭ দিনে যা করবেন" })}
          </h2>
          <ol className="mt-3 divide-y divide-line overflow-hidden rounded-xl border border-line bg-sheet">
            {steps.map((step, i) => (
              <li key={i} className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 p-4 sm:px-5">
                <div className="min-w-0 grow basis-72">
                  <h3 className="font-semibold">{pick(lang, step.text)}</h3>
                  <p>
                    <Bi lang={lang} text={step.why} />
                  </p>
                </div>
                <Link href={step.href} className="button button-plain">
                  {pick(lang, step.action)}
                </Link>
              </li>
            ))}
          </ol>
        </section>
      )}

      {attempt.paper !== "placement" && types.length > 1 && (
        <section className="max-w-3xl">
          <h2 className="text-2xl font-bold">{pick(lang, { en: "By question type", bn: "প্রশ্নের ধরন অনুযায়ী" })}</h2>
          <ul className="mt-4 grid gap-x-10 gap-y-4 sm:grid-cols-2">
            {types.map((score) => (
              <li key={score.type}>
                <ShareBar
                  lang={lang}
                  label={
                    <Link href={`/practice/${score.type}`} className="link font-normal">
                      {pick(lang, TYPE_NAMES[score.type])}
                    </Link>
                  }
                  right={score.right}
                  total={score.total}
                />
              </li>
            ))}
          </ul>
        </section>
      )}

      {attempt.paper === "reading" && <Times lang={lang} attempt={attempt} parts={parts} />}

      <section>
        <h2 className="text-2xl font-bold">{pick(lang, { en: "Your answers", bn: "আপনার উত্তর" })}</h2>
        <div className="mt-4 grid gap-10">
          {parts.map(({ section, items: partItems }, i) => {
            const right = partItems.filter((item) => item.correct).length;
            const skillName = section.skill === "language" ? "" : SKILL_NAMES[section.skill];
            const name = attempt.paper === "placement" ? skillName : `Part ${section.partNo}`;
            const heading = attempt.paper === "drill" ? section.title : [name, section.title].filter(Boolean).join(": ");
            return (
              <details key={section.id} open={!offer && (parts.length === 1 || i === firstWithMistake(parts))} className="group">
                <summary className="flex min-h-12 items-center justify-between gap-4 border-b-2 border-ink py-2 text-xl font-bold">
                  <span className="flex items-center gap-3">
                    <svg
                      viewBox="0 0 16 16"
                      aria-hidden="true"
                      className="size-4 shrink-0 fill-none stroke-brand stroke-[2.5] group-open:rotate-90"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M5.5 2.5l5.5 5.5-5.5 5.5" />
                    </svg>
                    {heading}
                  </span>
                  <span className="shrink-0 text-base font-normal tabular-nums">
                    {num(lang, right)} / {num(lang, partItems.length)}
                  </span>
                </summary>
                <div className="pt-4">
                  <PartReview
                    lang={lang}
                    section={{
                      id: section.id,
                      skill: section.skill,
                      passage: section.passage,
                      audio: section.audio,
                      audioSeconds: section.audioSeconds,
                      speakers: section.speakers,
                      script: section.script,
                      starts: section.starts,
                    }}
                    items={partItems}
                    attempt={attempt.id}
                    title={attempt.paper === "drill" ? section.title : `${attempt.title.en}, ${heading}`}
                  />
                </div>
              </details>
            );
          })}
        </div>
      </section>
    </div>
  );
}

function firstWithMistake(parts: { items: ReviewItem[] }[]): number {
  return Math.max(
    0,
    parts.findIndex((part) => part.items.some((item) => !item.correct)),
  );
}

function Score({
  lang,
  attempt,
  raw,
  max,
  target,
  before,
}: {
  lang: Lang;
  attempt: Attempt;
  raw: number;
  max: number;
  target: number;
  before: number | null;
}) {
  const whole = max === 40;
  const change = attempt.band !== null && before !== null ? attempt.band - before : null;
  return (
    <>
      <dl className="mt-4 flex flex-wrap gap-x-12 gap-y-4">
        <div>
          <dt className="text-soft">{pick(lang, { en: "Right answers", bn: "সঠিক উত্তর" })}</dt>
          <dd className="text-3xl font-bold tabular-nums">
            {num(lang, raw)} / {num(lang, max)}
          </dd>
        </div>
        {whole ? (
          <div>
            <dt className="text-soft">{pick(lang, { en: "Estimated band", bn: "আনুমানিক band" })}</dt>
            <dd className="text-3xl font-bold">
              {attempt.band === null
                ? pick(lang, { en: "Below 2.5", bn: "২.৫-এর নিচে" })
                : band(lang, attempt.band)}
            </dd>
          </div>
        ) : (
          <div>
            <dt className="text-soft">{pick(lang, { en: "Share", bn: "শতকরা" })}</dt>
            <dd className="text-3xl font-bold tabular-nums">{num(lang, percent(raw, max))}%</dd>
          </div>
        )}
      </dl>
      {whole && attempt.band !== null && (
        <div className="rail-moves mt-4">
          <BandRail lang={lang} target={target} now={attempt.band} previous={before} />
        </div>
      )}
      <p className="mt-2 max-w-prose text-soft">
        {whole ? (
          <>
            {change !== null && (
              <span className="block font-semibold text-ink">
                {change === 0
                  ? pick(lang, { en: "The same band as last time.", bn: "গতবারের সমান band।" })
                  : change > 0
                    ? pick(lang, {
                        en: `Up ${band(lang, change)} since last time.`,
                        bn: `গতবারের চেয়ে ${band(lang, change)} বেশি।`,
                      })
                    : pick(lang, {
                        en: `Down ${band(lang, -change)} since last time.`,
                        bn: `গতবারের চেয়ে ${band(lang, -change)} কম।`,
                      })}
              </span>
            )}
            <Bi
              lang={lang}
              text={{
                en: "The band is an estimate. In the real exam the limits move a little from test to test.",
                bn: "Band-টা আনুমানিক। আসল পরীক্ষায় সীমা test ভেদে একটু বদলায়।",
              }}
            />
          </>
        ) : (
          <Bi
            lang={lang}
            text={{
              ...(attempt.kind === "weekly"
                ? {
                    en: "No band here: a weekly test is shorter and easier than the exam. At 70% or more you are ready for the next week.",
                    bn: "এখানে band নেই: weekly test আসল পরীক্ষার চেয়ে ছোট আর সহজ। ৭০% বা বেশি পেলে পরের সপ্তাহের জন্য তৈরি।",
                  }
                : {
                    en: "A band needs all 40 questions of a paper.",
                    bn: "Band পেতে এক paper-এর ৪০টা প্রশ্নই লাগে।",
                  }),
            }}
          />
        )}
      </p>
    </>
  );
}

function Placement({ lang, raw, max, parts }: { lang: Lang; raw: number; max: number; parts: ReviewItem[][] }) {
  const track = TRACK_NAMES[trackFor(raw)];
  const names = [
    { en: "Grammar and words", bn: "Grammar ও শব্দ" },
    { en: "Reading", bn: "Reading" },
    { en: "Listening", bn: "Listening" },
  ];
  return (
    <>
      <p className="mt-4 text-3xl font-bold">{pick(lang, track.name)}</p>
      <p className="text-xl">
        {pick(lang, {
          en: `${raw} of ${max} right, ${track.level.en}`,
          bn: `${num(lang, max)}টার মধ্যে ${num(lang, raw)}টা ঠিক, ${track.level.bn}`,
        })}
      </p>
      <p className="mt-4 max-w-prose">
        <Bi lang={lang} text={track.advice} />
      </p>
      <ul className="mt-6 grid max-w-md gap-4">
        {parts.map((items, i) => (
          <li key={i}>
            <ShareBar
              lang={lang}
              label={pick(lang, names[i]!)}
              right={items.filter((item) => item.correct).length}
              total={items.length}
            />
          </li>
        ))}
      </ul>
      <p className="mt-6 max-w-prose text-soft">
        <Bi
          lang={lang}
          text={{
            en: "This is a rough starting point from 30 questions, without Writing or Speaking. It is not a band score.",
            bn: "এটা ৩০টা প্রশ্ন থেকে একটা মোটামুটি শুরুর জায়গা, Writing বা Speaking ছাড়া। এটা band score নয়।",
          }}
        />
      </p>
      <Link href="/" className="button button-main mt-6">
        {pick(lang, { en: "Go to your plan", bn: "Plan-এ যান" })}
      </Link>
    </>
  );
}

function Times({
  lang,
  attempt,
  parts,
}: {
  lang: Lang;
  attempt: Attempt;
  parts: { section: { partNo: number; title: string }; items: ReviewItem[] }[];
}) {
  const used = parts.map((part) => attempt.partSeconds[part.section.partNo] ?? 0);
  if (used.every((seconds) => seconds === 0)) return null;
  return (
    <section className="max-w-3xl">
      <h2 className="text-2xl font-bold">{pick(lang, { en: "Time on each passage", bn: "কোন passage-এ কত সময়" })}</h2>
      <table className="mt-3 w-full text-left">
        <thead>
          <tr className="border-b-2 border-line text-soft">
            <th scope="col" className="py-2 font-normal">
              Passage
            </th>
            <th scope="col" className="py-2 text-right font-normal">
              {pick(lang, { en: "Time", bn: "সময়" })}
            </th>
            <th scope="col" className="py-2 text-right font-normal">
              {pick(lang, { en: "Right", bn: "ঠিক" })}
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {parts.map((part, i) => (
            <tr key={part.section.partNo}>
              <th scope="row" className="py-2 font-semibold">
                {num(lang, part.section.partNo)}. {part.section.title}
              </th>
              <td className="py-2 text-right tabular-nums">{clock(used[i]!)}</td>
              <td className="py-2 text-right tabular-nums">
                {num(lang, part.items.filter((item) => item.correct).length)} / {num(lang, part.items.length)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-2 text-soft">
        <Bi
          lang={lang}
          text={{
            en: "Plan on 20 minutes each. The third passage is the hardest, so time saved on the first helps there.",
            bn: "প্রতিটায় ২০ মিনিট ধরুন। তৃতীয়টা সবচেয়ে কঠিন, তাই প্রথমটায় বাঁচানো সময় সেখানে কাজে লাগে।",
          }}
        />
      </p>
    </section>
  );
}
