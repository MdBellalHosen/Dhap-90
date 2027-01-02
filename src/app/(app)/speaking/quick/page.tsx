import type { Metadata } from "next";
import Link from "next/link";

import { Quick } from "@/features/gym/quick";
import { getBank } from "@/features/prompts/queries";
import { getResults } from "@/features/results/queries";
import { mixed, mixer } from "@/features/words/quiz";
import { requireUser } from "@/lib/auth/session";
import { pick } from "@/lib/i18n";
import { getLang } from "@/lib/prefs";

export const metadata: Metadata = { title: "Quick answers" };

const SIZE = 6;

export default async function QuickPage() {
  const user = await requireUser();
  const [lang, bank, results] = await Promise.all([getLang(), getBank("speaking"), getResults(user.id, "quick")]);
  const times = results.get("all")?.times ?? 0;
  const random = mixer((times + 1) * 5501);
  // One question from each of six subjects.
  const questions = mixed(bank.filter((prompt) => prompt.body.kind === "topic"), random)
    .slice(0, SIZE)
    .flatMap((prompt) => {
      const question = prompt.body.kind === "topic" ? mixed(prompt.body.questions, random)[0] : undefined;
      return question ? [{ en: question.en, bn: question.bn, audio: prompt.audio, clip: question.clip ?? null }] : [];
    });
  return (
    <div className="max-w-3xl">
      <Link href="/speaking" className="link">
        Speaking
      </Link>
      <h1 className="mt-2 mb-3 text-3xl">{pick(lang, { en: "Quick answers", bn: "ঝটপট উত্তর" })}</h1>
      <Quick lang={lang} questions={questions} back={{ href: "/speaking", text: { en: "Back to Speaking", bn: "Speaking-এ ফিরুন" } }} />
    </div>
  );
}
