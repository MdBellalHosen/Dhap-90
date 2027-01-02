import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Laps } from "@/features/gym/laps";
import { getPrompt } from "@/features/prompts/queries";
import { requireUser } from "@/lib/auth/session";
import { pick } from "@/lib/i18n";
import { getLang } from "@/lib/prefs";

type Props = { params: Promise<{ id: string }> };

export const metadata: Metadata = { title: "Three laps" };

export default async function LapsCardPage({ params }: Props) {
  await requireUser();
  const [lang, prompt] = await Promise.all([getLang(), getPrompt((await params).id)]);
  if (prompt?.body.kind !== "card") notFound();
  return (
    <div>
      <Link href="/speaking/laps" className="link">
        {pick(lang, { en: "Three laps", bn: "তিন চক্কর" })}
      </Link>
      <h1 className="mt-2 mb-5 text-3xl">{pick(lang, prompt.title)}</h1>
      <Laps
        lang={lang}
        id={prompt.id}
        task={prompt.body.task}
        points={prompt.body.points}
        back={{ href: "/speaking/laps", text: { en: "Another subject", bn: "আরেকটা বিষয়" } }}
      />
    </div>
  );
}
