import { VERBS } from "@content/grammar/verbs";
import type { Metadata } from "next";
import Link from "next/link";

import { PrintButton } from "@/components/print-button";
import { verbExercise } from "@/features/grammar/drills";
import { QuickPractice } from "@/features/labs/quick-practice";
import { getResults } from "@/features/results/queries";
import { mixed, mixer } from "@/features/words/quiz";
import { requireUser } from "@/lib/auth/session";
import { num, pick } from "@/lib/i18n";
import { getLang } from "@/lib/prefs";

export const metadata: Metadata = { title: "Irregular verbs" };

const SIZE = 12;

export default async function VerbsPage() {
  const user = await requireUser();
  const [lang, results] = await Promise.all([getLang(), getResults(user.id, "verbs")]);
  const times = results.get("all")?.times ?? 0;
  const random = mixer((times + 1) * 4001);
  // The first group needs no practice: nothing changes there.
  const exercises = mixed(VERBS.slice(1).flatMap((group) => group.verbs), random)
    .slice(0, SIZE)
    .map((verb, i) => verbExercise(verb, i + 1, random() > 0.5));
  const count = VERBS.reduce((sum, group) => sum + group.verbs.length, 0);

  return (
    <div className="max-w-3xl">
      <Link href="/grammar" className="link print:hidden">
        Grammar
      </Link>
      <h1 className="mt-2 text-3xl">{pick(lang, { en: "Irregular verbs", bn: "Irregular verb" })}</h1>
      <p className="mt-2 max-w-prose">
        {pick(lang, {
          en: `${count} verbs, put together by how they change. A wrong past form is one of the first things an examiner hears.`,
          bn: `${num("bn", count)}টা verb, কীভাবে বদলায় সে ধরে সাজানো। Past form ভুল হলে examiner-এর কানে সবার আগে লাগে।`,
        })}
      </p>
      <QuickPractice
        lang={lang}
        kind="verbs"
        practiceKey="all"
        exercises={exercises}
        start={{ en: `Practise ${SIZE} of them`, bn: `এর ${num("bn", SIZE)}টা practice করুন` }}
        back={{ href: "/grammar", text: { en: "Back to Grammar", bn: "Grammar-এ ফিরুন" } }}
      >
        <div className="mb-5 print:hidden">
          <PrintButton lang={lang} plain />
        </div>
        <div className="grid gap-8">
          {VERBS.map((group) => (
            <section key={group.id}>
              <h2 className="text-xl">{pick(lang, group.name)}</h2>
              <table className="mt-2 w-full text-left wrap-anywhere max-[24rem]:text-[0.875rem]">
                <thead className="text-soft">
                  <tr className="border-b border-line">
                    <th scope="col" className="w-1/4 py-1.5 pr-2 font-normal">Base</th>
                    <th scope="col" className="w-1/4 py-1.5 pr-2 font-normal">Past</th>
                    <th scope="col" className="w-1/4 py-1.5 pr-2 font-normal">Participle</th>
                    <th scope="col" className="py-1.5 font-normal">{pick(lang, { en: "Bangla", bn: "বাংলা" })}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {group.verbs.map((verb) => (
                    <tr key={verb.base} lang="en">
                      <th scope="row" className="py-1.5 pr-2">{verb.base}</th>
                      <td className="py-1.5 pr-2">{verb.past.join(", ")}</td>
                      <td className="py-1.5 pr-2">{verb.participle.join(", ")}</td>
                      <td lang="bn" className="py-1.5 text-soft">{verb.bn}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
          ))}
        </div>
      </QuickPractice>
    </div>
  );
}
