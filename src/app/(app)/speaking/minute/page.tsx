import type { Metadata } from "next";
import Link from "next/link";

import { Minute } from "@/features/gym/minute";
import { getBank } from "@/features/prompts/queries";
import { getResults } from "@/features/results/queries";
import { mixed, mixer } from "@/features/words/quiz";
import { requireUser } from "@/lib/auth/session";
import { pick } from "@/lib/i18n";
import { getLang } from "@/lib/prefs";

export const metadata: Metadata = { title: "One minute without a stop" };

export default async function MinutePage() {
  const user = await requireUser();
  const [lang, bank, results] = await Promise.all([getLang(), getBank("speaking"), getResults(user.id, "minute")]);
  const random = mixer(((results.get("all")?.times ?? 0) + 1) * 4409);
  // Questions of Part 3: there is always enough to say about them for a minute.
  const questions = mixed(
    bank.flatMap((prompt) => (prompt.body.kind === "card" ? prompt.body.questions.map(({ en, bn }) => ({ en, bn })) : [])),
    random,
  ).slice(0, 20);
  return (
    <div className="max-w-3xl">
      <Link href="/speaking" className="link">
        Speaking
      </Link>
      <h1 className="mt-2 text-3xl">{pick(lang, { en: "One minute without a stop", bn: "না থেমে এক মিনিট" })}</h1>
      <p className="mt-2 mb-7 max-w-prose">
        {pick(lang, {
          en: "Talk for a minute and let no silence last longer than two seconds. Mistakes do not count here. Only going on counts.",
          bn: "এক মিনিট বলুন, কোথাও দুই সেকেন্ডের বেশি চুপ নয়। এখানে ভুল ধরা হয় না, শুধু চালিয়ে যাওয়াটাই দেখা হয়।",
        })}
      </p>
      <Minute lang={lang} questions={questions} back={{ href: "/speaking", text: { en: "Back to Speaking", bn: "Speaking-এ ফিরুন" } }} />
    </div>
  );
}
