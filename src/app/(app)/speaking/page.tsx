import type { Metadata } from "next";
import Link from "next/link";

import { Bi } from "@/components/bi";
import { SubmitButton } from "@/components/submit-button";
import { startInterview } from "@/features/prompts/actions";
import { getBank, getPrompts } from "@/features/prompts/queries";
import { type Prompt, TOPICS } from "@/features/prompts/types";
import { deleteOldSound } from "@/features/scoring/actions";
import { bandRange } from "@/features/scoring/feedback-view";
import { getSoundSize } from "@/features/scoring/queries";
import { getFinished } from "@/features/tests/queries";
import { getDb } from "@/db";
import { requireUser } from "@/lib/auth/session";
import { formatDate, todayIn } from "@/lib/dates";
import { type Lang, num, pick, singleLang, type Text } from "@/lib/i18n";
import { getLang } from "@/lib/prefs";

export const metadata: Metadata = { title: "Speaking" };

const HELPERS: { href: string; name: Text; about: Text }[] = [
  {
    href: "/talk",
    name: { en: "Talk with the examiner", bn: "Examiner-এর সাথে কথা" },
    about: { en: "The AI hears your answer and asks on from there.", bn: "AI আপনার উত্তর শুনে সেখান থেকেই পরের প্রশ্ন করে।" },
  },
  {
    href: "/pronunciation",
    name: { en: "Pronunciation Lab", bn: "Pronunciation Lab" },
    about: { en: "f and p, v and b, z and j, th, s and sh, and the stress of words.", bn: "f ও p, v ও b, z ও j, th, s ও sh, আর শব্দের stress।" },
  },
  {
    href: "/shadowing",
    name: { en: "Shadowing", bn: "Shadowing" },
    about: { en: "Listen, say it at the same time, and compare.", bn: "শুনুন, সাথে সাথে বলুন, তারপর মেলান।" },
  },
];

/** When the recordings take more than this, it is time to clear some. */
const MUCH = 150_000_000;

export default async function SpeakingPage() {
  const user = await requireUser();
  const [lang, bank, finished, sound] = await Promise.all([
    getLang(),
    getBank("speaking"),
    getFinished(user.id),
    getSoundSize(user.id),
  ]);
  const sittings = finished.filter((one) => one.paper === "speaking").slice(0, 8);
  const names = new Map(
    (await getPrompts(getDb(), sittings.flatMap((one) => one.prompts?.slice(-1) ?? []))).map((prompt) => [prompt.id, prompt.title]),
  );
  const done = new Set(finished.flatMap((one) => one.prompts ?? []));
  const zone = process.env.APP_TIMEZONE?.trim() || "Asia/Dhaka";
  const size = Math.max(1, Math.round(sound.bytes / 1_000_000));

  return (
    <div className="grid max-w-3xl grid-cols-[minmax(0,1fr)] gap-12">
      <div>
        <h1 className="text-4xl font-bold">Speaking</h1>
        <p className="mt-3 max-w-prose">
          <Bi
            lang={lang}
            text={{
              en: "The examiner asks, you answer aloud, and afterwards you can listen to yourself and see what to correct. Each time the questions are different.",
              bn: "Examiner প্রশ্ন করবেন, আপনি মুখে উত্তর দেবেন, পরে নিজের কথা শুনে দেখবেন কী ঠিক করতে হবে। প্রতিবার আলাদা প্রশ্ন আসে।",
            }}
          />
        </p>
        <form action={startInterview} className="mt-5">
          <SubmitButton>{pick(lang, { en: "Start a full interview, 11 to 14 minutes", bn: "পুরো interview শুরু করুন, ১১ থেকে ১৪ মিনিট" })}</SubmitButton>
        </form>
        <p className="mt-4">
          <Link href="/talk" className="link py-1">
            {pick(lang, { en: "Or practise a talk: the AI asks about what you say", bn: "বা কথা চালানো অনুশীলন করুন: আপনি যা বলবেন, AI তা নিয়েই প্রশ্ন করবে" })}
          </Link>
        </p>
      </div>

      {sittings.length > 0 && (
        <section>
          <h2 className="text-2xl font-bold">{pick(lang, { en: "Your interviews", bn: "আপনার interview" })}</h2>
          <ul className="mt-3 divide-y divide-line overflow-hidden rounded-xl border border-line bg-sheet">
            {sittings.map((one) => (
              <li key={one.id}>
                <Link href={`/attempts/${one.id}/result`} className="flex flex-wrap items-baseline justify-between gap-x-6 p-4 hover:bg-petrol-wash sm:px-5">
                  <span>
                    <span className="font-semibold text-petrol">
                      {pick(lang, one.testId === "bank" ? (names.get(one.prompts?.at(-1) ?? "") ?? one.title) : one.title)}
                    </span>
                    <span className="block text-soft">
                      {formatDate(todayIn(zone, one.submittedAt), singleLang(lang))}
                      {one.parts && `, Part ${one.parts.join(", ")}`}
                    </span>
                  </span>
                  <span className="font-semibold">{one.band !== null && bandRange(lang, one.band)}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <List
        lang={lang}
        done={done}
        title={{ en: "Cue cards, with Part 3", bn: "Cue card, Part 3 সহ" }}
        prompts={bank.filter((prompt) => prompt.part === 2)}
      />
      <List
        lang={lang}
        done={done}
        title={{ en: "Part 1 topics", bn: "Part 1-এর topic" }}
        prompts={bank.filter((prompt) => prompt.part === 1)}
      />

      <section>
        <h2 className="text-2xl font-bold">{pick(lang, { en: "Help with speaking", bn: "বলার সাহায্য" })}</h2>
        <ul className="mt-3 divide-y divide-line border-y border-line">
          {HELPERS.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="block py-3">
                <span className="text-lg font-semibold text-petrol">{pick(lang, item.name)}</span>
                <span className="block">
                  <Bi lang={lang} text={item.about} />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {sound.count > 0 && (
        <section className="border-t border-line pt-6 text-soft">
          <h2 className="font-semibold">{pick(lang, { en: "Your recordings", bn: "আপনার recording" })}</h2>
          <p className="mt-1 max-w-prose">
            {pick(lang, {
              en: `${sound.count} recordings take about ${size} MB of your database.`,
              bn: `${num("bn", sound.count)}টা recording আপনার database-এর প্রায় ${num("bn", size)} MB নিচ্ছে।`,
            })}{" "}
            {sound.bytes > MUCH &&
              pick(lang, {
                en: "The free plan has 500 MB in all, so delete the old ones now.",
                bn: "Free plan-এ সব মিলিয়ে 500 MB, তাই পুরোনোগুলো এখনই মুছুন।",
              })}
          </p>
          <form action={deleteOldSound} className="mt-2">
            <SubmitButton className="link">
              {pick(lang, {
                en: "Delete the sound of recordings older than 30 days",
                bn: "৩০ দিনের পুরোনো recording-এর শব্দ মুছুন",
              })}
            </SubmitButton>
          </form>
          <p className="mt-1">
            {pick(lang, { en: "The words, scores and feedback stay.", bn: "লেখা, score আর feedback থেকে যাবে।" })}
          </p>
        </section>
      )}
    </div>
  );
}

function List({ lang, title, prompts, done }: { lang: Lang; title: Text; prompts: Prompt[]; done: Set<string> }) {
  return (
    <section>
      <h2 className="text-2xl font-bold">{pick(lang, title)}</h2>
      <ul className="mt-3 divide-y divide-line border-y border-line">
        {prompts.map((prompt) => (
          <li key={prompt.id}>
            <Link href={`/speaking/${prompt.id}`} className="flex min-h-11 flex-wrap items-baseline justify-between gap-x-4 py-2">
              <span className="link">{pick(lang, prompt.title)}</span>
              <span className="text-soft">
                {done.has(prompt.id) ? pick(lang, { en: "Done", bn: "করা হয়েছে" }) : pick(lang, TOPICS[prompt.topic]!)}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
