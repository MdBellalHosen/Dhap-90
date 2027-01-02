import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { getLessons } from "@/features/lessons/queries";
import { nextPlace, type Place } from "@/features/plan/places";
import { getPlan } from "@/features/plan/queries";
import { examOf } from "@/features/settings/types";
import { LearnPage } from "@/features/words/learn-page";
import { getDayWords } from "@/features/words/queries";
import { requireUser } from "@/lib/auth/session";
import { num } from "@/lib/i18n";
import { getLang } from "@/lib/prefs";

type Props = { params: Promise<{ day: string }>; searchParams: Promise<{ check?: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: `Words, Day ${(await params).day}` };
}

export default async function DayWordsPage({ params, searchParams }: Props) {
  const user = await requireUser();
  const dayNo = Number((await params).day);
  if (!Number.isInteger(dayNo) || dayNo < 1 || dayNo > 90) notFound();
  const [lang, words, plan, lessons, { check }] = await Promise.all([
    getLang(),
    getDayWords(user.id, dayNo),
    getPlan(user.id),
    getLessons(examOf(user.settings)),
    searchParams,
  ]);
  if (words.length === 0) notFound();
  const day = plan[dayNo - 1];
  const next: Place = day
    ? nextPlace(day, "words", lessons)
    : { href: "/words", text: { en: "All words", bn: "সব শব্দ" } };

  return (
    <LearnPage
      lang={lang}
      title={{ en: `Words for Day ${dayNo}`, bn: `দিন ${num("bn", dayNo)}-এর শব্দ` }}
      words={words}
      seed={dayNo * 97}
      next={next}
      here={`/words/day/${dayNo}`}
      checking={check === "1"}
    />
  );
}
