import { PROOFS } from "@content/labs/prove";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Prove } from "@/features/gym/prove";
import { requireUser } from "@/lib/auth/session";
import { pick } from "@/lib/i18n";
import { getLang } from "@/lib/prefs";

type Props = { params: Promise<{ id: string }> };

const find = (id: string) => PROOFS.find((text) => text.id === id);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: find((await params).id)?.title.en ?? "Prove it" };
}

export default async function ProveTextPage({ params }: Props) {
  await requireUser();
  const one = find((await params).id);
  if (!one) notFound();
  const lang = await getLang();
  return (
    <div>
      <Link href="/reading/prove" className="link">
        {pick(lang, { en: "Prove it", bn: "প্রমাণ দিন" })}
      </Link>
      <h1 className="mt-2 mb-5 text-3xl">{pick(lang, one.title)}</h1>
      <Prove lang={lang} text={one} back={{ href: "/reading/prove", text: { en: "Another text", bn: "আরেকটা লেখা" } }} />
    </div>
  );
}
