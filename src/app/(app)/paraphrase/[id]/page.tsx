import { PARAPHRASE } from "@content/labs/paraphrase";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Bi } from "@/components/bi";
import { FreeSentences } from "@/features/labs/free-sentences";
import { QuickPractice } from "@/features/labs/quick-practice";
import { requireUser } from "@/lib/auth/session";
import { num, pick } from "@/lib/i18n";
import { getLang } from "@/lib/prefs";

type Props = { params: Promise<{ id: string }> };

const find = (id: string) => PARAPHRASE.find((set) => set.id === id);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: find((await params).id)?.title.en ?? "Paraphrase" };
}

export default async function ParaphraseSetPage({ params }: Props) {
  await requireUser();
  const set = find((await params).id);
  if (!set) notFound();
  const lang = await getLang();
  return (
    <div className="max-w-3xl">
      <Link href="/paraphrase" className="link">
        Paraphrase Trainer
      </Link>
      <h1 className="mt-2 text-3xl font-bold">{pick(lang, set.title)}</h1>
      <p className="mt-3 max-w-prose">
        <Bi lang={lang} text={set.rule} />
      </p>
      <QuickPractice
        lang={lang}
        kind="paraphrase"
        practiceKey={set.id}
        exercises={set.exercises}
        start={{ en: `Start: ${set.exercises.length} questions`, bn: `শুরু করুন: ${num("bn", set.exercises.length)}টা প্রশ্ন` }}
        back={{ href: "/paraphrase", text: { en: "Choose another set", bn: "আরেকটা set বাছুন" } }}
      >
        <section>
          <h2 className="mt-4 mb-4 text-2xl font-bold">{pick(lang, { en: "In your own words", bn: "নিজের ভাষায়" })}</h2>
          <FreeSentences lang={lang} items={set.free} />
        </section>
      </QuickPractice>
    </div>
  );
}
