import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";

import { getDb } from "@/db";
import { SecondTry } from "@/features/mock/second-try";
import { getAnswers, getAttempt, getPaper, withoutAnswers } from "@/features/tests/queries";
import { requireUser } from "@/lib/auth/session";
import { pick } from "@/lib/i18n";
import { getLang } from "@/lib/prefs";

type Props = { params: Promise<{ id: string }> };

export const metadata: Metadata = { title: "Second try" };

export default async function SecondPage({ params }: Props) {
  const user = await requireUser();
  const attempt = await getAttempt(user.id, Number((await params).id));
  if (!attempt) notFound();
  if (!attempt.submittedAt || (attempt.paper !== "listening" && attempt.paper !== "reading")) redirect(`/attempts/${attempt.id}/result`);

  const [lang, full, answers] = await Promise.all([getLang(), getPaper(getDb(), attempt), getAnswers(attempt.id)]);
  const lost = new Set(answers.filter((answer) => !answer.correct).map((answer) => answer.questionId));
  const right = new Map(answers.filter((answer) => answer.correct).map((answer) => [answer.questionId, answer.value]));
  const sections = full
    .map((section) => ({ ...section, groups: section.groups.filter((group) => group.questions.some((question) => lost.has(question.id))) }))
    .filter((section) => section.groups.length > 0);
  if (sections.length === 0) redirect(`/attempts/${attempt.id}/result`);

  return (
    <SecondTry
      lang={lang}
      attempt={attempt.id}
      title={pick(lang, attempt.title)}
      sections={withoutAnswers(sections)}
      right={Object.fromEntries(
        sections.flatMap((section) =>
          section.groups.flatMap((group) =>
            group.questions.flatMap((question) => (right.has(question.id) ? [[question.number, right.get(question.id)!]] : [])),
          ),
        ),
      )}
    />
  );
}
