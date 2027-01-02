import type { Metadata } from "next";
import Link from "next/link";

import { PlaceList } from "@/components/place-list";
import { SubmitButton } from "@/components/submit-button";
import { nextPaperOf } from "@/features/mock/actions";
import { getRuns, type MockRun } from "@/features/mock/queries";
import { bandRange } from "@/features/scoring/feedback-view";
import { examOf } from "@/features/settings/types";
import { SKILL_NAMES } from "@/features/tests/labels";
import { lastOf, mockBand, PAPERS } from "@/features/tests/mock";
import { getFinished, getTests } from "@/features/tests/queries";
import { requireUser } from "@/lib/auth/session";
import { formatDate, todayIn } from "@/lib/dates";
import { band, num, pick, singleLang } from "@/lib/i18n";
import { getLang } from "@/lib/prefs";

export const metadata: Metadata = { title: "Mock Test" };

const openOf = (run: MockRun) => PAPERS.find((paper) => !run.papers[paper]?.submittedAt);

export default async function MockPage() {
  const user = await requireUser();
  const [lang, tests, runs, finished] = await Promise.all([getLang(), getTests(), getRuns(user.id), getFinished(user.id)]);
  const exam = examOf(user.settings);
  const full = tests.filter((test) => test.kind === "full");
  const isNew = (id: string) => !finished.some((one) => one.testId === id) && !runs.some((run) => run.testId === id);
  const open = runs.find((run) => openOf(run));
  const next = full.find((test) => isNew(test.id)) ?? full[0];
  const zone = process.env.APP_TIMEZONE?.trim() || "Asia/Dhaka";

  return (
    <div className="grid max-w-3xl grid-cols-[minmax(0,1fr)] gap-10">
      <section className="cloth overflow-hidden rounded-t-lg">
        <div className="p-4 sm:p-6">
          <h1 className="text-[clamp(2.25rem,1.6rem+3vw,3.5rem)] leading-tight">Mock Test</h1>
          <p className="mt-1 max-w-prose text-lg">
            {pick(lang, {
              en: "Listening, Reading and Writing without a break, then Speaking: 2 hours and 45 minutes. Each score comes at once, and then the AI says what to improve first.",
              bn: "Listening, Reading আর Writing একটানা, তারপর Speaking: ২ ঘণ্টা ৪৫ মিনিট। প্রতিটার score সঙ্গে সঙ্গে, তারপর AI বলবে আগে কী ঠিক করতে হবে।",
            })}
          </p>
          {open ? (
            <form action={nextPaperOf} className="mt-4">
              <input type="hidden" name="run" value={open.id} />
              <p className="mb-2 text-on-cloth-soft">{pick(lang, open.title)}</p>
              <SubmitButton className="button button-main max-sm:w-full">
                {pick(lang, {
                  en: `Carry on with ${SKILL_NAMES[openOf(open)!]}`,
                  bn: `${SKILL_NAMES[openOf(open)!]} থেকে চালিয়ে যান`,
                })}
              </SubmitButton>
            </form>
          ) : (
            next && (
              <Link href={`/mock/${next.id}`} className="button button-main mt-4 max-sm:w-full">
                {pick(lang, { en: `Get ready: ${next.title.en}`, bn: `তৈরি হোন: ${next.title.bn}` })}
              </Link>
            )
          )}
        </div>
        <div className="cloth-edge" aria-hidden="true" />
      </section>

      {runs.length > 0 && (
        <section>
          <h2 className="text-2xl">{pick(lang, { en: "Your mocks", bn: "আপনার mock" })}</h2>
          <ul className="mt-3 divide-y divide-line border-y border-line">
            {runs.map((run) => (
              <li key={run.id}>
                <Link href={`/mock/run/${run.id}`} className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-4 py-3">
                  <span className="font-semibold text-brand">{pick(lang, run.title)}</span>
                  <span className="text-right font-wide text-xl tabular-nums">{run.overall !== null ? band(lang, run.overall) : ""}</span>
                  <span className="col-span-2 flex flex-wrap gap-x-4 text-soft">
                    <span>{formatDate(todayIn(zone, run.startedAt), singleLang(lang))}</span>
                    {PAPERS.map((paper) => {
                      const one = run.papers[paper];
                      if (!one?.submittedAt) return null;
                      return (
                        <span key={paper} className="tabular-nums">
                          {SKILL_NAMES[paper][0]} {one.band === null ? "–" : one.raw !== null ? band(lang, one.band) : bandRange(lang, one.band)}
                        </span>
                      );
                    })}
                    {Object.values(run.papers).some((one) => one.screen === "phone") && <span>{pick(lang, { en: "on a phone", bn: "phone-এ" })}</span>}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section>
        <h2 className="text-2xl">{pick(lang, { en: "All the tests", bn: "সব test" })}</h2>
        <p className="mt-1 max-w-prose">
          {pick(lang, {
            en: "A test is new only once. In the plan, 1 to 4 belong to Days 28, 56, 84 and 90. Use 5 to 8 when you want one more.",
            bn: "একটা test নতুন থাকে একবারই। Plan-এ ১ থেকে ৪ আছে দিন ২৮, ৫৬, ৮৪ আর ৯০-এ। বাড়তি লাগলে ৫ থেকে ৮ নিন।",
          })}
        </p>
        <ul className="mt-3 divide-y divide-line border-y border-line">
          {full.map((test) => {
            const overall = mockBand(finished, { test, exam });
            const done = PAPERS.filter((paper) => lastOf(finished, { test, exam }, paper)).length;
            return (
              <li key={test.id}>
                <Link href={`/mock/${test.id}`} className="flex min-h-13 items-center justify-between gap-4 py-2">
                  <span className="text-lg font-semibold text-brand">{pick(lang, test.title)}</span>
                  <span className={overall === null ? "text-soft" : "font-semibold"}>
                    {overall !== null
                      ? `Band ${band(lang, overall)}`
                      : done > 0
                        ? pick(lang, { en: `${done} of 4 papers`, bn: `৪টার ${num("bn", done)}টা paper` })
                        : pick(lang, { en: "New", bn: "নতুন" })}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <section>
        <h2 className="mb-3 text-2xl">{pick(lang, { en: "Shorter, or one paper", bn: "ছোট করে, বা একটা paper" })}</h2>
        <PlaceList
          lang={lang}
          items={[
            {
              href: "/tests",
              name: { en: "Weekly tests, short tests, single papers", bn: "সাপ্তাহিক test, ছোট test, আলাদা paper" },
              about: { en: "Twenty-five to sixty minutes each.", bn: "প্রতিটা পঁচিশ থেকে ষাট মিনিট।" },
            },
            {
              href: "/practice",
              name: { en: "One question type", bn: "এক ধরনের প্রশ্ন" },
              about: { en: "Short drills for the type that costs you most.", bn: "যে ধরনে বেশি নম্বর যায়, তার ছোট drill।" },
            },
            {
              href: "/exam-day",
              name: { en: "Exam day", bn: "পরীক্ষার দিন" },
              about: { en: "What happens in the real exam, hour by hour.", bn: "আসল পরীক্ষায় ঘণ্টা ধরে কী হয়।" },
            },
          ]}
        />
      </section>
    </div>
  );
}
