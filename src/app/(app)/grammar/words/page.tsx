import { FAMILIES } from "@content/grammar/families";
import type { Metadata } from "next";
import Link from "next/link";

import { familyExercise } from "@/features/grammar/drills";
import { QuickPractice } from "@/features/labs/quick-practice";
import { getResults } from "@/features/results/queries";
import { mixed, mixer } from "@/features/words/quiz";
import { requireUser } from "@/lib/auth/session";
import { num, pick } from "@/lib/i18n";
import { getLang } from "@/lib/prefs";

export const metadata: Metadata = { title: "Word families" };

const SIZE = 12;

export default async function FamiliesPage() {
  const user = await requireUser();
  const [lang, results] = await Promise.all([getLang(), getResults(user.id, "families")]);
  const times = results.get("all")?.times ?? 0;
  const random = mixer((times + 1) * 5003);
  const exercises = mixed(FAMILIES, random)
    .flatMap((family) => familyExercise(family, 0, Math.floor(random() * 3)) ?? [])
    .slice(0, SIZE)
    .map((exercise, i) => ({ ...exercise, no: i + 1 }));

  return (
    <div className="max-w-3xl">
      <Link href="/grammar" className="link">
        Grammar
      </Link>
      <h1 className="mt-2 text-3xl">{pick(lang, { en: "One word, four forms", bn: "এক শব্দ, চার রূপ" })}</h1>
      <p className="mt-2 max-w-prose">
        {pick(lang, {
          en: `${FAMILIES.length} families. Examiners count the wrong form of a word as a vocabulary mistake, and Reading hides answers behind a changed form.`,
          bn: `${num("bn", FAMILIES.length)}টা শব্দ-পরিবার। শব্দের ভুল রূপ vocabulary-র ভুল ধরা হয়, আর Reading-এ উত্তর প্রায়ই অন্য রূপে লুকানো থাকে।`,
        })}
      </p>
      <QuickPractice
        lang={lang}
        kind="families"
        practiceKey="all"
        exercises={exercises}
        start={{ en: `Practise ${SIZE} of them`, bn: `এর ${num("bn", SIZE)}টা practice করুন` }}
        back={{ href: "/grammar", text: { en: "Back to Grammar", bn: "Grammar-এ ফিরুন" } }}
      >
        <ul className="divide-y divide-line border-y border-line">
          {FAMILIES.map((family) => (
            <li key={family.verb} className="py-2.5">
              <p lang="en" className="flex flex-wrap gap-x-4">
                <strong>{family.verb}</strong>
                {(["noun", "adjective", "adverb"] as const).map(
                  (kind) =>
                    family[kind] !== "-" && (
                      <span key={kind}>
                        {family[kind]} <span className="text-[0.9375rem] text-soft">{kind}</span>
                      </span>
                    ),
                )}
              </p>
              <p lang="bn" className="text-soft">
                {family.bn}
              </p>
            </li>
          ))}
        </ul>
      </QuickPractice>
    </div>
  );
}
