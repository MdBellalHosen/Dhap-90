import { DICTATION } from "@content/labs/listen";
import { SHADOWING } from "@content/labs/shadowing";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { smallGaps } from "@/features/gym/small";
import { type SmallItem, SmallWords } from "@/features/gym/small-words";
import { clipsFor } from "@/features/labs/recordings";
import { getResults } from "@/features/results/queries";
import { requireUser } from "@/lib/auth/session";
import { pick, type Text } from "@/lib/i18n";
import { getLang } from "@/lib/prefs";

type Props = { params: Promise<{ id: string }> };

/** A dictation set or a shadowing talk: both are single sentences with their own places in a recording. */
function find(id: string): { title: Text; lines: { en: string; bn: string }[] } | null {
  const set = DICTATION.find((one) => one.id === id);
  if (set) return { title: set.title, lines: set.items.map((item) => ({ en: item.say, bn: item.bn })) };
  const talk = SHADOWING.find((one) => `shadow-${one.id}` === id);
  return talk ? { title: talk.title, lines: talk.lines.map(([en, bn]) => ({ en, bn })) } : null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: find((await params).id)?.title.en ?? "Small words" };
}

export default async function SmallSetPage({ params }: Props) {
  const user = await requireUser();
  const { id } = await params;
  const one = find(id);
  if (!one) notFound();
  const [lang, results] = await Promise.all([getLang(), getResults(user.id, "small")]);
  const audio = `labs/${id}`;
  const clips = clipsFor(audio);
  const times = results.get(id)?.times ?? 0;
  // Other words are missing the next time.
  const items = one.lines
    .map((line, i): SmallItem => ({ pieces: smallGaps(line.en, (times + 1) * 613 + i * 29), bn: line.bn, clip: clips[i]! }))
    .filter((item) => item.clip && item.pieces.some((piece) => "answer" in piece));

  return (
    <div>
      <Link href="/listening/small" className="link">
        {pick(lang, { en: "Small words", bn: "ছোট শব্দ" })}
      </Link>
      <h1 className="mt-2 mb-5 text-3xl">{pick(lang, one.title)}</h1>
      <SmallWords lang={lang} id={id} audio={audio} items={items} back={{ href: "/listening/small", text: { en: "Another set", bn: "আরেকটা set" } }} />
    </div>
  );
}
