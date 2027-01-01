import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { getLessons } from "@/features/lessons/queries";
import { examOf } from "@/features/settings/types";
import { DayView } from "@/features/plan/day-view";
import { getPlan } from "@/features/plan/queries";
import { requireUser } from "@/lib/auth/session";
import { num, pick } from "@/lib/i18n";
import { getLang } from "@/lib/prefs";

type Props = { params: Promise<{ day: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: `Day ${(await params).day}` };
}

export default async function DayPage({ params }: Props) {
  const user = await requireUser();
  const [{ day: param }, lang, plan, lessons] = await Promise.all([params, getLang(), getPlan(user.id), getLessons(examOf(user.settings))]);
  const day = plan.find((entry) => String(entry.dayNo) === param);
  if (!day) notFound();

  const link = (no: number) => (
    <Link href={`/plan/${no}`} className="button button-plain">
      {pick(lang, { en: `Day ${no}`, bn: `দিন ${num("bn", no)}` })}
    </Link>
  );

  return (
    <div className="max-w-3xl">
      <DayView lang={lang} day={day} short={user.settings.dayLength === "short"} lessons={lessons} />
      <nav
        aria-label={pick(lang, { en: "Other days", bn: "অন্য দিন" })}
        className="mt-8 flex flex-wrap justify-between gap-3"
      >
        {day.dayNo > 1 ? link(day.dayNo - 1) : <span />}
        <Link href="/plan" className="button button-plain">
          {pick(lang, { en: "Whole plan", bn: "পুরো plan" })}
        </Link>
        {day.dayNo < plan.length ? link(day.dayNo + 1) : <span />}
      </nav>
    </div>
  );
}
