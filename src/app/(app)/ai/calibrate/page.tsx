import { asc, eq } from "drizzle-orm";
import type { Metadata } from "next";
import Link from "next/link";

import { Bi } from "@/components/bi";
import { SubmitButton } from "@/components/submit-button";
import { getDb } from "@/db";
import { calibrationEssays } from "@/db/schema";
import { EssayForm, MeasureButton } from "@/features/scoring/calibrate-view";
import { applyCalibration, dropCalibration, removeEssay } from "@/features/scoring/calibration";
import { RULES } from "@/features/scoring/instructions";
import { calibrate } from "@/features/scoring/rules";
import { requireUser } from "@/lib/auth/session";
import { band, num, pick } from "@/lib/i18n";
import { getLang } from "@/lib/prefs";

export const metadata: Metadata = { title: "Calibration" };

const FEWEST = 5;

export default async function CalibratePage() {
  const user = await requireUser();
  const [lang, essays] = await Promise.all([
    getLang(),
    getDb().select().from(calibrationEssays).where(eq(calibrationEssays.userId, user.id)).orderBy(asc(calibrationEssays.id)),
  ]);
  const measured = essays.filter((essay) => essay.given !== null && essay.rules === RULES);
  const models = [...Map.groupBy(measured, (essay) => essay.model!)].sort((a, b) => b[1].length - a[1].length);
  const [model, list] = models[0] ?? [];
  const result = list && calibrate(list.map((essay) => ({ known: essay.known, given: essay.given! })));
  const { calibration } = user.settings;

  return (
    <div className="grid max-w-3xl grid-cols-[minmax(0,1fr)] gap-10">
      <div>
        <Link href="/ai" className="link">
          {pick(lang, { en: "AI and changes", bn: "AI ও পরিবর্তন" })}
        </Link>
        <h1 className="mt-1 text-4xl font-bold">Calibration</h1>
        <p className="mt-3 max-w-prose">
          <Bi
            lang={lang}
            text={{
              en: "An AI can be too kind or too strict. Put in 5 to 10 essays whose band was given by an examiner, for example sample answers with examiner comments from official practice material or your own books. Then see how far the AI is off, and correct it.",
              bn: "AI বেশি নরম বা বেশি কড়া হতে পারে। Examiner-এর band দেওয়া ৫ থেকে ১০টা essay দিন, যেমন অফিসিয়াল practice বা নিজের বইয়ের examiner comment সহ নমুনা উত্তর। তারপর দেখুন AI কতটা দূরে, আর সেটা ঠিক করে নিন।",
            }}
          />
        </p>
      </div>

      {essays.length > 0 && (
        <section>
          <h2 className="text-2xl font-bold">{pick(lang, { en: "Your essays", bn: "আপনার essay" })}</h2>
          <div className="mt-3 overflow-x-auto" tabIndex={0} role="group" aria-label="Essays">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b-2 border-line text-soft">
                  <th scope="col" className="py-2 pr-4 font-normal">{pick(lang, { en: "Essay", bn: "Essay" })}</th>
                  <th scope="col" className="py-2 pr-4 text-right font-normal">Examiner</th>
                  <th scope="col" className="py-2 pr-4 text-right font-normal">AI</th>
                  <th scope="col" className="py-2">
                    <span className="sr-only">{pick(lang, { en: "Remove", bn: "বাদ দিন" })}</span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {essays.map((essay) => (
                  <tr key={essay.id}>
                    <th scope="row" className="py-2 pr-4 font-normal">
                      <span className="line-clamp-2">
                        Task {essay.part}: {essay.question}
                      </span>
                    </th>
                    <td className="py-2 pr-4 text-right tabular-nums">{band(lang, essay.known)}</td>
                    <td className="py-2 pr-4 text-right font-semibold tabular-nums">
                      {essay.given !== null && essay.rules === RULES ? band(lang, essay.given) : "–"}
                    </td>
                    <td className="py-2 text-right">
                      <form action={removeEssay}>
                        <input type="hidden" name="id" value={essay.id} />
                        <SubmitButton className="link min-h-9">{pick(lang, { en: "Remove", bn: "বাদ দিন" })}</SubmitButton>
                      </form>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-5">
            <MeasureButton lang={lang} ids={essays.map((essay) => essay.id)} />
          </div>
        </section>
      )}

      {result && model && (
        <section>
          <h2 className="text-2xl font-bold">{pick(lang, { en: "How far off it is", bn: "কতটা দূরে" })}</h2>
          <p className="mt-2 max-w-prose">
            {pick(lang, {
              en: `${model} missed the examiner's band by ${result.missed.toFixed(2)} on average, over ${result.count} essays. ${
                result.offset === 0
                  ? "It is neither too kind nor too strict."
                  : `It is too ${result.offset > 0 ? "strict" : "kind"}: a correction of ${result.offset > 0 ? "+" : ""}${result.offset} would fit.`
              }`,
              bn: `${num("bn", result.count)}টা essay-তে ${model} গড়ে ${num("bn", Number(result.missed.toFixed(2)))} band ভুল করেছে। ${
                result.offset === 0
                  ? "বেশি নরমও নয়, কড়াও নয়।"
                  : `এটা বেশি ${result.offset > 0 ? "কড়া" : "নরম"}: ${result.offset > 0 ? "+" : "-"}${num("bn", Math.abs(result.offset))} ঠিক করলে মেলে।`
              }`,
            })}
          </p>
          {result.count < FEWEST ? (
            <p className="mt-2 text-soft">
              {pick(lang, {
                en: `With fewer than ${FEWEST} essays this is only chance. Add more before you use it.`,
                bn: "৫টার কম essay-তে এটা কাকতালীয়ও হতে পারে। ব্যবহারের আগে আরও যোগ করুন।",
              })}
            </p>
          ) : (
            <div className="mt-4 flex flex-wrap items-center gap-4">
              <form action={applyCalibration}>
                <SubmitButton>{pick(lang, { en: "Use this correction", bn: "এই সংশোধন ব্যবহার করুন" })}</SubmitButton>
              </form>
              {calibration && (
                <form action={dropCalibration}>
                  <SubmitButton className="button button-plain">{pick(lang, { en: "Use no correction", bn: "সংশোধন ছাড়াই থাক" })}</SubmitButton>
                </form>
              )}
            </div>
          )}
          {calibration && (
            <p className="mt-3 font-semibold text-petrol" role="status">
              {pick(lang, {
                en: `In use: ${calibration.offset > 0 ? "+" : ""}${calibration.offset} for ${calibration.model}.`,
                bn: `চালু আছে: ${calibration.model}-এর জন্য ${calibration.offset >= 0 ? "+" : "-"}${num("bn", Math.abs(calibration.offset))}।`,
              })}
            </p>
          )}
        </section>
      )}

      <section>
        <h2 className="mb-4 text-2xl font-bold">{pick(lang, { en: "Add an essay", bn: "Essay যোগ করুন" })}</h2>
        <EssayForm lang={lang} />
      </section>
    </div>
  );
}
