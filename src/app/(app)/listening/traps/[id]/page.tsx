import { TRAPS } from "@content/labs/traps";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Traps } from "@/features/gym/traps";
import { clipsFor } from "@/features/labs/recordings";
import { mixed, mixer } from "@/features/words/quiz";
import { requireUser } from "@/lib/auth/session";
import { pick } from "@/lib/i18n";
import { getLang } from "@/lib/prefs";

type Props = { params: Promise<{ id: string }> };

const find = (id: string) => TRAPS.find((set) => set.id === id);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: find((await params).id)?.title.en ?? "Which one stayed?" };
}

export default async function TrapSetPage({ params }: Props) {
  await requireUser();
  const one = find((await params).id);
  if (!one) notFound();
  const lang = await getLang();
  const audio = `labs/${one.id}`;
  const clips = clipsFor(audio);
  const random = mixer(one.title.en.length * 77);
  const talks = one.talks.map((talk, i) => {
    // The recording holds every line of the set, one after the other.
    const line = one.talks.slice(0, i).reduce((sum, before) => sum + before.lines.length, 0);
    return {
      question: talk.question,
      options: mixed([{ text: talk.stays, reason: null }, ...talk.out], random),
      why: talk.why,
      lines: talk.lines,
      clip: [clips[line]![0], clips[line + talk.lines.length - 1]![1]] as [number, number],
    };
  });
  return (
    <div>
      <Link href="/listening/traps" className="link">
        {pick(lang, { en: "Which one stayed?", bn: "কোনটা টিকল?" })}
      </Link>
      <h1 className="mt-2 mb-5 text-3xl">{pick(lang, one.title)}</h1>
      <Traps lang={lang} id={one.id} audio={audio} talks={talks} back={{ href: "/listening/traps", text: { en: "Another set", bn: "আরেকটা set" } }} />
    </div>
  );
}
