import { DICTATION, NUMBERS } from "@content/labs/listen";
import type { Metadata } from "next";

import { Bi } from "@/components/bi";
import { SetList } from "@/features/labs/list";
import type { ListenSet } from "@/features/labs/types";
import { getResults } from "@/features/results/queries";
import { requireUser } from "@/lib/auth/session";
import { num, pick } from "@/lib/i18n";
import { getLang } from "@/lib/prefs";

export const metadata: Metadata = { title: "Dictation" };

export default async function DictationPage() {
  const user = await requireUser();
  const [lang, dictation, numbers] = await Promise.all([
    getLang(),
    getResults(user.id, "dictation"),
    getResults(user.id, "numbers"),
  ]);
  const rows = (sets: ListenSet[], results: typeof dictation) =>
    sets.map((set) => ({
      href: `/dictation/${set.id}`,
      title: set.title,
      about: `${set.level}, ${pick(lang, { en: `${set.items.length} recordings`, bn: `${num("bn", set.items.length)}টা recording` })}`,
      result: results.get(set.id),
    }));

  return (
    <div className="grid max-w-3xl gap-10">
      <div>
        <h1 className="text-4xl font-bold">{pick(lang, { en: "Dictation", bn: "Dictation" })}</h1>
        <p className="mt-3 max-w-prose">
          <Bi
            lang={lang}
            text={{
              en: "Listen and write. It trains your ear and your spelling together, and both bring marks in Listening.",
              bn: "শুনুন আর লিখুন। কান আর বানান একসাথে তৈরি হয়, Listening-এ দুটোতেই নম্বর।",
            }}
          />
        </p>
      </div>
      <section>
        <h2 className="text-2xl font-bold">{pick(lang, { en: "Whole sentences", bn: "পুরো sentence" })}</h2>
        <SetList lang={lang} items={rows(DICTATION, dictation)} />
      </section>
      <section>
        <h2 className="text-2xl font-bold">
          {pick(lang, { en: "Spelling and numbers", bn: "বানান ও সংখ্যা" })}
        </h2>
        <p className="mt-2 max-w-prose">
          <Bi
            lang={lang}
            text={{
              en: "Names, phone numbers, dates and prices: what Listening Part 1 asks for.",
              bn: "নাম, ফোন নম্বর, তারিখ আর দাম: Listening Part 1-এ যা চায়।",
            }}
          />
        </p>
        <SetList lang={lang} items={rows(NUMBERS, numbers)} />
      </section>
    </div>
  );
}
