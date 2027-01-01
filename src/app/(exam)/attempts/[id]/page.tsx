import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";

import { getDb } from "@/db";
import { Player } from "@/features/tests/player/player";
import { getAttempt, getPaper, withoutAnswers } from "@/features/tests/queries";
import { secondsAllowed } from "@/features/tests/timing";
import { requireUser } from "@/lib/auth/session";
import { pick } from "@/lib/i18n";
import { getLang } from "@/lib/prefs";

type Props = { params: Promise<{ id: string }> };

export const metadata: Metadata = { title: "Test" };

export default async function AttemptPage({ params }: Props) {
  const user = await requireUser();
  const attempt = await getAttempt(user.id, Number((await params).id));
  if (!attempt) notFound();
  if (attempt.submittedAt) redirect(`/attempts/${attempt.id}/result`);

  const [lang, sections] = await Promise.all([
    getLang(),
    getPaper(getDb(), attempt.testId, attempt.paper, attempt.parts),
  ]);
  if (sections.length === 0) notFound();

  return (
    <Player
      id={attempt.id}
      lang={lang}
      paper={attempt.paper}
      mode={attempt.mode}
      title={pick(lang, attempt.title)}
      sections={withoutAnswers(sections)}
      allowed={secondsAllowed(attempt.paper, attempt.mode, sections)}
    />
  );
}
