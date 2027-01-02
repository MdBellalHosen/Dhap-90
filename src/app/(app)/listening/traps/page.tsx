import { TRAPS } from "@content/labs/traps";
import type { Metadata } from "next";
import Link from "next/link";

import { SetList } from "@/features/labs/list";
import { getResults } from "@/features/results/queries";
import { requireUser } from "@/lib/auth/session";
import { num, pick } from "@/lib/i18n";
import { getLang } from "@/lib/prefs";

export const metadata: Metadata = { title: "Which one stayed?" };

export default async function TrapsPage() {
  const user = await requireUser();
  const [lang, results] = await Promise.all([getLang(), getResults(user.id, "traps")]);
  return (
    <div className="max-w-3xl">
      <Link href="/listening" className="link">
        Listening
      </Link>
      <h1 className="mt-2 text-3xl">{pick(lang, { en: "Which one stayed?", bn: "কোনটা টিকল?" })}</h1>
      <p className="mt-2 max-w-prose">{pick(lang, { en: "People in IELTS recordings change their minds. You hear three answers, and only one is left at the end. Then say why the others went.", bn: "IELTS-এর recording-এ মানুষ মত বদলায়। তিনটা উত্তর শুনবেন, শেষে টেকে একটাই। তারপর বলুন বাকিগুলো কেন গেল।" })}</p>
      <SetList
        lang={lang}
        items={TRAPS.map((one) => ({
          href: `/listening/traps/${one.id}`,
          title: one.title,
          about: `${one.level}, ${pick(lang, { en: `${one.talks.length} talks`, bn: `${num("bn", one.talks.length)}টা কথোপকথন` })}`,
          result: results.get(one.id),
        }))}
      />
    </div>
  );
}
