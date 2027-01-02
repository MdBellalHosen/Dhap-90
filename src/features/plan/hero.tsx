import Link from "next/link";

import { Weave } from "@/components/weave";
import type { LessonSummary } from "@/features/lessons/queries";
import { formatDate } from "@/lib/dates";
import { type Lang, num, pick, singleLang } from "@/lib/i18n";

import { taskPlace } from "./places";
import type { PlanEntry } from "./queries";

const TESTS = ["weekly_test", "full_mock", "final_mock"];

/** The 90 days as one strip of cloth: today in gold, and the next thing to do under it. */
export function Hero({
  lang,
  plan,
  day,
  today,
  lessons,
}: {
  lang: Lang;
  plan: PlanEntry[];
  /** The one day of today, if there is exactly one. */
  day: PlanEntry | null;
  today: string;
  lessons: LessonSummary[];
}) {
  const finished = plan.filter((one) => one.done).length;
  const task = day?.tasks.find((one) => one.required && !day.tasksDone.includes(one.key));
  const place = day && task ? taskPlace(day, task, lessons) : null;
  const both = lang === "both";

  return (
    <section className="cloth overflow-hidden rounded-t-lg">
      <div className="p-4 sm:p-6">
        <p className="text-on-cloth-soft">{formatDate(today, singleLang(lang))}</p>
        <h1 className="text-[clamp(2.25rem,1.6rem+3vw,3.5rem)] leading-tight">
          {day
            ? pick(lang, { en: `Day ${day.dayNo}`, bn: `দিন ${num("bn", day.dayNo)}` })
            : pick(lang, { en: `${finished} of 90 days`, bn: `৯০ দিনের ${num("bn", finished)}` })}
        </h1>
        {day && (
          <p className="text-lg">
            {pick(lang, day.title)}
            {both && (
              <span lang="bn" className="block text-base text-on-cloth-soft">
                {day.title.bn}
              </span>
            )}
          </p>
        )}
        <Link
          href="/plan"
          className="mt-4 block rounded-sm"
          aria-label={pick(lang, { en: `All 90 days. ${finished} finished.`, bn: `৯০ দিনের সব কাজ। ${num("bn", finished)} দিন শেষ।` })}
        >
          <Weave
            days={plan.map((one) => ({ dayNo: one.dayNo, done: one.done, test: TESTS.includes(one.kind) }))}
            today={day?.dayNo ?? null}
          />
        </Link>
        <p className="mt-2 text-[0.9375rem] text-on-cloth-soft">
          {pick(lang, {
            en: "Each finished day weaves one motif. Stars are test days.",
            bn: "এক দিন শেষ হলে একটা নকশা বোনা হয়। তারা মানে test-এর দিন।",
          })}
        </p>
        {place && task && (
          <Link href={place.href} className="button button-main mt-4 max-sm:w-full">
            {day!.tasksDone.length === 0
              ? pick(lang, { en: `Start: ${task.title.en}`, bn: `শুরু করুন: ${task.title.bn}` })
              : pick(lang, { en: `Next: ${task.title.en}`, bn: `এরপর: ${task.title.bn}` })}
          </Link>
        )}
      </div>
      <div className="cloth-edge" aria-hidden="true" />
    </section>
  );
}
