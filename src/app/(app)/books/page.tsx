import type { Metadata } from "next";

import { Bi } from "@/components/bi";
import { SubmitButton } from "@/components/submit-button";
import { removeBookScore } from "@/features/scores/actions";
import { BookScoreForm } from "@/features/scores/book-form";
import { getBookScores } from "@/features/scores/queries";
import { SKILL_NAMES } from "@/features/tests/labels";
import { requireUser } from "@/lib/auth/session";
import { appToday, formatDate } from "@/lib/dates";
import { band, num, pick, singleLang } from "@/lib/i18n";
import { getLang } from "@/lib/prefs";

export const metadata: Metadata = { title: "Book scores" };

export default async function BooksPage() {
  const user = await requireUser();
  const [lang, scores] = await Promise.all([getLang(), getBookScores(user.id)]);

  return (
    <div className="grid max-w-3xl gap-10">
      <div>
        <h1 className="text-4xl font-bold">{pick(lang, { en: "Book scores", bn: "বইয়ের score" })}</h1>
        <p className="mt-3 max-w-prose">
          <Bi
            lang={lang}
            text={{
              en: "Sit a test from your own book under exam conditions, check it with the answer key, and write the result here. It counts in Progress like a test in the app.",
              bn: "নিজের বই থেকে পরীক্ষার মতো করে test দিন, answer key দিয়ে মেলান, আর ফল এখানে লিখুন। App-এর test-এর মতোই Progress-এ গোনা হবে।",
            }}
          />
        </p>
      </div>

      <BookScoreForm lang={lang} today={appToday()} />

      {scores.length > 0 && (
        <section>
          <h2 className="text-2xl font-bold">{pick(lang, { en: "Your log", bn: "আপনার তালিকা" })}</h2>
          <ul className="mt-3 divide-y divide-line border-y border-line">
            {scores.map((score) => (
              <li key={score.id} className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 py-3">
                <p>
                  <span className="font-semibold">
                    {score.book}, Test {num(lang, score.testNo)}
                  </span>
                  <span className="block text-soft">
                    {SKILL_NAMES[score.skill]}, {formatDate(score.takenOn, singleLang(lang))}
                  </span>
                </p>
                <div className="flex items-center gap-6">
                  <p className="tabular-nums">
                    {score.raw !== null && `${num(lang, score.raw)} / ${num(lang, 40)}, `}
                    <strong>
                      {score.band === null
                        ? pick(lang, { en: "below 2.5", bn: "২.৫-এর নিচে" })
                        : `band ${band(lang, score.band)}`}
                    </strong>
                  </p>
                  <form action={removeBookScore}>
                    <input type="hidden" name="id" value={score.id} />
                    <SubmitButton className="link min-h-9 font-normal">
                      {pick(lang, { en: "Remove", bn: "মুছুন" })}
                    </SubmitButton>
                  </form>
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
