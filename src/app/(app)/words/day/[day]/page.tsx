import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { getLessons } from "@/features/lessons/queries";
import { examOf } from "@/features/settings/types";
import { nextPlace, type Place } from "@/features/plan/places";
import { getPlan } from "@/features/plan/queries";
import { Learn } from "@/features/words/learn";
import { getDayWords, getOtherMeanings } from "@/features/words/queries";
import { WordRows } from "@/features/words/word-rows";
import { requireUser } from "@/lib/auth/session";
import { num, pick } from "@/lib/i18n";
import { getLang } from "@/lib/prefs";

type Props = { params: Promise<{ day: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: `Words, Day ${(await params).day}` };
}

export default async function DayWordsPage({ params }: Props) {
  const user = await requireUser();
  const dayNo = Number((await params).day);
  if (!Number.isInteger(dayNo) || dayNo < 1 || dayNo > 90) notFound();
  const [lang, words, plan, lessons] = await Promise.all([
    getLang(),
    getDayWords(user.id, dayNo),
    getPlan(user.id),
    getLessons(examOf(user.settings)),
  ]);
  if (words.length === 0) notFound();
  const others = await getOtherMeanings(words.map((word) => word.id));
  const day = plan[dayNo - 1];
  const next: Place = day
    ? nextPlace(day, "words", lessons)
    : { href: "/words", text: { en: "All words", bn: "সব শব্দ" } };

  return (
    <div>
      <Link href="/words" className="link">
        {pick(lang, { en: "All words", bn: "সব শব্দ" })}
      </Link>
      <h1 className="mt-2 mb-5 text-3xl font-bold">
        {pick(lang, { en: `Words for Day ${dayNo}`, bn: `দিন ${num("bn", dayNo)}-এর শব্দ` })}
      </h1>
      <Learn lang={lang} words={words} others={others} seed={dayNo * 97} next={next}>
        <div className="max-w-3xl">
          <p className="mb-4">
            {pick(lang, {
              en: "You have learnt all of these. They come back in your review by themselves.",
              bn: "এগুলো সব শেখা হয়েছে। Review-তে নিজে থেকেই আবার আসবে।",
            })}
          </p>
          <WordRows lang={lang} words={words} />
          <Link href={next.href} className="button button-main mt-6">
            {pick(lang, next.text)}
          </Link>
        </div>
      </Learn>
    </div>
  );
}
