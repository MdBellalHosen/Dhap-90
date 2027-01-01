import type { Metadata } from "next";
import Link from "next/link";

import { Bi } from "@/components/bi";
import { ShareBar } from "@/components/share-bar";
import { SubmitButton } from "@/components/submit-button";
import { removeMistake } from "@/features/mistakes/actions";
import { AddMistakeForm } from "@/features/mistakes/add-form";
import { getMistakes, type OpenMistake } from "@/features/mistakes/queries";
import { LOG_NAMES, REASONS, TYPE_NAMES } from "@/features/tests/labels";
import type { Reason } from "@/features/tests/marking";
import { requireUser } from "@/lib/auth/session";
import { appToday, formatDate } from "@/lib/dates";
import { type Lang, num, pick, singleLang } from "@/lib/i18n";
import { getLang } from "@/lib/prefs";

export const metadata: Metadata = { title: "Mistakes" };

export default async function MistakesPage() {
  const user = await requireUser();
  const [lang, { open, fixed }] = await Promise.all([getLang(), getMistakes(user.id)]);
  const today = appToday();
  const due = open.filter((mistake) => mistake.dueOn <= today);
  const later = open.filter((mistake) => mistake.dueOn > today);

  const reasons = new Map<Reason, number>();
  for (const { reason } of open) if (reason) reasons.set(reason, (reasons.get(reason) ?? 0) + 1);
  const counted = [...reasons].sort((a, b) => b[1] - a[1]);
  const total = counted.reduce((sum, [, times]) => sum + times, 0);

  return (
    <div className="grid max-w-3xl gap-10">
      <div>
        <h1 className="text-4xl font-bold">{pick(lang, { en: "Mistakes", bn: "ভুলের তালিকা" })}</h1>
        <p className="mt-3 max-w-prose">
          <Bi
            lang={lang}
            text={{
              en: "Every wrong answer comes back after 2, 7 and 21 days. Get it right three times in a row, and it is fixed.",
              bn: "প্রতিটা ভুল ২, ৭ আর ২১ দিন পর আবার আসে। পরপর তিনবার ঠিক হলে সেটা শেষ।",
            }}
          />
        </p>
        {due.length > 0 ? (
          <Link href={`/mistakes/${due[0]!.id}`} className="button button-main mt-5">
            {pick(lang, {
              en: due.length === 1 ? "Redo 1 mistake" : `Redo ${due.length} mistakes`,
              bn: `${num("bn", due.length)}টা ভুল আবার করুন`,
            })}
          </Link>
        ) : (
          <p className="mt-5 font-semibold">
            {open.length === 0
              ? pick(lang, {
                  en: "Nothing here yet. Wrong answers from lessons, drills and tests arrive by themselves.",
                  bn: "এখনও কিছু নেই। Lesson, drill আর test-এর ভুল নিজে থেকেই এখানে আসবে।",
                })
              : pick(lang, { en: "Nothing to redo today.", bn: "আজ আবার করার কিছু নেই।" })}
          </p>
        )}
        {fixed > 0 && (
          <p className="mt-3 text-soft">
            {pick(lang, { en: `${fixed} fixed so far.`, bn: `এখন পর্যন্ত ${num("bn", fixed)}টা শেষ।` })}
          </p>
        )}
      </div>

      {total >= 5 && counted.length > 1 && (
        <section className="max-w-md">
          <h2 className="text-2xl font-bold">{pick(lang, { en: "Why marks are lost", bn: "নম্বর কেন যায়" })}</h2>
          <ul className="mt-4 grid gap-4">
            {counted.map(([reason, times]) => (
              <li key={reason}>
                <ShareBar lang={lang} label={pick(lang, REASONS[reason])} right={times} total={total} />
              </li>
            ))}
          </ul>
        </section>
      )}

      {due.length > 0 && <List lang={lang} title={pick(lang, { en: "For today", bn: "আজকের জন্য" })} items={due} />}
      {later.length > 0 && (
        <List lang={lang} title={pick(lang, { en: "Coming back later", bn: "পরে আসবে" })} items={later} dates />
      )}

      <section>
        <h2 className="text-2xl font-bold">{pick(lang, { en: "Add one yourself", bn: "নিজে একটা যোগ করুন" })}</h2>
        <p className="mt-1 mb-4">
          <Bi
            lang={lang}
            text={{
              en: "From your books, your essays or a speaking practice.",
              bn: "বই, essay বা speaking practice থেকে।",
            }}
          />
        </p>
        <AddMistakeForm lang={lang} />
      </section>
    </div>
  );
}

function List({ lang, title, items, dates = false }: { lang: Lang; title: string; items: OpenMistake[]; dates?: boolean }) {
  return (
    <section>
      <h2 className="text-2xl font-bold">{title}</h2>
      <ul className="mt-3 divide-y divide-line border-y border-line">
        {items.map((mistake) => (
          <li key={mistake.id} className="flex items-start justify-between gap-4 py-3">
            <div className="min-w-0">
              <Link href={`/mistakes/${mistake.id}`} className="link" lang="en">
                {mistake.text}
              </Link>
              <p className="text-soft">
                {[
                  mistake.type ? pick(lang, TYPE_NAMES[mistake.type]) : LOG_NAMES[mistake.skill],
                  mistake.test && pick(lang, mistake.test),
                  mistake.reason && mistake.reason !== "wrong" && pick(lang, REASONS[mistake.reason]).toLowerCase(),
                  mistake.timesWrong > 1 &&
                    pick(lang, { en: `wrong ${mistake.timesWrong} times`, bn: `${num("bn", mistake.timesWrong)} বার ভুল` }),
                  dates && formatDate(mistake.dueOn, singleLang(lang)),
                ]
                  .filter(Boolean)
                  .join(", ")}
              </p>
            </div>
            <form action={removeMistake}>
              <input type="hidden" name="id" value={mistake.id} />
              <SubmitButton className="link min-h-9 font-normal">
                {pick(lang, { en: "Remove", bn: "মুছুন" })}
                <span className="sr-only">: {mistake.text}</span>
              </SubmitButton>
            </form>
          </li>
        ))}
      </ul>
    </section>
  );
}
