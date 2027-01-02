import type { Metadata } from "next";
import Link from "next/link";

import { Bi } from "@/components/bi";
import { isPassed } from "@/features/lessons/marking";
import { getLessons, type LessonSummary } from "@/features/lessons/queries";
import { examOf } from "@/features/settings/types";
import { getPlan } from "@/features/plan/queries";
import { situationOn } from "@/features/plan/schedule";
import { getResults, type PracticeSummary } from "@/features/results/queries";
import { Tick } from "@/features/tests/result/part-review";
import { requireUser } from "@/lib/auth/session";
import { appToday } from "@/lib/dates";
import { type Lang, num, pick, type Text } from "@/lib/i18n";
import { getLang } from "@/lib/prefs";

export const metadata: Metadata = { title: "Lessons" };

const weekOf = (lesson: LessonSummary) => Math.ceil((lesson.dayNo ?? 1) / 7);

export default async function LessonsPage() {
  const user = await requireUser();
  const [lang, lessons, results, plan] = await Promise.all([
    getLang(),
    getLessons(examOf(user.settings)),
    getResults(user.id, "lesson"),
    getPlan(user.id),
  ]);
  const intro = lessons.filter((lesson) => lesson.kind === "intro");
  // Those without a day are in the Grammar section only.
  const grammar = lessons.filter((lesson) => lesson.kind === "grammar" && lesson.dayNo !== null);
  const skills = lessons.filter((lesson) => lesson.kind === "skill");
  const advanced = lessons.filter((lesson) => lesson.kind === "advanced");
  const own = lessons.filter((lesson) => lesson.kind === "own");
  const introLeft = intro.find((lesson) => !results.has(lesson.id));
  const situation = situationOn(plan, appToday());
  const day = situation.kind === "today" || situation.kind === "missed" ? situation.today[0]! : 1;
  const openWeek = Math.ceil(day / 7);

  return (
    <div className="grid max-w-3xl gap-12">
      <div>
        <h1 className="text-4xl font-bold">{pick(lang, { en: "Lessons", bn: "Lesson" })}</h1>
        {lessons.length === 0 && (
          <p className="mt-3">
            {pick(lang, {
              en: "The lessons are not in the database yet. Redeploy the app in Vercel, then open this page again. On your own computer, run npm run db:seed.",
              bn: "Database-এ এখনও lesson নেই। Vercel-এ redeploy করে এই page আবার খুলুন। নিজের PC-তে হলে npm run db:seed চালান।",
            })}
          </p>
        )}
      </div>

      {intro.length > 0 && (
        <section>
          <h2 className="text-2xl font-bold">{pick(lang, { en: "Start here: what IELTS is", bn: "এখান থেকে শুরু: IELTS কী" })}</h2>
          <p className="mt-2 max-w-prose">
            <Bi
              lang={lang}
              text={{
                en: "For anyone who knows nothing about the exam. About two hours in all, before Day 1.",
                bn: "যিনি পরীক্ষাটা নিয়ে কিছুই জানেন না তার জন্য। মোট প্রায় দুই ঘণ্টা, দিন ১-এর আগে।",
              }}
            />
          </p>
          {introLeft && (
            <Link href={`/lessons/${introLeft.id}`} className="button button-main mt-4">
              {results.size === 0 || introLeft === intro[0]
                ? pick(lang, { en: "Start the first lesson", bn: "প্রথম lesson শুরু করুন" })
                : pick(lang, { en: `Carry on: ${introLeft.title.en}`, bn: `চালিয়ে যান: ${introLeft.title.bn}` })}
            </Link>
          )}
          <List lang={lang} lessons={intro} results={results} />
        </section>
      )}

      {grammar.length > 0 && (
        <section>
          <h2 className="text-2xl font-bold">
            {pick(lang, { en: "Grammar, from zero to advanced", bn: "Grammar, শূন্য থেকে advanced" })}
          </h2>
          <p className="mt-2 max-w-prose">
            <Bi
              lang={lang}
              text={{
                en: `${grammar.length} lessons, one for each study day. Under 80% in the questions, a lesson comes back in your review.`,
                bn: `${num("bn", grammar.length)}টা lesson, প্রতিটা পড়ার দিনে একটা। প্রশ্নে ৮০%-এর কম পেলে lesson-টা review-তে আবার আসে।`,
              }}
            />
          </p>
          <Weeks lang={lang} lessons={grammar} results={results} openWeek={openWeek} />
          <p className="mt-4">
            <Link href="/grammar" className="link">
              {pick(lang, { en: "All grammar by level, with more lessons and a level check", bn: "Level ধরে সব grammar, আরও lesson আর level check" })}
            </Link>
          </p>
        </section>
      )}

      {skills.length > 0 && (
        <section>
          <h2 className="text-2xl font-bold">
            {pick(lang, { en: "The four skills, step by step", bn: "চার skill, ধাপে ধাপে" })}
          </h2>
          <p className="mt-2 max-w-prose">
            <Bi
              lang={lang}
              text={{
                en: "Listening and Reading begin here in week 1, and then go on in the question types and drills. Writing and Speaking have their own lessons up to week 10, each with something to write or say.",
                bn: "Listening আর Reading সপ্তাহ ১-এ এখানে শুরু, তারপর প্রশ্নের ধরন আর drill-এ চলে। Writing আর Speaking-এর নিজের lesson আছে সপ্তাহ ১০ পর্যন্ত, প্রতিটায় কিছু লিখতে বা বলতে হয়।",
              }}
            />
          </p>
          <Weeks lang={lang} lessons={skills} results={results} openWeek={openWeek} />
        </section>
      )}

      {advanced.length > 0 && (
        <section id="advanced">
          <h2 className="text-2xl font-bold">{pick(lang, { en: "From band 7 to 8", bn: "Band 7 থেকে 8" })}</h2>
          <p className="mt-2 max-w-prose">
            <Bi
              lang={lang}
              text={{
                en: `${advanced.length} lessons on what still costs marks when the rest goes well, three for each skill. They are not in the 90-day plan: open them when your tests say 6.5 or more in that skill.`,
                bn: `${num("bn", advanced.length)}টা lesson, প্রতি skill-এ তিনটা: বাকি সব ভালো হলেও যেখানে নম্বর কাটে। এগুলো ৯০ দিনের plan-এ নেই। কোনো skill-এ test-এ 6.5 বা বেশি এলে সেটারগুলো খুলুন।`,
              }}
            />
          </p>
          <List lang={lang} lessons={advanced} results={results} />
        </section>
      )}

      {own.length > 0 && (
        <section>
          <h2 className="text-2xl font-bold">{pick(lang, { en: "Made for you in the chat", bn: "Chat-এ আপনার জন্য বানানো" })}</h2>
          <List lang={lang} lessons={own} results={results} />
        </section>
      )}

      {lessons.length > 0 && (
        <p className="max-w-prose border-t border-line pt-6 text-soft">
          <Bi
            lang={lang}
            text={{
              en: "AI wrote these lessons and the word list, and a program checked them, but no teacher has read them yet. If something looks wrong, check it in a grammar book or a dictionary.",
              bn: "এই lesson আর শব্দের তালিকা AI লিখেছে, program মিলিয়ে দেখেছে, কিন্তু কোনো শিক্ষক এখনও পড়ে দেখেননি। কিছু ভুল মনে হলে grammar বই বা dictionary-তে মিলিয়ে নিন।",
            }}
          />
        </p>
      )}
    </div>
  );
}

type State = "passed" | "weak" | "new";

function state(result: PracticeSummary | undefined): State {
  if (!result) return "new";
  return isPassed(result.last, result.total) ? "passed" : "weak";
}

const STATES: Record<State, Text> = {
  passed: { en: "done", bn: "হয়েছে" },
  weak: { en: "do again", bn: "আবার করুন" },
  new: { en: "", bn: "" },
};

function Weeks({
  lang,
  lessons,
  results,
  openWeek,
}: {
  lang: Lang;
  lessons: LessonSummary[];
  results: Map<string, PracticeSummary>;
  openWeek: number;
}) {
  return (
    <div className="mt-4 border-t border-line">
      {[...Map.groupBy(lessons, weekOf)].map(([week, list]) => {
        const passed = list.filter((lesson) => state(results.get(lesson.id)) === "passed").length;
        return (
          <details key={week} open={week === openWeek} className="border-b border-line">
            <summary className="flex min-h-12 cursor-pointer items-center justify-between gap-4 py-2 font-semibold">
              <span>
                {pick(lang, { en: `Week ${week}`, bn: `সপ্তাহ ${num("bn", week)}` })}
                <span className="ml-3 font-normal text-soft">
                  {pick(lang, {
                    en: `Days ${list[0]!.dayNo} to ${list.at(-1)!.dayNo}`,
                    bn: `দিন ${num("bn", list[0]!.dayNo!)} থেকে ${num("bn", list.at(-1)!.dayNo!)}`,
                  })}
                </span>
              </span>
              <span className="shrink-0 font-normal text-soft tabular-nums">
                {num(lang, passed)} / {num(lang, list.length)}
              </span>
            </summary>
            <List lang={lang} lessons={list} results={results} />
          </details>
        );
      })}
    </div>
  );
}

function List({ lang, lessons, results }: { lang: Lang; lessons: LessonSummary[]; results: Map<string, PracticeSummary> }) {
  return (
    <ol className="mt-3 divide-y divide-line">
      {lessons.map((lesson) => {
        const result = results.get(lesson.id);
        const how = state(result);
        return (
          <li key={lesson.id} className="grid grid-cols-[1fr_auto] items-center gap-4 py-2.5">
            <span>
              <Link href={`/lessons/${lesson.id}`} className="link">
                {pick(lang, lesson.title)}
              </Link>
              <span className="block text-soft">
                {lesson.dayNo !== null && lesson.kind !== "intro" && (
                  <>{pick(lang, { en: `Day ${lesson.dayNo}`, bn: `দিন ${num("bn", lesson.dayNo)}` })}, </>
                )}
                {pick(lang, { en: `${lesson.minutes} min`, bn: `${num("bn", lesson.minutes)} মিনিট` })}
              </span>
            </span>
            {result && (
              <span className={`flex items-center gap-2 font-semibold ${how === "passed" ? "text-correct" : "text-wrong"}`}>
                {how === "passed" && <Tick right />}
                {result.total > 0 && (
                  <span className="tabular-nums">
                    {num(lang, result.last)} / {num(lang, result.total)}
                  </span>
                )}
                <span className={how === "passed" && result.total > 0 ? "sr-only" : ""}>{pick(lang, STATES[how])}</span>
              </span>
            )}
          </li>
        );
      })}
    </ol>
  );
}
