import { DICTATION, NUMBERS } from "@content/labs/listen";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Dictation } from "@/features/labs/dictation";
import { clipsFor } from "@/features/labs/recordings";
import { requireUser } from "@/lib/auth/session";
import { pick } from "@/lib/i18n";
import { getLang } from "@/lib/prefs";

type Props = { params: Promise<{ id: string }> };

const findSet = (id: string) => [...DICTATION, ...NUMBERS].find((set) => set.id === id);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: findSet((await params).id)?.title.en ?? "Dictation" };
}

export default async function DictationSetPage({ params }: Props) {
  await requireUser();
  const set = findSet((await params).id);
  if (!set) notFound();
  const lang = await getLang();
  const audio = `labs/${set.id}`;
  return (
    <div>
      <Link href="/dictation" className="link">
        {pick(lang, { en: "All sets", bn: "সব set" })}
      </Link>
      <h1 className="mt-2 mb-4 text-3xl font-bold">{pick(lang, set.title)}</h1>
      <Dictation lang={lang} set={set} audio={audio} clips={clipsFor(audio)} />
    </div>
  );
}
