import { LONG_SENTENCES } from "@content/labs/unpack";
import type { Metadata } from "next";
import Link from "next/link";

import { Unpack } from "@/features/gym/unpack";
import { getResults } from "@/features/results/queries";
import { mixed, mixer } from "@/features/words/quiz";
import { requireUser } from "@/lib/auth/session";
import { pick } from "@/lib/i18n";
import { getLang } from "@/lib/prefs";

export const metadata: Metadata = { title: "Long sentences" };

const SIZE = 5;

export default async function UnpackPage() {
  const user = await requireUser();
  const [lang, results] = await Promise.all([getLang(), getResults(user.id, "unpack")]);
  const times = results.get("all")?.times ?? 0;
  const random = mixer((times + 1) * 2963);
  const sentences = mixed(LONG_SENTENCES, random)
    .slice(0, SIZE)
    .map((one) => ({
      sentence: one.sentence,
      questions: one.questions.map((question) => ({ ask: question.ask, options: mixed(question.options, random), right: question.options[0], why: question.why })),
    }));

  return (
    <div className="max-w-3xl">
      <Link href="/reading" className="link">
        Reading
      </Link>
      <h1 className="mt-2 text-3xl">{pick(lang, { en: "Long sentences", bn: "লম্বা sentence" })}</h1>
      <p className="mt-2 mb-5 max-w-prose">
        {pick(lang, {
          en: "A long sentence is a short one with things hung on it. Find who, find the verb, leave out what stands between commas, and the meaning is there.",
          bn: "লম্বা sentence আসলে একটা ছোট sentence, গায়ে বাড়তি জিনিস ঝোলানো। কে আর verb খুঁজুন, দুই কমার মাঝেরটা বাদ দিন, অর্থ বেরিয়ে আসবে।",
        })}
      </p>
      <Unpack lang={lang} sentences={sentences} back={{ href: "/reading", text: { en: "Back to Reading", bn: "Reading-এ ফিরুন" } }} />
    </div>
  );
}
