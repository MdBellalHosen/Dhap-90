import type { Metadata } from "next";
import Link from "next/link";

import { Bi } from "@/components/bi";
import { PlaceList } from "@/components/place-list";
import { LEVEL_IDS, LEVELS, TOP_MISTAKES } from "@/features/grammar/levels";
import { isPassed } from "@/features/lessons/marking";
import { getLessons } from "@/features/lessons/queries";
import { getResults } from "@/features/results/queries";
import { examOf } from "@/features/settings/types";
import { Tick } from "@/features/tests/result/part-review";
import { requireUser } from "@/lib/auth/session";
import { num, pick } from "@/lib/i18n";
import { getLang } from "@/lib/prefs";

export const metadata: Metadata = { title: "Grammar" };

export default async function GrammarPage() {
  const user = await requireUser();
  const [lang, lessons, results, checks, slips, verbs, families] = await Promise.all([
    getLang(),
    getLessons(examOf(user.settings)),
    getResults(user.id, "lesson"),
    getResults(user.id, "grammar_check"),
    getResults(user.id, "slips"),
    getResults(user.id, "verbs"),
    getResults(user.id, "families"),
  ]);
  const byId = new Map(lessons.map((lesson) => [lesson.id, lesson]));
  const passed = (id: string) => {
    const result = results.get(id);
    return result ? isPassed(result.last, result.total) : false;
  };
  const all = LEVELS.flatMap((level) => level.lessons).filter((id) => byId.has(id));
  const check = checks.get("level");
  const mine = check ? (check.last === 0 ? "A1" : LEVEL_IDS[check.last - 1]!) : null;
  // Open where the learner is: above the level of the last check, or at the first one that is not finished.
  const open = check
    ? LEVEL_IDS[Math.min(check.last, LEVEL_IDS.length - 1)]
    : (LEVELS.find((level) => level.lessons.some((id) => byId.has(id) && !passed(id)))?.id ?? "A1");

  return (
    <div className="grid max-w-3xl grid-cols-[minmax(0,1fr)] gap-10">
      <div>
        <h1 className="text-4xl">Grammar</h1>
        <p className="mt-3 max-w-prose">
          <Bi
            lang={lang}
            text={{
              en: `${all.length} lessons in six levels, from the first sentence to band 8. Band 8 does not ask for rare grammar. It asks that most of your sentences have no mistake.`,
              bn: `ছয় level-এ ${num("bn", all.length)}টা lesson, প্রথম sentence থেকে band 8 পর্যন্ত। Band 8 কঠিন grammar চায় না, চায় আপনার বেশির ভাগ sentence-এ ভুল না থাকুক।`,
            }}
          />
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
          <Link href="/grammar/check" className={`button max-sm:w-full ${check ? "button-plain" : "button-main"}`}>
            {check
              ? pick(lang, { en: "Check your level again", bn: "আবার level দেখুন" })
              : pick(lang, { en: "Find your grammar level, 10 minutes", bn: "নিজের grammar level দেখুন, ১০ মিনিট" })}
          </Link>
          {check && <p>{pick(lang, { en: `Last time: ${check.last === 0 ? "before " : ""}${mine}.`, bn: `গতবার: ${mine}${check.last === 0 ? "-এর আগে" : ""}।` })}</p>}
        </div>
      </div>

      <section>
        <h2 className="text-2xl">{pick(lang, { en: "All lessons by level", bn: "Level ধরে সব lesson" })}</h2>
        <div className="mt-3 border-t border-line">
          {LEVELS.map((level) => {
            const list = level.lessons.flatMap((id) => byId.get(id) ?? []);
            const done = list.filter((lesson) => passed(lesson.id)).length;
            return (
              <details key={level.id} id={level.id} open={level.id === open} className="group scroll-mt-4 border-b border-line">
                <summary className="grid cursor-pointer grid-cols-[3.25rem_minmax(0,1fr)_auto] items-center gap-3 py-3.5">
                  <span className="font-wide text-2xl text-brand">{level.id}</span>
                  <span>
                    <span className="block font-semibold">{pick(lang, level.name)}</span>
                    <span className="block text-[0.9375rem] text-soft">{pick(lang, level.about)}</span>
                  </span>
                  <span className="text-right text-soft tabular-nums">
                    {num(lang, done)} / {num(lang, list.length)}
                    <span aria-hidden="true" className="mt-1 block h-1.5 w-16 overflow-hidden rounded-sm bg-line">
                      <span className="block h-full bg-correct" style={{ width: `${(done / Math.max(list.length, 1)) * 100}%` }} />
                    </span>
                  </span>
                </summary>
                <ol className="divide-y divide-line border-t border-line pb-2 sm:pl-16">
                  {list.map((lesson) => {
                    const result = results.get(lesson.id);
                    const ok = passed(lesson.id);
                    return (
                      <li key={lesson.id} className="flex items-center justify-between gap-4 py-2">
                        <span>
                          <Link href={`/lessons/${lesson.id}`} className="link">
                            {pick(lang, lesson.title)}
                          </Link>
                          {lang === "both" && lesson.title.bn !== lesson.title.en && (
                            <span lang="bn" className="block text-soft">
                              {lesson.title.bn}
                            </span>
                          )}
                        </span>
                        {result && (
                          <span className={`flex shrink-0 gap-1.5 font-semibold tabular-nums ${ok ? "text-correct" : "text-wrong"}`}>
                            <Tick right={ok} />
                            {num(lang, result.last)} / {num(lang, result.total)}
                          </span>
                        )}
                      </li>
                    );
                  })}
                </ol>
              </details>
            );
          })}
        </div>
      </section>

      <section>
        <h2 className="text-2xl">{pick(lang, { en: "Ten mistakes to end first", bn: "আগে যে দশটা ভুল বন্ধ করবেন" })}</h2>
        <p className="mt-1 max-w-prose">
          {pick(lang, {
            en: "The ones Bangla speakers make most, in the order found in",
            bn: "বাংলাভাষীদের সবচেয়ে বেশি হওয়া ভুল, ক্রমটা নেওয়া",
          })}{" "}
          <a href="https://core.ac.uk/download/233146731.pdf" className="link">
            {pick(lang, { en: "a study of exam scripts in Dhaka", bn: "ঢাকার পরীক্ষার খাতা নিয়ে এক গবেষণা থেকে" })}
          </a>
          {pick(lang, { en: ". Ending one of them lifts your score more than learning something rare.", bn: "। নতুন কঠিন কিছু শেখার চেয়ে এর একটা বন্ধ করলে score বেশি বাড়ে।" })}
        </p>
        <ol className="mt-3 divide-y divide-line border-y border-line">
          {TOP_MISTAKES.map((mistake, i) => (
            <li key={mistake.wrong} className="grid grid-cols-[2rem_minmax(0,1fr)] gap-x-2 py-3">
              <span className="font-wide text-xl text-brand tabular-nums">{num(lang, i + 1)}</span>
              <div>
                <h3 className="font-semibold">{pick(lang, mistake.name)}</h3>
                <p lang="en" className="text-wrong line-through decoration-1">
                  {mistake.wrong}
                </p>
                <p lang="en" className="font-semibold text-correct">
                  {mistake.right}
                </p>
                <p className="mt-1 flex flex-wrap gap-x-5 gap-y-1">
                  {mistake.lessons.map((id) => {
                    const lesson = byId.get(id);
                    return (
                      lesson && (
                        <Link key={id} href={`/lessons/${id}`} className="link py-0.5 text-[0.9375rem]">
                          {pick(lang, lesson.title)}
                        </Link>
                      )
                    );
                  })}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section>
        <h2 className="mb-3 text-2xl">{pick(lang, { en: "Exercises and tables", bn: "Exercise আর table" })}</h2>
        <PlaceList
          lang={lang}
          items={[
            {
              href: "/common-mistakes",
              name: { en: "Correct ten sentences", bn: "দশটা sentence ঠিক করুন" },
              about: { en: "New ones each time, from what Bangla speakers get wrong.", bn: "প্রতিবার নতুন, বাংলাভাষীদের সাধারণ ভুল থেকে।" },
              note: score(lang, slips.get("all")),
            },
            {
              href: "/grammar/words",
              name: { en: "One word, four forms", bn: "এক শব্দ, চার রূপ" },
              about: { en: "produce, production, productive, productively.", bn: "produce, production, productive, productively।" },
              note: score(lang, families.get("all")),
            },
            {
              href: "/grammar/verbs",
              name: { en: "Irregular verbs", bn: "Irregular verb" },
              about: { en: "go, went, gone: grouped by pattern, with practice.", bn: "go, went, gone: ধরন ধরে সাজানো, practice সহ।" },
              note: verbs.size > 0 ? `${num(lang, verbs.size)}` : undefined,
            },
            {
              href: "/grammar/tables",
              name: { en: "Tables to look up", bn: "দেখে নেওয়ার table" },
              about: { en: "12 tenses, articles, prepositions, linking words. You can print them.", bn: "১২টা tense, article, preposition, linking word। Print করা যায়।" },
            },
            {
              href: "/bangla-to-english",
              name: { en: "From Bangla to English", bn: "বাংলা থেকে ইংরেজি" },
              about: { en: "Build a sentence step by step.", bn: "ধাপে ধাপে sentence বানান।" },
            },
          ]}
        />
      </section>
    </div>
  );
}

const score = (lang: Parameters<typeof num>[0], result?: { last: number; total: number }) =>
  result && `${num(lang, result.last)} / ${num(lang, result.total)}`;
