import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Bi } from "@/components/bi";
import { getPrompt } from "@/features/prompts/queries";
import { questionOf, TASK_RULES, type WritingBody } from "@/features/prompts/types";
import { Corrections, MarkedText } from "@/features/scoring/feedback-view";
import { getEssay } from "@/features/scoring/queries";
import { RewriteForm } from "@/features/scoring/rewrite-form";
import { requireUser } from "@/lib/auth/session";
import { pick } from "@/lib/i18n";
import { getLang } from "@/lib/prefs";

type Props = { params: Promise<{ id: string }> };

export const metadata: Metadata = { title: "Rewrite" };

export default async function RewritePage({ params }: Props) {
  const user = await requireUser();
  const found = await getEssay(user.id, Number((await params).id));
  if (!found) notFound();
  const { essay } = found;
  const [lang, prompt] = await Promise.all([getLang(), getPrompt(found.promptId)]);
  const corrections = essay.score?.feedback.corrections ?? [];
  const body = prompt!.body as WritingBody;

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-8">
      <div className="max-w-3xl">
        <Link href={`/essays/${essay.id}`} className="link">
          {pick(lang, { en: "Back to the feedback", bn: "Feedback-এ ফিরুন" })}
        </Link>
        <h1 className="mt-1 text-4xl font-bold">{pick(lang, { en: "Write it again", bn: "আবার লিখুন" })}</h1>
        <p lang="en" className="mt-3 max-w-prose text-lg whitespace-pre-line">
          {questionOf(body)}
        </p>
        {essay.score && (
          <ul className="mt-4 grid max-w-prose list-disc gap-1 pl-5">
            {essay.score.criteria.map((one) => (
              <li key={one.key}>
                <Bi lang={lang} text={one.next} />
              </li>
            ))}
          </ul>
        )}
      </div>
      <div className="grid gap-x-10 gap-y-8 lg:grid-cols-2">
        <section className="lg:order-2">
          <h2 className="mb-3 text-xl font-bold">{pick(lang, { en: "New version", bn: "নতুন version" })}</h2>
          <RewriteForm lang={lang} id={essay.id} text={essay.text} words={TASK_RULES[prompt!.part].words} />
        </section>
        <section>
          <h2 className="mb-3 text-xl font-bold">{pick(lang, { en: "This version", bn: "এই version" })}</h2>
          <MarkedText text={essay.text} corrections={corrections} />
          {corrections.length > 0 && (
            <div className="mt-6">
              <Corrections lang={lang} list={corrections} />
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
