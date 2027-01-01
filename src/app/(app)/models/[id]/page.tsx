import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ChartView } from "@/features/prompts/charts";
import { ModelAnswers } from "@/features/prompts/model-answers";
import { getPrompt } from "@/features/prompts/queries";
import { requireUser } from "@/lib/auth/session";
import { pick } from "@/lib/i18n";
import { getLang } from "@/lib/prefs";

type Props = { params: Promise<{ id: string }> };

export const metadata: Metadata = { title: "Model answers" };

export default async function ModelPage({ params }: Props) {
  await requireUser();
  const [lang, prompt] = await Promise.all([getLang(), getPrompt((await params).id)]);
  if (!prompt || prompt.body.kind === "topic" || prompt.body.models.length === 0) notFound();
  const { body } = prompt;
  const question = body.kind === "writing" ? body.question : body.task;
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-8">
      <div className="max-w-3xl">
        <Link href="/models" className="link">
          {pick(lang, { en: "Model answers", bn: "নমুনা উত্তর" })}
        </Link>
        <h1 className="mt-1 text-4xl font-bold">{pick(lang, prompt.title)}</h1>
        <p lang="en" className="mt-3 text-lg whitespace-pre-line">
          {question.en}
        </p>
        {lang !== "en" && (
          <p lang="bn" className="text-soft">
            {question.bn}
          </p>
        )}
      </div>
      {body.kind === "writing" &&
        body.figures.map((figure, i) => (
          <div key={i} className="max-w-3xl rounded-xl border border-line bg-sheet p-4">
            <ChartView chart={figure} />
          </div>
        ))}
      <h2 className="sr-only">{pick(lang, { en: "Model answers", bn: "নমুনা উত্তর" })}</h2>
      <ModelAnswers lang={lang} models={body.models} />
      <p>
        <Link href={`/${prompt.skill}/${prompt.id}`} className="button button-main">
          {prompt.skill === "writing"
            ? pick(lang, { en: "Write your own", bn: "নিজে লিখুন" })
            : pick(lang, { en: "Say your own", bn: "নিজে বলুন" })}
        </Link>
      </p>
    </div>
  );
}
