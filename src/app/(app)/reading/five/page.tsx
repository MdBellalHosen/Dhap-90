import { SPEED_TEXTS } from "@content/labs/speed";
import type { Metadata } from "next";
import Link from "next/link";

import { SetList } from "@/features/labs/list";
import { getResults } from "@/features/results/queries";
import { requireUser } from "@/lib/auth/session";
import { num, pick } from "@/lib/i18n";
import { getLang } from "@/lib/prefs";

export const metadata: Metadata = { title: "Five reads" };

export default async function FivePage() {
  const user = await requireUser();
  const [lang, results] = await Promise.all([getLang(), getResults(user.id, "five")]);
  return (
    <div className="max-w-3xl">
      <Link href="/reading" className="link">
        Reading
      </Link>
      <h1 className="mt-2 text-3xl">{pick(lang, { en: "Five reads", bn: "পাঁচবার পড়া" })}</h1>
      <p className="mt-2 max-w-prose">{pick(lang, { en: "In a small study, learners who read two short texts a week, five times each, became clearly faster in new texts after 13 weeks. Two a week fit into 90 days.", bn: "ছোট একটা গবেষণায় যারা সপ্তাহে দুটো ছোট লেখা পাঁচবার করে পড়েছে, ১৩ সপ্তাহ পর তারা নতুন লেখাতেও স্পষ্ট দ্রুত পড়েছে। সপ্তাহে দুটো ৯০ দিনে এঁটে যায়।" })}</p>
      <SetList
        lang={lang}
        items={SPEED_TEXTS.map((one) => ({
          href: `/reading/five/${one.id}`,
          title: one.title,
          about: `${one.level}, ${pick(lang, { en: `${one.paragraphs.join(" ").split(/\s+/).length} words`, bn: `${num("bn", one.paragraphs.join(" ").split(/\s+/).length)}টা শব্দ` })}`,
          result: results.get(one.id),
        }))}
      />
    </div>
  );
}
