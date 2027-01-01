import { SPEED_TEXTS } from "@content/labs/speed";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { SpeedReading } from "@/features/labs/speed-reading";
import { mixed, mixer } from "@/features/words/quiz";
import { requireUser } from "@/lib/auth/session";
import { pick } from "@/lib/i18n";
import { getLang } from "@/lib/prefs";

type Props = { params: Promise<{ id: string }> };

const findText = (id: string) => SPEED_TEXTS.find((text) => text.id === id);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: findText((await params).id)?.title.en ?? "Speed reading" };
}

export default async function SpeedTextPage({ params }: Props) {
  await requireUser();
  const text = findText((await params).id);
  if (!text) notFound();
  const lang = await getLang();
  const random = mixer(text.paragraphs[0]!.length);
  return (
    <div>
      <Link href="/speed-reading" className="link">
        {pick(lang, { en: "All texts", bn: "সব লেখা" })}
      </Link>
      <h1 className="mt-2 mb-4 text-3xl font-bold">{pick(lang, text.title)}</h1>
      <SpeedReading
        lang={lang}
        text={{
          id: text.id,
          title: text.title.en,
          paragraphs: text.paragraphs,
          words: text.paragraphs.join(" ").split(/\s+/).length,
          questions: text.questions.map(({ question, options }) => ({
            question,
            options: mixed(options, random),
            right: options[0],
          })),
        }}
      />
    </div>
  );
}
