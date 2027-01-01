import type { Metadata } from "next";
import Link from "next/link";

import { Bi } from "@/components/bi";
import { isPassed } from "@/features/lessons/marking";
import { getLessons } from "@/features/lessons/queries";
import { examOf } from "@/features/settings/types";
import { countDue, nextDue } from "@/features/mistakes/queries";
import { getResults } from "@/features/results/queries";
import { countWordsDue } from "@/features/words/queries";
import { requireUser } from "@/lib/auth/session";
import { num, pick, type Text } from "@/lib/i18n";
import { getLang } from "@/lib/prefs";

export const metadata: Metadata = { title: "Review" };

/** Everything that comes back today: words, mistakes and weak lessons. */
export default async function ReviewPage() {
  const user = await requireUser();
  const [lang, words, mistakes, first, lessons, results] = await Promise.all([
    getLang(),
    countWordsDue(user.id),
    countDue(user.id),
    nextDue(user.id, 0),
    getLessons(examOf(user.settings)),
    getResults(user.id, "lesson"),
  ]);
  const weak = lessons.filter((lesson) => {
    const result = results.get(lesson.id);
    return lesson.kind !== "intro" && result !== undefined && !isPassed(result.last, result.total);
  });
  const rows: { count: number; href: string; name: Text; about: Text }[] = [
    {
      count: words,
      href: "/words/review",
      name: { en: "Words", bn: "শব্দ" },
      about: { en: "One question for each word.", bn: "প্রতিটা শব্দে একটা প্রশ্ন।" },
    },
    {
      count: mistakes,
      href: `/mistakes/${first ?? ""}`,
      name: { en: "Mistakes", bn: "ভুল" },
      about: { en: "From lessons, drills and tests.", bn: "Lesson, drill আর test থেকে।" },
    },
  ];
  const nothing = words + mistakes + weak.length === 0;

  return (
    <div className="max-w-2xl">
      <h1 className="text-4xl font-bold">{pick(lang, { en: "Review", bn: "Review" })}</h1>
      <p className="mt-3">
        {nothing ? (
          <Bi
            lang={lang}
            text={{
              en: "Nothing is due today. Words come back the day after you learn them, mistakes after two days.",
              bn: "আজ কিছু বাকি নেই। শব্দ আসে শেখার পরদিন, ভুল আসে দুই দিন পর।",
            }}
          />
        ) : (
          <Bi
            lang={lang}
            text={{
              en: "Do the words first: they take about ten seconds each.",
              bn: "আগে শব্দগুলো করুন: প্রতিটায় প্রায় দশ সেকেন্ড লাগে।",
            }}
          />
        )}
      </p>
      {!nothing && (
        <ul className="mt-6 divide-y divide-line overflow-hidden rounded-xl border border-line bg-sheet">
          {rows
            .filter((row) => row.count > 0)
            .map((row, i) => (
              <li key={row.href} className="flex flex-wrap items-center justify-between gap-3 p-4 sm:px-5">
                <p>
                  <span className="text-xl font-semibold">
                    {pick(lang, row.name)}: {num(lang, row.count)}
                  </span>
                  <span className="block text-soft">{pick(lang, row.about)}</span>
                </p>
                <Link href={row.href} className={`button ${i === 0 ? "button-main" : "button-plain"}`}>
                  {pick(lang, { en: "Start", bn: "শুরু করুন" })}
                  <span className="sr-only">: {pick(lang, row.name)}</span>
                </Link>
              </li>
            ))}
        </ul>
      )}
      {weak.length > 0 && (
        <section className="mt-8">
          <h2 className="text-2xl font-bold">{pick(lang, { en: "Lessons under 80%", bn: "৮০%-এর কম পাওয়া lesson" })}</h2>
          <ul className="mt-2 divide-y divide-line border-y border-line">
            {weak.map((lesson) => {
              const result = results.get(lesson.id)!;
              return (
                <li key={lesson.id} className="flex items-center justify-between gap-4 py-2">
                  <Link href={`/lessons/${lesson.id}`} className="link inline-flex min-h-10 items-center">
                    {pick(lang, lesson.title)}
                  </Link>
                  <span className="font-semibold tabular-nums">
                    {num(lang, result.last)} / {num(lang, result.total)}
                  </span>
                </li>
              );
            })}
          </ul>
        </section>
      )}
      <p className="mt-8">
        <Link href="/" className="link">
          {pick(lang, { en: "Back to today", bn: "আজকের কাজে ফিরুন" })}
        </Link>
      </p>
    </div>
  );
}
