import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Partner } from "@/features/talk/partner";
import { TalkResult } from "@/features/talk/result";
import { getTalk } from "@/features/talk/talk";
import { requireUser } from "@/lib/auth/session";
import { pick } from "@/lib/i18n";
import { getLang } from "@/lib/prefs";

export const metadata: Metadata = { title: "Talk" };

export default async function TalkPage({ params }: { params: Promise<{ id: string }> }) {
  const user = await requireUser();
  const [lang, talk] = await Promise.all([getLang(), getTalk(user.id, Number((await params).id))]);
  if (!talk) notFound();

  return (
    <div className="max-w-3xl">
      <Link href="/talk" className="link py-1">
        {pick(lang, { en: "All talks", bn: "সব কথোপকথন" })}
      </Link>
      <h1 className="mt-2 mb-8 text-4xl font-bold">{pick(lang, talk.theme)}</h1>
      {talk.finishedAt ? (
        <TalkResult lang={lang} talk={talk} />
      ) : (
        <Partner key={talk.id} id={talk.id} lang={lang} wanted={talk.wanted} first={talk.turns} done={talk.answered} />
      )}
    </div>
  );
}
