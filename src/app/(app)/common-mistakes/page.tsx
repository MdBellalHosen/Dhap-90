import type { Metadata } from "next";
import Link from "next/link";

import { Bi } from "@/components/bi";
import { QuickPractice } from "@/features/labs/quick-practice";
import { getSlips } from "@/features/lessons/queries";
import type { Exercise } from "@/features/lessons/types";
import { getResults } from "@/features/results/queries";
import { Tick } from "@/features/tests/result/part-review";
import { mixed, mixer } from "@/features/words/quiz";
import { requireUser } from "@/lib/auth/session";
import { num, pick } from "@/lib/i18n";
import { getLang } from "@/lib/prefs";

export const metadata: Metadata = { title: "Common mistakes" };

const SIZE = 10;

export default async function CommonMistakesPage() {
  const user = await requireUser();
  const [lang, lessons, results] = await Promise.all([getLang(), getSlips(), getResults(user.id, "slips")]);
  const all = lessons.flatMap((lesson) => lesson.slips);
  // A new choice after every sitting, but the same one while the page is open.
  const exercises = mixed(all, mixer(((results.get("all")?.times ?? 0) + 1) * 7919))
    .slice(0, SIZE)
    .map(
      (slip, i): Exercise => ({
        no: i + 1,
        kind: "fix",
        prompt: slip.wrong,
        options: [],
        accepted: [slip.right, ...(slip.also ?? [])],
        explain: slip.why,
      }),
    );

  return (
    <div className="max-w-3xl">
      <h1 className="text-4xl font-bold">
        {pick(lang, { en: "What Bangla speakers often get wrong", bn: "বাংলাভাষীরা যা প্রায়ই ভুল করেন" })}
      </h1>
      <p className="mt-3 max-w-prose">
        <Bi
          lang={lang}
          text={{
            en: "Bangla has no “a” or “the”, and often needs no verb “to be”. So the same mistakes come back in English. Here they are, from every grammar lesson.",
            bn: "বাংলায় “a” বা “the” নেই, আর “হওয়া” ক্রিয়াটা প্রায়ই লাগে না। তাই ইংরেজিতে একই ভুল বারবার হয়। সব grammar lesson থেকে সেগুলো এখানে।",
          }}
        />
      </p>
      {exercises.length > 0 && (
        <QuickPractice
          key={results.get("all")?.times ?? 0}
          lang={lang}
          kind="slips"
          practiceKey="all"
          exercises={exercises}
          start={{ en: `Correct ${exercises.length} of them`, bn: `এর ${num("bn", exercises.length)}টা ঠিক করুন` }}
          back={{ href: "/grammar", text: { en: "Back to Grammar", bn: "Grammar-এ ফিরুন" } }}
        >
          <div className="grid gap-8">
            {lessons.map((lesson) => (
              <section key={lesson.id}>
                <h2 className="text-xl font-bold">
                  <Link href={`/lessons/${lesson.id}`} className="link">
                    {pick(lang, lesson.title)}
                  </Link>
                </h2>
                <ul className="mt-2 divide-y divide-line border-y border-line">
                  {lesson.slips.map((slip) => (
                    <li key={slip.wrong} className="py-3">
                      <p lang="en" className="flex gap-2 text-wrong">
                        <Tick right={false} />
                        <span className="line-through decoration-1">{slip.wrong}</span>
                      </p>
                      <p lang="en" className="flex gap-2 font-semibold text-correct">
                        <Tick right />
                        {slip.right}
                      </p>
                      <p className="ml-6">
                        <Bi lang={lang} text={slip.why} />
                      </p>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </QuickPractice>
      )}
    </div>
  );
}
