import { SPEED_TEXTS } from "@content/labs/speed";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { FiveReads } from "@/features/gym/five-reads";
import { mixed, mixer } from "@/features/words/quiz";
import { requireUser } from "@/lib/auth/session";
import { pick } from "@/lib/i18n";
import { getLang } from "@/lib/prefs";

type Props = { params: Promise<{ id: string }> };

const find = (id: string) => SPEED_TEXTS.find((text) => text.id === id);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: find((await params).id)?.title.en ?? "Five reads" };
}

export default async function FiveTextPage({ params }: Props) {
  await requireUser();
  const one = find((await params).id);
  if (!one) notFound();
  const lang = await getLang();
  const random = mixer(one.paragraphs[0]!.length);
  return (
    <div>
      <Link href="/reading/five" className="link">
        {pick(lang, { en: "Five reads", bn: "পাঁচবার পড়া" })}
      </Link>
      <h1 className="mt-2 mb-5 text-3xl">{pick(lang, one.title)}</h1>
      <FiveReads
        lang={lang}
        text={{
          id: one.id,
          title: one.title.en,
          paragraphs: one.paragraphs,
          words: one.paragraphs.join(" ").split(/\s+/).length,
          questions: one.questions.map(({ question, options }) => ({ question, options: mixed(options, random), right: options[0] })),
        }}
        back={{ href: "/reading/five", text: { en: "Another text", bn: "আরেকটা লেখা" } }}
      />
    </div>
  );
}
