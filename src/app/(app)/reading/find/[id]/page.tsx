import { SPEED_TEXTS } from "@content/labs/speed";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { cuesOf } from "@/features/gym/cues";
import { Find } from "@/features/gym/find";
import { getResults } from "@/features/results/queries";
import { requireUser } from "@/lib/auth/session";
import { pick } from "@/lib/i18n";
import { getLang } from "@/lib/prefs";

type Props = { params: Promise<{ id: string }> };

const find = (id: string) => SPEED_TEXTS.find((text) => text.id === id);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: find((await params).id)?.title.en ?? "Find it" };
}

export default async function FindTextPage({ params }: Props) {
  const user = await requireUser();
  const one = find((await params).id);
  if (!one) notFound();
  const lang = await getLang();
  const times = (await getResults(user.id, "find")).get(one.id)?.times ?? 0;
  // Other names and numbers every time.
  const cues = cuesOf(one.paragraphs, (times + 1) * 911, 8);
  return (
    <div>
      <Link href="/reading/find" className="link">
        {pick(lang, { en: "Find it", bn: "খুঁজে বের করুন" })}
      </Link>
      <h1 className="mt-2 mb-5 text-3xl">{pick(lang, one.title)}</h1>
      <Find lang={lang} id={one.id} paragraphs={one.paragraphs} cues={cues} back={{ href: "/reading/find", text: { en: "Another text", bn: "আরেকটা লেখা" } }} />
    </div>
  );
}
