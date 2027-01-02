import { LETTER_SETS } from "@content/labs/letters";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Bi } from "@/components/bi";
import { QuickPractice } from "@/features/labs/quick-practice";
import { requireUser } from "@/lib/auth/session";
import { num, pick } from "@/lib/i18n";
import { getLang } from "@/lib/prefs";

type Props = { params: Promise<{ id: string }> };

const find = (id: string) => LETTER_SETS.find((set) => set.id === id);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: find((await params).id)?.title.en ?? "Letter Lab" };
}

export default async function LetterSetPage({ params }: Props) {
  await requireUser();
  const set = find((await params).id);
  if (!set) notFound();
  const lang = await getLang();
  return (
    <div className="max-w-3xl">
      <Link href="/letters" className="link">
        Letter Lab
      </Link>
      <h1 className="mt-2 text-3xl font-bold">{pick(lang, set.title)}</h1>
      <QuickPractice
        lang={lang}
        kind="tone"
        practiceKey={set.id}
        exercises={set.exercises}
        start={{ en: `Start: ${set.exercises.length} questions`, bn: `শুরু করুন: ${num("bn", set.exercises.length)}টা প্রশ্ন` }}
        back={{ href: "/letters", text: { en: "Back to Letter Lab", bn: "Letter Lab-এ ফিরুন" } }}
      >
        <p className="max-w-prose">
          <Bi lang={lang} text={set.about} />
        </p>
      </QuickPractice>
    </div>
  );
}
