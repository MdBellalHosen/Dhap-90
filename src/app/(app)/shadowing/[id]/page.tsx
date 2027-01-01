import { SHADOWING } from "@content/labs/shadowing";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { clipsFor } from "@/features/labs/recordings";
import { ShadowTalkView } from "@/features/labs/shadow-talk";
import { requireUser } from "@/lib/auth/session";
import { pick } from "@/lib/i18n";
import { getLang } from "@/lib/prefs";

type Props = { params: Promise<{ id: string }> };

export const metadata: Metadata = { title: "Shadowing" };

export default async function ShadowTalkPage({ params }: Props) {
  await requireUser();
  const { id } = await params;
  const talk = SHADOWING.find((one) => one.id === id);
  const audio = `labs/shadow-${id}`;
  const clips = clipsFor(audio);
  if (!talk || clips.length !== talk.lines.length) notFound();
  const lang = await getLang();
  return (
    <div>
      <Link href="/shadowing" className="link">
        Shadowing
      </Link>
      <h1 className="mt-2 text-3xl font-bold">{pick(lang, talk.title)}</h1>
      <ShadowTalkView lang={lang} talk={talk} audio={audio} clips={clips} />
    </div>
  );
}
