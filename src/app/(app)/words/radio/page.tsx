import type { Metadata } from "next";
import Link from "next/link";

import { getRadioWords, getSetWords } from "@/features/words/queries";
import { readSet } from "@/features/words/decks";
import { Radio } from "@/features/words/radio";
import { requireUser } from "@/lib/auth/session";
import { num, pick } from "@/lib/i18n";
import { getLang } from "@/lib/prefs";

export const metadata: Metadata = { title: "Word Radio" };

const SIZE = 60;

type Props = { searchParams: Promise<{ set?: string | string[] }> };

export default async function RadioPage({ searchParams }: Props) {
  const user = await requireUser();
  const wanted = String((await searchParams).set ?? "");
  const found = readSet(wanted);
  const [lang, list] = await Promise.all([getLang(), found ? getSetWords(user.id, wanted) : getRadioWords(user.id, SIZE)]);
  const words = list.flatMap(({ id, en, bn, example, audio, clip }) => (audio && clip ? [{ id, en, bn, example, audio, clip }] : []));
  const back = found ? `/words/set/${wanted}` : "/words";

  return (
    <div className="max-w-2xl">
      <Link href={back} className="link">
        {found ? pick(lang, { en: `${found.deck.name.en}, set ${found.set}`, bn: `${found.deck.name.bn}, set ${num("bn", found.set)}` }) : pick(lang, { en: "All words", bn: "সব শব্দ" })}
      </Link>
      <h1 className="mt-2 text-3xl">Word Radio</h1>
      <p className="mt-2 mb-6 max-w-prose">
        {pick(lang, {
          en: "For the bus or the kitchen. You hear a word, think of the meaning, then hear the word again. Nothing to press.",
          bn: "বাসে বা রান্নাঘরে শোনার জন্য। একটা শব্দ শুনবেন, অর্থটা মনে করবেন, তারপর শব্দটা আবার। কিছু চাপতে হয় না।",
        })}
      </p>
      <Radio lang={lang} words={words} />
    </div>
  );
}
