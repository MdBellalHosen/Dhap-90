import { PARAPHRASE } from "@content/labs/paraphrase";
import type { Metadata } from "next";

import { Bi } from "@/components/bi";
import { SetList } from "@/features/labs/list";
import { getResults } from "@/features/results/queries";
import { requireUser } from "@/lib/auth/session";
import { num, pick } from "@/lib/i18n";
import { getLang } from "@/lib/prefs";

export const metadata: Metadata = { title: "Paraphrase Trainer" };

export default async function ParaphrasePage() {
  const user = await requireUser();
  const [lang, results] = await Promise.all([getLang(), getResults(user.id, "paraphrase")]);
  return (
    <div className="max-w-3xl">
      <h1 className="text-4xl font-bold">Paraphrase Trainer</h1>
      <p className="mt-3 max-w-prose">
        <Bi
          lang={lang}
          text={{
            en: "In Reading and Listening the question says the same as the text in other words. In Writing and Speaking you have to do it yourself.",
            bn: "Reading আর Listening-এ প্রশ্ন একই কথা অন্যভাবে বলে। Writing আর Speaking-এ সেটা আপনাকে করতে হয়।",
          }}
        />
      </p>
      <SetList
        lang={lang}
        items={PARAPHRASE.map((set) => ({
          href: `/paraphrase/${set.id}`,
          title: set.title,
          about: pick(lang, {
            en: `${set.level}, ${set.exercises.length} questions`,
            bn: `${set.level}, ${num("bn", set.exercises.length)}টা প্রশ্ন`,
          }),
          result: results.get(set.id),
        }))}
      />
    </div>
  );
}
