import { BANGLA } from "@content/labs/bangla";
import type { Metadata } from "next";

import { Bi } from "@/components/bi";
import { OwnThought } from "@/features/labs/bangla-writer";
import { SetList } from "@/features/labs/list";
import { getResults } from "@/features/results/queries";
import { requireUser } from "@/lib/auth/session";
import { num, pick } from "@/lib/i18n";
import { getLang } from "@/lib/prefs";

export const metadata: Metadata = { title: "Bangla to English" };

export default async function BanglaPage() {
  const user = await requireUser();
  const [lang, results] = await Promise.all([getLang(), getResults(user.id, "bangla")]);
  return (
    <div className="grid max-w-3xl gap-12">
      <div>
        <h1 className="text-4xl font-bold">{pick(lang, { en: "Bangla to English", bn: "বাংলা থেকে English" })}</h1>
        <p className="mt-3 max-w-prose">
          <Bi
            lang={lang}
            text={{
              en: "A bridge for the beginning, when the thought comes in Bangla. Do not translate word by word: find who does what, then build the English around it.",
              bn: "শুরুর দিকের একটা সেতু, যখন ভাবনাটা বাংলায় আসে। শব্দ ধরে ধরে অনুবাদ নয়: কে কী করছে খুঁজে নিন, তারপর তার চারপাশে English গড়ুন।",
            }}
          />
        </p>
        <SetList
          lang={lang}
          items={BANGLA.map((set) => ({
            href: `/bangla-to-english/${set.id}`,
            title: set.title,
            about: pick(lang, {
              en: `${set.level}, ${set.items.length} sentences`,
              bn: `${set.level}, ${num("bn", set.items.length)}টা sentence`,
            }),
            result: results.get(set.id),
          }))}
        />
      </div>
      <section>
        <h2 className="mb-4 text-2xl font-bold">{pick(lang, { en: "Your own thought", bn: "আপনার নিজের ভাবনা" })}</h2>
        <OwnThought lang={lang} />
      </section>
    </div>
  );
}
