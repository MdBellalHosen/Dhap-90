import type { Metadata } from "next";
import Link from "next/link";

import { Bi } from "@/components/bi";
import { PrintButton } from "@/components/print-button";
import { ShareBar } from "@/components/share-bar";
import { countDue } from "@/features/mistakes/queries";
import { getPlan } from "@/features/plan/queries";
import { type Now, nextSteps, weakest } from "@/features/report/advice";
import { getWeek, type Week } from "@/features/report/week";
import { SKILL_NAMES, TYPE_NAMES } from "@/features/tests/labels";
import { countWordsDue } from "@/features/words/queries";
import { requireUser } from "@/lib/auth/session";
import { addDays, appToday, type DateString } from "@/lib/dates";
import { band, type Lang, num, pick, singleLang, type Text } from "@/lib/i18n";
import { getLang } from "@/lib/prefs";

export const metadata: Metadata = { title: "Weekly report" };

/** A year back is further than the plan goes. */
const OLDEST = 52;

const shortDate = (date: DateString, lang: Lang, parts: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat(singleLang(lang) === "bn" ? "bn-BD" : "en-GB", { timeZone: "UTC", ...parts }).format(new Date(`${date}T00:00:00Z`));

/** The usual short form of Thursday in Bangla is too wide for a phone. */
const dayName = (date: DateString, lang: Lang) => {
  const name = shortDate(date, lang, { weekday: "short" });
  return name === "বৃহস্পতি" ? "বৃহঃ" : name;
};

export default async function ReportPage({ searchParams }: { searchParams: Promise<{ back?: string }> }) {
  const user = await requireUser();
  const asked = Number((await searchParams).back ?? 0);
  const back = Number.isInteger(asked) && asked >= 0 && asked <= OLDEST ? asked : 0;
  const today = appToday();
  const to = addDays(today, -7 * back);
  const [lang, week, before, plan, wordsDue, mistakesDue] = await Promise.all([
    getLang(),
    getWeek(user.id, to),
    getWeek(user.id, addDays(to, -7)),
    getPlan(user.id),
    countWordsDue(user.id),
    countDue(user.id),
  ]);
  const now: Now = {
    missed: plan.filter((day) => day.date < today && !day.done).length,
    wordsDue,
    mistakesDue,
    day: plan.find((day) => day.date === today)?.dayNo ?? null,
  };
  const active = week.days.filter((day) => day.active).length;
  const activeBefore = before.days.filter((day) => day.active).length;
  const empty = active === 0;
  const weak = weakest(week);
  const range = `${shortDate(week.from, lang, { day: "numeric", month: "long" })} ${pick(lang, { en: "to", bn: "থেকে" })} ${shortDate(week.to, lang, { day: "numeric", month: "long" })}`;

  const rows: { name: Text; now: number; before: number | null }[] = [
    { name: { en: "Days with study", bn: "যত দিন পড়েছেন" }, now: active, before: activeBefore },
    { name: { en: "Plan days finished", bn: "Plan-এর শেষ হওয়া দিন" }, now: week.plan.done, before: before.plan.done },
    { name: { en: "Lessons", bn: "Lesson" }, now: week.lessons, before: before.lessons },
    { name: { en: "Short practices", bn: "ছোট অনুশীলন" }, now: week.practice, before: before.practice },
    { name: { en: "Listening and Reading sittings", bn: "Listening ও Reading test বা drill" }, now: week.tests.listening + week.tests.reading, before: before.tests.listening + before.tests.reading },
    { name: { en: "Pieces of writing", bn: "লেখা" }, now: week.essays, before: before.essays },
    { name: { en: "Minutes of speaking", bn: "যত মিনিট বলেছেন" }, now: week.spoken, before: before.spoken },
    // Only the last review of a word is kept, so an older week would look smaller than it was.
    { name: { en: "Words reviewed", bn: "ঝালাই করা শব্দ" }, now: week.words, before: null },
    { name: { en: "Mistakes put right", bn: "ঠিক করা ভুল" }, now: week.mistakes.fixed, before: before.mistakes.fixed },
  ];

  return (
    <div className="grid max-w-3xl grid-cols-[minmax(0,1fr)] gap-12">
      <div>
        <h1 className="text-4xl font-bold">{pick(lang, { en: "Weekly report", bn: "সাপ্তাহিক রিপোর্ট" })}</h1>
        <p className="mt-2 text-xl">{range}</p>
        <nav aria-label={pick(lang, { en: "Other weeks", bn: "অন্য সপ্তাহ" })} className="mt-3 flex flex-wrap gap-x-8 print:hidden">
          {back < OLDEST && (
            <Link href={`/report?back=${back + 1}`} className="link py-2">
              {pick(lang, { en: "The week before", bn: "আগের সপ্তাহ" })}
            </Link>
          )}
          {back > 0 && (
            <Link href={back === 1 ? "/report" : `/report?back=${back - 1}`} className="link py-2">
              {pick(lang, { en: "The week after", bn: "পরের সপ্তাহ" })}
            </Link>
          )}
        </nav>
      </div>

      {empty ? (
        <p className="max-w-prose">
          <Bi
            lang={lang}
            text={{
              en: "Nothing was done in these seven days. One short lesson is enough to begin again.",
              bn: "এই সাত দিনে কিছু করা হয়নি। আবার শুরু করতে একটা ছোট lesson-ই যথেষ্ট।",
            }}
          />
        </p>
      ) : (
        <>
          <DaysChart lang={lang} week={week} active={active} />

          <section>
            <h2 className="text-2xl font-bold">{pick(lang, { en: "What you did", bn: "যা করেছেন" })}</h2>
            <table className="mt-3 w-full border-collapse">
              <thead>
                <tr className="border-b border-line text-left text-soft">
                  <th scope="col" className="py-2 font-normal">
                    <span className="sr-only">{pick(lang, { en: "What", bn: "কী" })}</span>
                  </th>
                  <th scope="col" className="w-24 py-2 pl-2 text-right font-normal">
                    {pick(lang, { en: "This week", bn: "এ সপ্তাহে" })}
                  </th>
                  <th scope="col" className="w-24 py-2 pl-2 text-right font-normal">
                    {pick(lang, { en: "Before", bn: "তার আগে" })}
                  </th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.name.en} className="border-b border-line">
                    <th scope="row" className="py-2 pr-4 text-left font-normal">
                      {pick(lang, row.name)}
                    </th>
                    <td className="py-2 text-right font-bold tabular-nums">{num(lang, row.now)}</td>
                    <td className="py-2 text-right text-soft tabular-nums">{row.before === null ? "" : num(lang, row.before)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          {week.scores.length > 0 && (
            <section>
              <h2 className="text-2xl font-bold">{pick(lang, { en: "Whole tests", bn: "পুরো test" })}</h2>
              <ul className="mt-3 divide-y divide-line border-y border-line">
                {week.scores.map((score) => (
                  <li key={score.key} className="flex flex-wrap items-baseline justify-between gap-x-6 py-2">
                    {score.href ? (
                      <Link href={score.href} className="link">
                        {SKILL_NAMES[score.skill]}
                      </Link>
                    ) : (
                      <span className="font-semibold">{SKILL_NAMES[score.skill]}</span>
                    )}
                    <span className="tabular-nums">
                      <strong>band {band(lang, score.band)}</strong>
                      {score.before !== null && (
                        <span className="text-soft">
                          {pick(lang, { en: `, before that ${band("en", score.before)}`, bn: `, তার আগে ${band("bn", score.before)}` })}
                        </span>
                      )}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-2 max-w-prose text-soft">
                <Bi
                  lang={lang}
                  text={{
                    en: "One test can be half a band up or down by chance. Look at three or more before you worry or celebrate.",
                    bn: "একটা test কপালগুণে আধা band ওপরে-নিচে হতে পারে। চিন্তা বা আনন্দের আগে অন্তত তিনটা দেখুন।",
                  }}
                />
              </p>
            </section>
          )}

          {weak.length > 0 && (
            <section>
              <h2 className="text-2xl font-bold">{pick(lang, { en: "Where marks were lost", bn: "কোথায় নম্বর গেছে" })}</h2>
              <ul className="mt-4 grid gap-4">
                {weak.map((row) => (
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
        </>
      )}

      {back === 0 && (
        <section>
          <h2 className="text-2xl font-bold">{pick(lang, { en: "Do this next", bn: "এবার যা করবেন" })}</h2>
          <ul className="mt-3 divide-y divide-line border-y border-line">
            {nextSteps(week, now).map((step) => (
              <li key={step.key}>
                <Link href={step.href} className="block py-3">
                  <span className="link">{pick(lang, step.text)}</span>
                  {lang === "both" && (
                    <span lang="bn" className="block text-soft">
                      {step.text.bn}
                    </span>
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <div className="flex flex-wrap items-center gap-x-8 gap-y-3 print:hidden">
        <PrintButton lang={lang} plain />
        <Link href="/settings#reminder" className="link py-2">
          {pick(lang, { en: "Get this every Friday", bn: "প্রতি শুক্রবার এটা পান" })}
        </Link>
      </div>
    </div>
  );
}

/** A bar for the minutes of each day. A day with study outside the plan has a mark and no bar. */
function DaysChart({ lang, week, active }: { lang: Lang; week: Week; active: number }) {
  const most = Math.max(60, ...week.days.map((day) => day.minutes));
  const hours = Math.round((week.plan.minutes / 60) * 2) / 2;
  return (
    <section>
      <h2 className="text-2xl font-bold">
        {pick(lang, {
          en: `You studied on ${active} of 7 days`,
          bn: `৭ দিনের ${num("bn", active)} দিন পড়েছেন`,
        })}
      </h2>
      {week.plan.minutes > 0 && (
        <p className="mt-1 text-soft">
          {pick(lang, {
            en: `The tasks you ticked are planned for about ${num("en", hours)} ${hours === 1 ? "hour" : "hours"}.`,
            bn: `যেসব কাজে টিক দিয়েছেন, সেগুলোর পরিকল্পিত সময় প্রায় ${num("bn", hours)} ঘণ্টা।`,
          })}
        </p>
      )}
      <ol className="mt-5 grid grid-cols-7 gap-1.5 sm:gap-3">
        {week.days.map((day) => (
          <li key={day.date}>
            <span className="sr-only">
              {shortDate(day.date, lang, { weekday: "long" })}
              {": "}
              {day.minutes > 0
                ? pick(lang, { en: `${day.minutes} minutes`, bn: `${num("bn", day.minutes)} মিনিট` })
                : day.active
                  ? pick(lang, { en: "study outside the plan", bn: "plan-এর বাইরে পড়া" })
                  : pick(lang, { en: "no study", bn: "পড়া হয়নি" })}
            </span>
            <span aria-hidden="true" className="grid grid-cols-[minmax(0,1fr)] justify-items-center gap-1 text-center">
              <span className="flex h-32 w-full flex-col items-center justify-end gap-1">
                {day.minutes > 0 ? (
                  <>
                    <span className="text-[0.9375rem] tabular-nums">{num(lang, day.minutes)}</span>
                    <span className="w-full max-w-12 rounded-t bg-petrol" style={{ height: `${Math.max(4, (day.minutes / most) * 80)}%` }} />
                  </>
                ) : (
                  <span className={`mb-1 size-2.5 rounded-full ${day.active ? "bg-petrol" : "border border-soft"}`} />
                )}
              </span>
              <span className="w-full border-t border-line pt-1 text-[0.9375rem]">{dayName(day.date, lang)}</span>
            </span>
          </li>
        ))}
      </ol>
      <p className="mt-2 text-soft">
        {pick(lang, {
          en: "Planned minutes of the tasks you ticked. A filled dot is study outside the plan, an empty one is a day without study.",
          bn: "টিক দেওয়া কাজের পরিকল্পিত মিনিট। ভরাট ফোঁটা মানে plan-এর বাইরে পড়া, খালি ফোঁটা মানে সেদিন পড়া হয়নি।",
        })}
      </p>
    </section>
  );
}
