import { PROOFS } from "@content/labs/prove";
import type { Metadata } from "next";
import Link from "next/link";

import { SetList } from "@/features/labs/list";
import { getResults } from "@/features/results/queries";
import { requireUser } from "@/lib/auth/session";
import { num, pick } from "@/lib/i18n";
import { getLang } from "@/lib/prefs";

export const metadata: Metadata = { title: "Prove it" };

export default async function ProvePage() {
  const user = await requireUser();
  const [lang, results] = await Promise.all([getLang(), getResults(user.id, "prove")]);
  return (
    <div className="max-w-3xl">
      <Link href="/reading" className="link">
        Reading
      </Link>
      <h1 className="mt-2 text-3xl">{pick(lang, { en: "Prove it", bn: "প্রমাণ দিন" })}</h1>
      <p className="mt-2 max-w-prose">{pick(lang, { en: "True, False and Not Given bring about a quarter of the Reading marks. Here an answer counts only together with the sentence that proves it.", bn: "True, False, Not Given থেকে Reading-এর প্রায় চার ভাগের এক ভাগ নম্বর। এখানে উত্তর ধরা হয় শুধু প্রমাণের sentence সহ।" })}</p>
      <SetList
        lang={lang}
        items={PROOFS.map((one) => ({
          href: `/reading/prove/${one.id}`,
          title: one.title,
          about: `${one.level}, ${pick(lang, { en: `${one.statements.length} statements`, bn: `${num("bn", one.statements.length)}টা statement` })}`,
          result: results.get(one.id),
        }))}
      />
    </div>
  );
}
