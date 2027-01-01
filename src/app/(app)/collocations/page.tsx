import { COLLOCATIONS } from "@content/labs/collocations";
import type { Metadata } from "next";

import { Bi } from "@/components/bi";
import { SetList } from "@/features/labs/list";
import { getResults } from "@/features/results/queries";
import { requireUser } from "@/lib/auth/session";
import { num, pick } from "@/lib/i18n";
import { getLang } from "@/lib/prefs";

export const metadata: Metadata = { title: "Collocations" };

export default async function CollocationsPage() {
  const user = await requireUser();
  const [lang, results] = await Promise.all([getLang(), getResults(user.id, "collocations")]);
  return (
    <div className="max-w-3xl">
      <h1 className="text-4xl font-bold">{pick(lang, { en: "Collocations", bn: "Collocation" })}</h1>
      <p className="mt-3 max-w-prose">
        <Bi
          lang={lang}
          text={{
            en: "Words that belong together. English says “make a decision”, never “do a decision”. Examiners listen for this from band 6 upwards.",
            bn: "যে শব্দগুলো একসাথে বসে। ইংরেজিতে “make a decision” হয়, “do a decision” কখনও না। Band 6 থেকে examiner এটা খেয়াল করেন।",
          }}
        />
      </p>
      <SetList
        lang={lang}
        items={COLLOCATIONS.map((topic) => ({
          href: `/collocations/${topic.id}`,
          title: topic.title,
          about: pick(lang, { en: `${topic.items.length} pairs`, bn: `${num("bn", topic.items.length)}টা জোড়া` }),
          result: results.get(topic.id),
        }))}
      />
    </div>
  );
}
