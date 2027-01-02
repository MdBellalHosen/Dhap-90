import { DESCRIBE } from "@content/labs/describe";
import type { Metadata } from "next";
import Link from "next/link";

import { Describe } from "@/features/gym/describe";
import { getResults } from "@/features/results/queries";
import { mixed, mixer } from "@/features/words/quiz";
import { requireUser } from "@/lib/auth/session";
import { pick } from "@/lib/i18n";
import { getLang } from "@/lib/prefs";

export const metadata: Metadata = { title: "Say it without the word" };

const SIZE = 5;

export default async function DescribePage() {
  const user = await requireUser();
  const [lang, results] = await Promise.all([getLang(), getResults(user.id, "describe")]);
  const times = results.get("all")?.times ?? 0;
  const words = mixed(DESCRIBE, mixer((times + 1) * 6007)).slice(0, SIZE);
  return (
    <div className="max-w-3xl">
      <Link href="/speaking" className="link">
        Speaking
      </Link>
      <h1 className="mt-2 text-3xl">{pick(lang, { en: "Say it without the word", bn: "শব্দটা না বলে বোঝান" })}</h1>
      <p className="mt-2 mb-7 max-w-prose">
        {pick(lang, {
          en: "Even strong speakers forget words. They say what the thing is, and nobody notices. Examiners give marks for it: the band descriptors call it paraphrase.",
          bn: "ভালো বক্তারাও শব্দ ভোলেন। তাঁরা জিনিসটা কী তা বলে দেন, কেউ টেরও পায় না। এতে নম্বর আছে: band descriptor-এ এর নাম paraphrase।",
        })}
      </p>
      <Describe lang={lang} words={words} back={{ href: "/speaking", text: { en: "Back to Speaking", bn: "Speaking-এ ফিরুন" } }} />
    </div>
  );
}
