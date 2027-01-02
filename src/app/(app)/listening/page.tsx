import { LISTENING } from "@content/guide/skills";
import { DICTATION } from "@content/labs/listen";
import { SHADOWING } from "@content/labs/shadowing";
import { TRAPS } from "@content/labs/traps";
import type { Metadata } from "next";
import Link from "next/link";

import { Bi } from "@/components/bi";
import { PlaceList } from "@/components/place-list";
import { WayUp, WeekPlan } from "@/features/guide/skill-parts";
import { TypeTable } from "@/features/practice/type-table";
import { getResults } from "@/features/results/queries";
import { Gap } from "@/features/scores/gap";
import { getScores, latestBand } from "@/features/scores/queries";
import { getAccuracy, getBandRows } from "@/features/tests/queries";
import { requireUser } from "@/lib/auth/session";
import { type Lang, num, pick } from "@/lib/i18n";
import { getLang } from "@/lib/prefs";

export const metadata: Metadata = { title: "Listening" };

const done = (lang: Lang, results: Map<string, unknown>, all?: number) =>
  results.size > 0 ? (all ? `${num(lang, results.size)} / ${num(lang, all)}` : pick(lang, { en: "done", bn: "করা হয়েছে" })) : undefined;

export default async function ListeningPage() {
  const user = await requireUser();
  const [lang, scores, rows, accuracy, traps, small, ear, dictation] = await Promise.all([
    getLang(),
    getScores(user.id),
    getBandRows(),
    getAccuracy(user.id),
    getResults(user.id, "traps"),
    getResults(user.id, "small"),
    getResults(user.id, "ear"),
    getResults(user.id, "dictation"),
  ]);

  return (
    <div className="grid max-w-3xl grid-cols-[minmax(0,1fr)] gap-10">
      <div>
        <h1 className="text-4xl">Listening</h1>
        <div className="mt-4">
          <Gap lang={lang} scores={scores} rows={rows} paper="listening" target={user.settings.targetBand} />
        </div>
      </div>

      <section>
        <h2 className="text-2xl">{pick(lang, { en: "Exercises", bn: "Exercise" })}</h2>
        <p className="mt-1 mb-3 max-w-prose">
          <Bi lang={lang} text={{ en: "Use headphones. Five to ten minutes each.", bn: "Headphone লাগান। প্রতিটায় পাঁচ থেকে দশ মিনিট।" }} />
        </p>
        <PlaceList
          lang={lang}
          items={[
            {
              href: "/listening/rules",
              name: { en: "Rules of Listening", bn: "Listening-এর নিয়ম" },
              about: { en: "What to do before, while and after it plays.", bn: "বাজার আগে, বাজার সময় আর পরে কী করবেন।" },
            },
            {
              href: "/listening/traps",
              name: { en: "Which one stayed?", bn: "কোনটা টিকল?" },
              about: { en: "You hear three answers. Two of them are taken back.", bn: "তিনটা উত্তর শুনবেন। দুটো ফিরিয়ে নেওয়া হয়।" },
              note: done(lang, traps, TRAPS.length),
            },
            {
              href: "/listening/small",
              name: { en: "Small words", bn: "ছোট শব্দ" },
              about: { en: "of, to, was, have: the words an ear loses first.", bn: "of, to, was, have: যেগুলো কান সবার আগে হারায়।" },
              note: done(lang, small, DICTATION.length + SHADOWING.length),
            },
            {
              href: "/listening/ear",
              name: { en: "Your lost moments", bn: "আপনার হারানো মুহূর্ত" },
              about: { en: "Hear again the seconds where you lost a mark, and find out why.", bn: "যে মুহূর্তে নম্বর গেছে সেটা আবার শুনুন, আর জানুন কেন।" },
              note: done(lang, ear),
            },
            {
              href: "/dictation",
              name: { en: "Dictation", bn: "Dictation" },
              about: { en: "Whole sentences, and names and numbers for Part 1.", bn: "পুরো sentence, আর Part 1-এর নাম ও সংখ্যা।" },
              note: done(lang, dictation, DICTATION.length),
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
          <Link href="/listening/rules" className="link">
            {pick(lang, { en: "All the rules", bn: "সব নিয়ম" })}
          </Link>
        </p>
        <WayUp lang={lang} guide={LISTENING} now={latestBand(scores, "listening")} />
        <h3 className="mt-6 font-semibold">{pick(lang, { en: "A good week", bn: "ভালো একটা সপ্তাহ" })}</h3>
        <WeekPlan lang={lang} guide={LISTENING} />
      </section>

      <section>
        <h2 className="text-2xl">{pick(lang, { en: "Question types", bn: "প্রশ্নের ধরন" })}</h2>
        <p className="mt-1 max-w-prose">
          {pick(lang, {
            en: "How each one works, and drills for it. Begin with the one that is high in the list and low in your own column.",
            bn: "প্রতিটা কীভাবে চলে, আর তার drill। যেটা তালিকায় ওপরে কিন্তু আপনার ঘরে কম, সেটা দিয়ে শুরু করুন।",
          })}
        </p>
        <TypeTable lang={lang} skill="listening" accuracy={accuracy} />
      </section>
    </div>
  );
}
