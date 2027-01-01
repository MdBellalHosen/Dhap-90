import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ClipButton } from "@/components/clip-button";
import { ModelAnswers } from "@/features/prompts/model-answers";
import { getPrompt } from "@/features/prompts/queries";
import { StartWork } from "@/features/prompts/start";
import type { Prompt } from "@/features/prompts/types";
import { requireUser } from "@/lib/auth/session";
import { type Lang, pick } from "@/lib/i18n";
import { getLang } from "@/lib/prefs";

type Props = { params: Promise<{ id: string }> };

export const metadata: Metadata = { title: "Speaking" };

export default async function SpeakingTaskPage({ params }: Props) {
  await requireUser();
  const [lang, prompt] = await Promise.all([getLang(), getPrompt((await params).id)]);
  if (!prompt || prompt.body.kind === "writing") notFound();
  const { body } = prompt;

  return (
    <div className="grid max-w-3xl grid-cols-[minmax(0,1fr)] gap-10">
      <div>
        <Link href="/speaking" className="link">
          Speaking
        </Link>
        <h1 className="mt-1 text-4xl font-bold">{pick(lang, prompt.title)}</h1>
      </div>

      {body.kind === "card" && (
        <section>
          <h2 className="mb-3 text-2xl font-bold">Part 2</h2>
          <div className="rounded-lg border-2 border-ink bg-sheet p-5" lang="en">
            <p className="font-bold">{body.task.en}</p>
            <p className="mt-3">You should say:</p>
            <ul className="mt-1 list-disc pl-8">
              {body.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            {lang !== "en" && (
              <p lang="bn" className="mt-3 text-soft">
                {body.task.bn}
              </p>
            )}
          </div>
        </section>
      )}

      <div className="flex flex-wrap gap-3">
        {body.kind === "card" ? (
          <>
            <StartWork paper="speaking" mode="test" prompts={[prompt.id]} parts={[2, 3]}>
              {pick(lang, { en: "Part 2 and Part 3, 7 to 9 minutes", bn: "Part 2 ও 3, ৭ থেকে ৯ মিনিট" })}
            </StartWork>
            <StartWork paper="speaking" mode="practice" prompts={[prompt.id]} parts={[2]} plain>
              {pick(lang, { en: "Only the two-minute talk", bn: "শুধু দুই মিনিটের কথা" })}
            </StartWork>
          </>
        ) : (
          <StartWork paper="speaking" mode="practice" prompts={[prompt.id]}>
            {pick(lang, { en: "Answer these questions", bn: "এই প্রশ্নগুলোর উত্তর দিন" })}
          </StartWork>
        )}
      </div>

      <Questions lang={lang} prompt={prompt} />

      {body.kind === "card" && body.models.length > 0 && (
        <details className="rounded-xl border border-line bg-sheet p-5">
          <summary className="link">
            {pick(lang, { en: "Model answers. Speak first.", bn: "নমুনা উত্তর। আগে নিজে বলুন।" })}
          </summary>
          <div className="mt-4">
            <ModelAnswers lang={lang} models={body.models} />
          </div>
        </details>
      )}
    </div>
  );
}

function Questions({ lang, prompt }: { lang: Lang; prompt: Prompt }) {
  if (prompt.body.kind === "writing") return null;
  return (
    <section>
      <h2 className="text-2xl font-bold">{prompt.body.kind === "card" ? "Part 3" : pick(lang, { en: "Questions", bn: "প্রশ্ন" })}</h2>
      <ul className="mt-3 divide-y divide-line border-y border-line">
        {prompt.body.questions.map((question) => (
          <li key={question.en} className="flex items-center gap-4 py-3">
            <ClipButton
              audio={prompt.audio}
              clip={question.clip ?? null}
              label={`${pick(lang, { en: "Listen", bn: "শুনুন" })}: ${question.en}`}
            />
            <p>
              <span lang="en">{question.en}</span>
              {lang !== "en" && (
                <span lang="bn" className="block text-soft">
                  {question.bn}
                </span>
              )}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
