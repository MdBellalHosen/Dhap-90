import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Bi } from "@/components/bi";
import { ModelAnswers } from "@/features/prompts/model-answers";
import { getPrompt } from "@/features/prompts/queries";
import { StartWork } from "@/features/prompts/start";
import { TASK_RULES } from "@/features/prompts/types";
import { TaskText } from "@/features/tests/player/writing";
import { requireUser } from "@/lib/auth/session";
import { num, pick } from "@/lib/i18n";
import { getLang } from "@/lib/prefs";

type Props = { params: Promise<{ id: string }> };

export const metadata: Metadata = { title: "Writing" };

export default async function WritingTaskPage({ params }: Props) {
  await requireUser();
  const [lang, prompt] = await Promise.all([getLang(), getPrompt((await params).id)]);
  if (prompt?.body.kind !== "writing") notFound();
  const { body, part } = prompt;
  const { minutes } = TASK_RULES[part];

  return (
    <div className="grid max-w-3xl grid-cols-[minmax(0,1fr)] gap-10">
      <div>
        <Link href="/writing" className="link">
          Writing
        </Link>
        <h1 className="mt-1 text-4xl font-bold">{pick(lang, prompt.title)}</h1>
      </div>
      <TaskText task={{ part, question: body.question, figures: body.figures, letter: body.letter }} ui={lang} />
      <div className="flex flex-wrap gap-3">
        <StartWork paper="writing" mode="test" prompts={[prompt.id]}>
          {pick(lang, { en: `Write it in ${minutes} minutes`, bn: `${num("bn", minutes)} মিনিটে লিখুন` })}
        </StartWork>
        <StartWork paper="writing" mode="practice" prompts={[prompt.id]} plain>
          {pick(lang, { en: "Write without a clock", bn: "সময় ছাড়া লিখুন" })}
        </StartWork>
        {part === 2 && (
          <Link href={`/ideas#${prompt.topic}`} className="button button-plain">
            {pick(lang, { en: "Ideas for this topic", bn: "এই topic-এর ভাবনা" })}
          </Link>
        )}
      </div>
      {body.overview && (
        <details className="rounded-xl border border-line bg-sheet p-5">
          <summary className="link">{pick(lang, { en: "What the overview should say", bn: "Overview-তে যা থাকা উচিত" })}</summary>
          <p className="mt-3">
            <Bi lang={lang} text={body.overview} />
          </p>
        </details>
      )}
      {body.models.length > 0 && (
        <details className="rounded-xl border border-line bg-sheet p-5">
          <summary className="link">
            {pick(lang, { en: "Model answers. Write your own first.", bn: "নমুনা উত্তর। আগে নিজে লিখুন।" })}
          </summary>
          <div className="mt-4">
            <ModelAnswers lang={lang} models={body.models} />
          </div>
        </details>
      )}
    </div>
  );
}
