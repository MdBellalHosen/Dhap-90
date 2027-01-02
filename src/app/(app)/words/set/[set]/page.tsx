import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { DECKS, readSet, setId, SETS } from "@/features/words/decks";
import { LearnPage } from "@/features/words/learn-page";
import { getSetWords } from "@/features/words/queries";
import { requireUser } from "@/lib/auth/session";
import { num } from "@/lib/i18n";
import { getLang } from "@/lib/prefs";

type Props = { params: Promise<{ set: string }>; searchParams: Promise<{ check?: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const found = readSet((await params).set);
  return { title: found ? `${found.deck.name.en}, set ${found.set}` : "Words" };
}

export default async function SetWordsPage({ params, searchParams }: Props) {
  const user = await requireUser();
  const id = (await params).set;
  const found = readSet(id);
  if (!found) notFound();
  const [lang, words, { check }] = await Promise.all([getLang(), getSetWords(user.id, id), searchParams]);
  if (words.length === 0) notFound();
  const { deck, set } = found;
  const at = DECKS.indexOf(deck);
  const following = set < SETS.length ? setId(deck.id, set + 1) : DECKS[at + 1] && setId(DECKS[at + 1]!.id, 1);

  return (
    <LearnPage
      lang={lang}
      title={{ en: `${deck.name.en}, set ${set}`, bn: `${deck.name.bn}, set ${num("bn", set)}` }}
      about={{ en: `Level ${deck.level}`, bn: `Level ${deck.level}` }}
      words={words}
      seed={at * 131 + set * 17 + 3}
      next={
        following
          ? { href: `/words/set/${following}`, text: { en: "Next set", bn: "পরের set" } }
          : { href: "/words", text: { en: "All words", bn: "সব শব্দ" } }
      }
      here={`/words/set/${id}`}
      checking={check === "1"}
    />
  );
}
