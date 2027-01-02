import { SPEED_TEXTS } from "@content/labs/speed";
import type { Metadata } from "next";
import Link from "next/link";

import { SetList } from "@/features/labs/list";
import { getResults } from "@/features/results/queries";
import { requireUser } from "@/lib/auth/session";
import { num, pick } from "@/lib/i18n";
import { getLang } from "@/lib/prefs";

export const metadata: Metadata = { title: "Find it" };

export default async function FindPage() {
  const user = await requireUser();
  const [lang, results] = await Promise.all([getLang(), getResults(user.id, "find")]);
  return (
    <div className="max-w-3xl">
      <Link href="/reading" className="link">
        Reading
      </Link>
      <h1 className="mt-2 text-3xl">{pick(lang, { en: "Find it", bn: "খুঁজে বের করুন" })}</h1>
      <p className="mt-2 max-w-prose">{pick(lang, { en: "Good readers do not read everything. They go to the right place first. Train the eye with names and numbers, which are the easiest to see.", bn: "ভালো পাঠক সব পড়েন না, আগে ঠিক জায়গায় যান। নাম আর সংখ্যা সবচেয়ে সহজে চোখে পড়ে, তাই এগুলো দিয়ে চোখ তৈরি করুন।" })}</p>
      <SetList
        lang={lang}
        items={SPEED_TEXTS.map((one) => ({
          href: `/reading/find/${one.id}`,
          title: one.title,
          about: `${one.level}, ${pick(lang, { en: `${one.paragraphs.length} paragraphs`, bn: `${num("bn", one.paragraphs.length)}টা paragraph` })}`,
          result: results.get(one.id),
        }))}
      />
    </div>
  );
}
