import { DICTATION } from "@content/labs/listen";
import { SHADOWING } from "@content/labs/shadowing";
import type { Metadata } from "next";
import Link from "next/link";

import { SetList } from "@/features/labs/list";
import { getResults } from "@/features/results/queries";
import { requireUser } from "@/lib/auth/session";
import { num, pick } from "@/lib/i18n";
import { getLang } from "@/lib/prefs";

export const metadata: Metadata = { title: "Small words" };

export default async function SmallPage() {
  const user = await requireUser();
  const [lang, results] = await Promise.all([getLang(), getResults(user.id, "small")]);
  const row = (id: string, level: string, title: { en: string; bn: string }, count: number) => ({
    href: `/listening/small/${id}`,
    title,
    about: `${level}, ${pick(lang, { en: `${count} sentences`, bn: `${num("bn", count)}টা sentence` })}`,
    result: results.get(id),
  });
  return (
    <div className="max-w-3xl">
      <Link href="/listening" className="link">
        Listening
      </Link>
      <h1 className="mt-2 text-3xl">{pick(lang, { en: "Small words", bn: "ছোট শব্দ" })}</h1>
      <p className="mt-2 max-w-prose">
        {pick(lang, {
          en: "In real speech of, to, have and was nearly disappear. Learners who write down what they hear get better at Listening in general: several studies agree on that.",
          bn: "আসল কথায় of, to, have, was প্রায় মিলিয়ে যায়। যা শোনেন তা লিখে practice করলে পুরো Listening-ই ভালো হয়: একাধিক গবেষণা এতে একমত।",
        })}
      </p>
      <h2 className="mt-7 text-2xl">{pick(lang, { en: "Single sentences", bn: "একটা করে sentence" })}</h2>
      <SetList lang={lang} items={DICTATION.map((set) => row(set.id, set.level, set.title, set.items.length))} />
      <h2 className="mt-8 text-2xl">{pick(lang, { en: "Short talks", bn: "ছোট কথা" })}</h2>
      <SetList lang={lang} items={SHADOWING.map((talk) => row(`shadow-${talk.id}`, talk.level, talk.title, talk.lines.length))} />
    </div>
  );
}
