import { LETTER_SETS, PHRASES, TONES } from "@content/labs/letters";
import type { Metadata } from "next";
import Link from "next/link";

import { Bi } from "@/components/bi";
import { SetList } from "@/features/labs/list";
import { FORM_NAMES } from "@/features/prompts/types";
import { getResults } from "@/features/results/queries";
import { requireUser } from "@/lib/auth/session";
import { num, pick } from "@/lib/i18n";
import { getLang } from "@/lib/prefs";

export const metadata: Metadata = { title: "Letter Lab" };

export default async function LettersPage() {
  const user = await requireUser();
  const [lang, results] = await Promise.all([getLang(), getResults(user.id, "tone")]);
  return (
    <div className="grid max-w-4xl grid-cols-[minmax(0,1fr)] gap-12">
      <div>
        <h1 className="text-4xl font-bold">Letter Lab</h1>
        <p className="mt-3 max-w-prose">
          <Bi
            lang={lang}
            text={{
              en: "In General Training, Task 1 is a letter of at least 150 words, in about 20 minutes. The question gives three points: write a short paragraph for each. First ask who will read it, because that decides your tone.",
              bn: "General Training-এ Task 1 হলো চিঠি: কমপক্ষে ১৫০ শব্দ, প্রায় ২০ মিনিটে। প্রশ্নে তিনটা কথা দেওয়া থাকে, প্রতিটার জন্য একটা ছোট paragraph লিখুন। আগে ভাবুন কে পড়বে, কারণ সেটাই সুর ঠিক করে।",
            }}
          />
        </p>
      </div>

      <section>
        <h2 className="text-2xl font-bold">{pick(lang, { en: "Three kinds of letter", bn: "তিন ধরনের চিঠি" })}</h2>
        <div className="mt-4 grid gap-x-8 gap-y-10 md:grid-cols-3">
          {TONES.map((tone) => (
            <div key={tone.form} className="border-t-2 border-ink pt-3">
              <h3 className="text-xl font-bold">{pick(lang, FORM_NAMES[tone.form])}</h3>
              <p className="mt-1">
                <Bi lang={lang} text={tone.reader} />
              </p>
              <div lang="en" className="mt-4 rounded-lg border border-line bg-sheet p-4">
                <p className="font-semibold">{tone.opening}</p>
                <p aria-hidden="true" className="my-3 grid gap-2">
                  <span className="h-1.5 w-full rounded-full bg-line" />
                  <span className="h-1.5 w-full rounded-full bg-line" />
                  <span className="h-1.5 w-2/3 rounded-full bg-line" />
                </p>
                <p className="font-semibold">{tone.ending}</p>
                <p>{tone.name}</p>
              </div>
              <ul className="mt-4 grid list-disc gap-2 pl-5">
                {tone.rules.map((rule) => (
                  <li key={rule.en}>
                    <Bi lang={lang} text={rule} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold">{pick(lang, { en: "Practise the tone", bn: "সুরের practice" })}</h2>
        <SetList
          lang={lang}
          items={LETTER_SETS.map((set) => ({
            href: `/letters/${set.id}`,
            title: set.title,
            about: `${pick(lang, set.about)} ${pick(lang, { en: `${set.exercises.length} questions.`, bn: `${num("bn", set.exercises.length)}টা প্রশ্ন।` })}`,
            result: results.get(set.id),
          }))}
        />
        <p className="mt-5">
          <Link href="/writing" className="button button-main">
            {pick(lang, { en: "Write a letter", bn: "একটা চিঠি লিখুন" })}
          </Link>
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold">{pick(lang, { en: "The same thing in three tones", bn: "একই কথা তিন সুরে" })}</h2>
        <div className="mt-4 grid gap-10">
          {PHRASES.map((group) => (
            <div key={group.id}>
              <h3 className="text-xl font-bold">{pick(lang, group.title)}</h3>
              <ul className="mt-2 divide-y divide-line border-y border-line">
                {group.lines.map((line, row) => (
                  <li key={line[0]} className="grid gap-x-8 gap-y-3 py-4 md:grid-cols-3">
                    {line.map((text, i) => (
                      <p key={text}>
                        <span className={`block text-sm text-soft ${row > 0 ? "md:sr-only" : ""}`}>{pick(lang, FORM_NAMES[TONES[i]!.form])}</span>
                        <span lang="en">{text}</span>
                      </p>
                    ))}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
