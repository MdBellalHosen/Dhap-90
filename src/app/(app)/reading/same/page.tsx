import { SAME } from "@content/labs/unpack";
import type { Metadata } from "next";
import Link from "next/link";

import { QuickPractice } from "@/features/labs/quick-practice";
import { getResults } from "@/features/results/queries";
import { mixed, mixer } from "@/features/words/quiz";
import { requireUser } from "@/lib/auth/session";
import { num, pick } from "@/lib/i18n";
import { getLang } from "@/lib/prefs";

export const metadata: Metadata = { title: "Same meaning" };

const SIZE = 10;

export default async function SamePage() {
  const user = await requireUser();
  const [lang, results] = await Promise.all([getLang(), getResults(user.id, "same")]);
  const times = results.get("all")?.times ?? 0;
  const random = mixer((times + 1) * 3571);
  const exercises = mixed(SAME, random)
    .slice(0, SIZE)
    .map((one, i) => ({ ...one, no: i + 1, options: mixed(one.options, random) }));

  return (
    <div className="max-w-3xl">
      <Link href="/reading" className="link">
        Reading
      </Link>
      <h1 className="mt-2 text-3xl">{pick(lang, { en: "Same meaning", bn: "একই অর্থ" })}</h1>
      <p className="mt-2 max-w-prose">
        {pick(lang, {
          en: "Almost every Reading question says something from the text in other words. Choose the sentence that means the same. The others change one small thing.",
          bn: "Reading-এর প্রায় প্রতিটা প্রশ্ন লেখার একটা কথা অন্যভাবে বলে। যে sentence-এর অর্থ একই সেটা বাছুন। বাকিগুলো ছোট একটা কিছু বদলে দেয়।",
        })}
      </p>
      <QuickPractice
        lang={lang}
        kind="same"
        practiceKey="all"
        exercises={exercises}
        start={{ en: `Start ${SIZE} of them`, bn: `${num("bn", SIZE)}টা শুরু করুন` }}
        back={{ href: "/reading", text: { en: "Back to Reading", bn: "Reading-এ ফিরুন" } }}
      >
        <h2 className="text-xl">{pick(lang, { en: "Words that change everything", bn: "যে শব্দে সব বদলে যায়" })}</h2>
        <ul className="mt-2 divide-y divide-line border-y border-line" lang="en">
          {SAME.slice(0, 12).map((one) => (
            <li key={one.prompt} className="py-2.5">
              {one.explain.en}
              <span lang="bn" className="block text-soft">
                {one.explain.bn}
              </span>
            </li>
          ))}
        </ul>
      </QuickPractice>
    </div>
  );
}
