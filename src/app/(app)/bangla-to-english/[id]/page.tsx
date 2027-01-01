import { BANGLA } from "@content/labs/bangla";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { BanglaWriter } from "@/features/labs/bangla-writer";
import { requireUser } from "@/lib/auth/session";
import { pick } from "@/lib/i18n";
import { getLang } from "@/lib/prefs";

type Props = { params: Promise<{ id: string }> };

export const metadata: Metadata = { title: "Bangla to English" };

export default async function BanglaSetPage({ params }: Props) {
  await requireUser();
  const { id } = await params;
  const set = BANGLA.find((one) => one.id === id);
  if (!set) notFound();
  const lang = await getLang();
  return (
    <div>
      <Link href="/bangla-to-english" className="link">
        {pick(lang, { en: "Bangla to English", bn: "বাংলা থেকে English" })}
      </Link>
      <h1 className="mt-2 text-3xl font-bold">{pick(lang, set.title)}</h1>
      <BanglaWriter lang={lang} set={set} />
    </div>
  );
}
