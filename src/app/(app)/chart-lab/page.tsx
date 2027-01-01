import type { Metadata } from "next";

import { Bi } from "@/components/bi";
import { SetList } from "@/features/labs/list";
import { getBank } from "@/features/prompts/queries";
import { FORM_NAMES } from "@/features/prompts/types";
import { getResults } from "@/features/results/queries";
import { requireUser } from "@/lib/auth/session";
import { pick } from "@/lib/i18n";
import { getLang } from "@/lib/prefs";

export const metadata: Metadata = { title: "Chart Lab" };

export default async function ChartLabPage() {
  const user = await requireUser();
  const [lang, bank, results] = await Promise.all([getLang(), getBank("writing"), getResults(user.id, "chart")]);
  return (
    <div className="max-w-3xl">
      <h1 className="text-4xl font-bold">Chart Lab</h1>
      <p className="mt-3 max-w-prose">
        <Bi
          lang={lang}
          text={{
            en: "Without a clear overview, Task Achievement stops at 6. Here you write only that: look for a minute, then say the main thing in one or two sentences.",
            bn: "পরিষ্কার overview না থাকলে Task Achievement 6-এ আটকে যায়। এখানে শুধু সেটাই লিখবেন: এক মিনিট দেখুন, তারপর মূল কথাটা এক-দুই sentence-এ বলুন।",
          }}
        />
      </p>
      <SetList
        lang={lang}
        items={bank
          .filter((prompt) => prompt.part === 1)
          .map((prompt) => ({
            href: `/chart-lab/${prompt.id}`,
            title: prompt.title,
            about: pick(lang, FORM_NAMES[prompt.form!]),
            result: results.get(prompt.id),
          }))}
      />
    </div>
  );
}
