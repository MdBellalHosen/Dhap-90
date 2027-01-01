import type { Metadata } from "next";
import Link from "next/link";

import { Bi } from "@/components/bi";
import { SubmitButton } from "@/components/submit-button";
import { discardAttempt } from "@/features/tests/actions";
import { paperName, partsName, TRACK_NAMES } from "@/features/tests/labels";
import { type FinishedAttempt, getFinished, getTests, getUnfinished, type TestSummary } from "@/features/tests/queries";
import { StartButton } from "@/features/tests/start-button";
import { secondsAllowed } from "@/features/tests/timing";
import { requireUser } from "@/lib/auth/session";
import { band, type Lang, num, pick } from "@/lib/i18n";
import { getLang } from "@/lib/prefs";

export const metadata: Metadata = { title: "Tests" };

const WEEKLY = {
  en: "For Day 7. Half the length of the exam, and easier: it checks what the first week taught. Writing and Speaking for that day are lessons in the plan.",
  bn: "দিন ৭-এর জন্য। পরীক্ষার অর্ধেক, আর সহজ: প্রথম সপ্তাহে যা শিখলেন সেটাই দেখে। ওই দিনের Writing আর Speaking আছে plan-এর lesson হিসেবে।",
};

export default async function TestsPage() {
  const user = await requireUser();
  const [lang, tests, finished, unfinished] = await Promise.all([
    getLang(),
    getTests(),
    getFinished(user.id),
    getUnfinished(user.id),
  ]);
  const placement = tests.find((test) => test.kind === "placement");
  // The shorter ones first.
  const whole = [...tests.filter((test) => test.kind === "weekly"), ...tests.filter((test) => test.kind === "full")];
  const { track } = user.settings;

  return (
    <div className="grid max-w-3xl gap-12">
      <h1 className="text-4xl font-bold">{pick(lang, { en: "Tests", bn: "Test" })}</h1>

      {tests.length === 0 && (
        <p>
          {pick(lang, {
            en: "The tests are not in the database yet. Run npm run db:seed, then open this page again.",
            bn: "Database-এ এখনও test নেই। npm run db:seed চালান, তারপর এই page আবার খুলুন।",
          })}
        </p>
      )}

      {unfinished.length > 0 && (
        <section className="-mt-4">
          <h2 className="text-2xl font-bold">{pick(lang, { en: "Not handed in yet", bn: "এখনও জমা দেননি" })}</h2>
          <ul className="mt-3 divide-y divide-line overflow-hidden rounded-xl border border-line bg-sheet">
            {unfinished.map((attempt) => (
              <li key={attempt.id} className="flex flex-wrap items-center justify-between gap-3 p-4 sm:px-5">
                <p>
                  <span className="font-semibold">{pick(lang, attempt.title)}</span>
                  <span className="block text-soft">
                    {[pick(lang, paperName(attempt.paper, attempt.mode)), partsName(attempt.parts)]
                      .filter(Boolean)
                      .join(", ")}
                  </span>
                </p>
                <div className="flex flex-wrap gap-3">
                  <Link href={`/attempts/${attempt.id}`} className="button button-main">
                    {pick(lang, { en: "Carry on", bn: "চালিয়ে যান" })}
                  </Link>
                  <form action={discardAttempt}>
                    <input type="hidden" name="id" value={attempt.id} />
                    <SubmitButton className="button button-plain">
                      {pick(lang, { en: "Throw away", bn: "বাদ দিন" })}
                    </SubmitButton>
                  </form>
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}

      {placement && (
        <section>
          <h2 className="text-2xl font-bold">{pick(lang, { en: "Find your level", bn: "নিজের level জানুন" })}</h2>
          <p className="mt-2 max-w-prose">
            {track ? (
              pick(lang, {
                en: `Last time: ${TRACK_NAMES[track].name.en}, ${TRACK_NAMES[track].level.en}.`,
                bn: `গতবার: ${TRACK_NAMES[track].name.bn}, ${TRACK_NAMES[track].level.bn}।`,
              })
            ) : (
              <Bi
                lang={lang}
                text={{
                  en: "30 questions, about 25 minutes: grammar, reading and listening. It tells you where to start in the 90-day plan.",
                  bn: "৩০টা প্রশ্ন, প্রায় ২৫ মিনিট: grammar, reading আর listening। ৯০ দিনের plan কোথা থেকে শুরু করবেন তা বলে দেবে।",
                }}
              />
            )}
          </p>
          <div className="mt-4">
            <StartButton testId={placement.id} paper="placement" mode="test" plain={Boolean(track)}>
              {track
                ? pick(lang, { en: "Take it again", bn: "আবার দিন" })
                : pick(lang, { en: "Take the Placement Test", bn: "Placement Test দিন" })}
            </StartButton>
          </div>
        </section>
      )}

      {whole.map((test) => (
        <section key={test.id}>
          <h2 className="text-2xl font-bold">{pick(lang, test.title)}</h2>
          <div className="mt-3 divide-y divide-line overflow-hidden rounded-xl border border-line bg-sheet">
            {(["listening", "reading"] as const).map((paper) => (
              <Paper
                key={paper}
                lang={lang}
                test={test}
                paper={paper}
                last={finished.find((one) => one.testId === test.id && one.paper === paper && one.mode === "test" && !one.parts)}
              />
            ))}
          </div>
          <p className="mt-3 max-w-prose text-soft">
            <Bi
              lang={lang}
              text={test.kind === "weekly" ? WEEKLY : {
                en: "Keep the whole test for a day when you can sit it under exam conditions. Practising its parts first would show you the answers. For daily practice, use the drills under Practice.",
                bn: "পুরো test-টা রাখুন এমন দিনের জন্য, যেদিন পরীক্ষার মতো বসে দিতে পারবেন। আগে অংশগুলো practice করলে উত্তর জানা হয়ে যাবে। রোজকার practice-এর জন্য Practice পাতার drill করুন।",
              }}
            />
          </p>
        </section>
      ))}

      <section>
        <h2 className="text-2xl font-bold">{pick(lang, { en: "Practise one question type", bn: "এক ধরনের প্রশ্ন practice" })}</h2>
        <p className="mt-2 max-w-prose">
          <Bi
            lang={lang}
            text={{
              en: "Short drills for all 16 kinds of question, with the way to answer each one.",
              bn: "১৬ ধরনের প্রশ্নের ছোট ছোট drill, সাথে প্রতিটার উত্তর দেওয়ার কৌশল।",
            }}
          />
        </p>
        <Link href="/practice" className="button button-plain mt-4">
          {pick(lang, { en: "Open practice", bn: "Practice খুলুন" })}
        </Link>
      </section>

      <section className="border-t border-line pt-6 text-soft">
        <h2 className="font-semibold">{pick(lang, { en: "About these questions", bn: "এই প্রশ্নগুলো নিয়ে" })}</h2>
        <p className="mt-1 max-w-prose">
          <Bi
            lang={lang}
            text={{
              en: "They are new, and come from no book. AI wrote them and a program checked them, but no teacher has read them yet. The voices are made by a computer. If an answer looks wrong to you, trust the passage. For a measure of your level, take the official practice tests too.",
              bn: "এগুলো নতুন লেখা, কোনো বই থেকে নেওয়া নয়। AI লিখেছে, program মিলিয়ে দেখেছে, কিন্তু কোনো শিক্ষক এখনও পড়ে দেখেননি। কণ্ঠগুলো computer-এর তৈরি। কোনো উত্তর ভুল মনে হলে passage-কেই ঠিক ধরুন। নিজের মান যাচাই করতে অফিসিয়াল practice test-ও দিন।",
            }}
          />
        </p>
      </section>
    </div>
  );
}

function Paper({
  lang,
  test,
  paper,
  last,
}: {
  lang: Lang;
  test: TestSummary;
  paper: "listening" | "reading";
  last?: FinishedAttempt;
}) {
  const sections = test.sections.filter((section) => section.skill === paper);
  const questions = sections.reduce((sum, section) => sum + section.questions, 0);
  const minutes = Math.round((secondsAllowed(paper, "test", sections) ?? 0) / 60);
  const name = paper === "listening" ? "Listening" : "Reading";

  return (
    <div className="grid gap-4 p-4 sm:px-5">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <div>
          <h3 className="text-xl font-bold">{name}</h3>
          <p className="text-soft">
            {pick(lang, {
              en: `${questions} questions, ${minutes} minutes`,
              bn: `${num("bn", questions)}টা প্রশ্ন, ${num("bn", minutes)} মিনিট`,
            })}
          </p>
          {last && (
            <p>
              <Link href={`/attempts/${last.id}/result`} className="link">
                {pick(lang, { en: "Last result", bn: "শেষ ফল" })}: {num(lang, last.raw ?? 0)} / {num(lang, last.max ?? 0)}
                {last.band !== null && `, band ${band(lang, last.band)}`}
              </Link>
            </p>
          )}
        </div>
        <StartButton testId={test.id} paper={paper} mode="test">
          {pick(lang, { en: `Take the ${name} test`, bn: `${name} test দিন` })}
        </StartButton>
      </div>
      <details>
        <summary className="link inline-block min-h-9">
          {pick(lang, { en: "Practise one part, without a clock", bn: "সময় ছাড়া এক অংশ practice করুন" })}
        </summary>
        <ul className="mt-2 grid gap-2">
          {sections.map((section) => (
            <li key={section.partNo} className="flex flex-wrap items-center justify-between gap-3">
              <span>
                {num(lang, section.partNo)}. <span lang="en">{section.title}</span>
              </span>
              <StartButton testId={test.id} paper={paper} mode="practice" part={section.partNo} plain>
                {pick(lang, { en: `Practise Part ${section.partNo}`, bn: `Part ${num("bn", section.partNo)} practice` })}
              </StartButton>
            </li>
          ))}
        </ul>
      </details>
    </div>
  );
}
