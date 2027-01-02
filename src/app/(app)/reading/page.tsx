import { READING } from "@content/guide/skills";
import { PROOFS } from "@content/labs/prove";
import { SPEED_TEXTS } from "@content/labs/speed";
import type { Metadata } from "next";
import Link from "next/link";

import { Bi } from "@/components/bi";
import { PlaceList } from "@/components/place-list";
import { WayUp, WeekPlan } from "@/features/guide/skill-parts";
import { TypeTable } from "@/features/practice/type-table";
import { getResults } from "@/features/results/queries";
import { Gap } from "@/features/scores/gap";
import { getScores, latestBand } from "@/features/scores/queries";
import { examOf } from "@/features/settings/types";
import { getAccuracy, getBandRows } from "@/features/tests/queries";
import { requireUser } from "@/lib/auth/session";
import { type Lang, num, pick } from "@/lib/i18n";
import { getLang } from "@/lib/prefs";

export const metadata: Metadata = { title: "Reading" };

const done = (lang: Lang, results: Map<string, unknown>, all?: number) =>
  results.size > 0 ? (all ? `${num(lang, results.size)} / ${num(lang, all)}` : pick(lang, { en: "done", bn: "করা হয়েছে" })) : undefined;

export default async function ReadingPage() {
  const user = await requireUser();
  const [lang, scores, rows, accuracy, prove, find, five, same, unpack, speed] = await Promise.all([
    getLang(),
    getScores(user.id),
    getBandRows(),
    getAccuracy(user.id),
    getResults(user.id, "prove"),
    getResults(user.id, "find"),
    getResults(user.id, "five"),
    getResults(user.id, "same"),
    getResults(user.id, "unpack"),
    getResults(user.id, "speed"),
  ]);

  return (
    <div className="grid max-w-3xl grid-cols-[minmax(0,1fr)] gap-10">
      <div>
        <h1 className="text-4xl">Reading</h1>
        <div className="mt-4">
          <Gap lang={lang} scores={scores} rows={rows} paper={examOf(user.settings) === "general" ? "reading_general" : "reading_academic"} target={user.settings.targetBand} />
        </div>
      </div>

      <section>
        <h2 className="text-2xl">{pick(lang, { en: "Exercises", bn: "Exercise" })}</h2>
        <p className="mt-1 mb-3 max-w-prose">
          <Bi lang={lang} text={{ en: "Each trains one thing that costs marks. Five to fifteen minutes.", bn: "প্রতিটা এমন একটা জিনিস শেখায় যেখানে নম্বর যায়। পাঁচ থেকে পনেরো মিনিট।" }} />
        </p>
        <PlaceList
          lang={lang}
          items={[
            {
              href: "/reading/rules",
              name: { en: "Rules of Reading", bn: "Reading-এর নিয়ম" },
              about: { en: "What to do before, while and after you read.", bn: "পড়ার আগে, পড়ার সময় আর পরে কী করবেন।" },
            },
            {
              href: "/reading/prove",
              name: { en: "Prove it", bn: "প্রমাণ দিন" },
              about: { en: "True, false or not given, and the sentence that shows it.", bn: "True, false না not given, আর কোন sentence তা দেখায়।" },
              note: done(lang, prove, PROOFS.length),
            },
            {
              href: "/reading/find",
              name: { en: "Find it", bn: "খুঁজে বের করুন" },
              about: { en: "A name or a number in 25 seconds, without reading.", bn: "২৫ সেকেন্ডে একটা নাম বা সংখ্যা, না পড়ে।" },
              note: done(lang, find, SPEED_TEXTS.length),
            },
            {
              href: "/reading/five",
              name: { en: "Five reads", bn: "পাঁচবার পড়া" },
              about: { en: "One short text, five times against the clock. Your speed stays for the next text.", bn: "একটা ছোট লেখা, ঘড়ি ধরে পাঁচবার। গতিটা পরের লেখাতেও থাকে।" },
              note: done(lang, five, SPEED_TEXTS.length),
            },
            {
              href: "/reading/same",
              name: { en: "Same meaning", bn: "একই অর্থ" },
              about: { en: "Three sentences look alike, and one says the same.", bn: "তিনটা sentence দেখতে এক রকম, একই কথা বলে একটা।" },
              note: done(lang, same),
            },
            {
              href: "/reading/unpack",
              name: { en: "Long sentences", bn: "লম্বা sentence" },
              about: { en: "Who, does what, and what it really means.", bn: "কে, কী করে, আর আসলে কী বোঝায়।" },
              note: done(lang, unpack),
            },
            {
              href: "/speed-reading",
              name: { en: "Speed reading", bn: "দ্রুত পড়া" },
              about: { en: "A new text once, with questions.", bn: "নতুন একটা লেখা একবার, প্রশ্নসহ।" },
              note: done(lang, speed, SPEED_TEXTS.length),
            },
          ]}
        />
      </section>

      <section>
        <h2 className="text-2xl">{pick(lang, { en: "How to get better", bn: "কীভাবে ভালো করবেন" })}</h2>
        <p className="mt-1 mb-3 max-w-prose">
          {pick(lang, {
            en: "What to do depends on where you are. Work on one step until you see its sign.",
            bn: "কী করবেন তা নির্ভর করে আপনি কোথায়। এক ধাপে থাকুন, চিহ্নটা দেখা পর্যন্ত।",
          })}{" "}
          <Link href="/reading/rules" className="link">
            {pick(lang, { en: "All the rules", bn: "সব নিয়ম" })}
          </Link>
        </p>
        <WayUp lang={lang} guide={READING} now={latestBand(scores, "reading")} />
        <h3 className="mt-6 font-semibold">{pick(lang, { en: "A good week", bn: "ভালো একটা সপ্তাহ" })}</h3>
        <WeekPlan lang={lang} guide={READING} />
      </section>

      <section>
        <h2 className="text-2xl">{pick(lang, { en: "Question types", bn: "প্রশ্নের ধরন" })}</h2>
        <p className="mt-1 max-w-prose">
          {pick(lang, {
            en: "How each one works, and drills for it. Begin with the one that is high in the list and low in your own column.",
            bn: "প্রতিটা কীভাবে চলে, আর তার drill। যেটা তালিকায় ওপরে কিন্তু আপনার ঘরে কম, সেটা দিয়ে শুরু করুন।",
          })}
        </p>
        <TypeTable lang={lang} skill="reading" accuracy={accuracy} />
      </section>
    </div>
  );
}
