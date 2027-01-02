import { TYPING } from "@content/labs/typing";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { TypingTrainer } from "@/features/labs/typing-trainer";
import { requireUser } from "@/lib/auth/session";
import { pick } from "@/lib/i18n";
import { getLang } from "@/lib/prefs";

type Props = { params: Promise<{ id: string }> };

const find = (id: string) => TYPING.find((one) => one.id === id);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: find((await params).id)?.title.en ?? "Typing Trainer" };
}

export default async function TypingTextPage({ params }: Props) {
  await requireUser();
  const text = find((await params).id);
  if (!text) notFound();
  const lang = await getLang();
  return (
    <div>
      <Link href="/typing" className="link">
        Typing Trainer
      </Link>
      <h1 className="mt-2 text-3xl font-bold">{pick(lang, text.title)}</h1>
      <TypingTrainer key={text.id} lang={lang} text={text} />
    </div>
  );
}
