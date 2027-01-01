import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { getPrompt } from "@/features/prompts/queries";
import { bandRange, scoreBand } from "@/features/scoring/feedback-view";
import { compareTexts } from "@/features/scoring/marks";
import { getEssay, type Work } from "@/features/scoring/queries";
import { EssayFeedback } from "@/features/scoring/work-result";
import { requireUser } from "@/lib/auth/session";
import { type Lang, num, pick } from "@/lib/i18n";
import { getLang } from "@/lib/prefs";

type Props = { params: Promise<{ id: string }> };

export const metadata: Metadata = { title: "Essay" };

/** Rewrite Studio: one essay, its versions, and what changed between them. */
export default async function EssayPage({ params }: Props) {
  const user = await requireUser();
  const found = await getEssay(user.id, Number((await params).id));
  if (!found) notFound();
  const { essay, versions } = found;
  const [lang, prompt] = await Promise.all([getLang(), getPrompt(found.promptId)]);
  const at = versions.indexOf(essay);
  const before = versions[at - 1];

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-10">
      <div className="max-w-3xl">
        <Link href="/writing" className="link">
          {pick(lang, { en: "Writing", bn: "Writing" })}
        </Link>
        <h1 className="mt-1 text-4xl font-bold">{pick(lang, prompt!.title)}</h1>
        <p className="text-soft">
          {pick(lang, {
            en: `Task ${prompt!.part}, version ${at + 1}, ${essay.wordCount} words`,
            bn: `Task ${num("bn", prompt!.part)}, version ${num("bn", at + 1)}, ${num("bn", essay.wordCount)} শব্দ`,
          })}
        </p>
        {versions.length > 1 && <Versions lang={lang} versions={versions} current={essay.id} />}
      </div>

      <section>
        <h2 className="sr-only">{pick(lang, { en: "Feedback", bn: "Feedback" })}</h2>
        <EssayFeedback lang={lang} work={essay} part={prompt!.part} />
      </section>

      <div className="flex flex-wrap gap-3">
        <Link href={`/essays/${essay.id}/rewrite`} className="button button-main">
          {pick(lang, { en: "Write it again, better", bn: "আবার লিখুন, আরও ভালো করে" })}
        </Link>
        <Link href={`/writing/${prompt!.id}`} className="button button-plain">
          {pick(lang, { en: "See the question and model answers", bn: "প্রশ্ন ও নমুনা উত্তর দেখুন" })}
        </Link>
      </div>

      {before && <Comparison lang={lang} before={before} after={essay} no={at + 1} />}
    </div>
  );
}

function Versions({ lang, versions, current }: { lang: Lang; versions: Work[]; current: number }) {
  return (
    <ol className="mt-4 flex flex-wrap gap-2">
      {versions.map((one, i) => {
        const band = one.score && scoreBand(one.score);
        return (
          <li key={one.id}>
            <Link
              href={`/essays/${one.id}`}
              aria-current={one.id === current ? "page" : undefined}
              className="button button-plain aria-[current=page]:border-petrol aria-[current=page]:bg-petrol-wash"
            >
              {pick(lang, { en: `Version ${i + 1}`, bn: `Version ${num("bn", i + 1)}` })}
              <span className="font-normal">
                {band ? bandRange(lang, band) : pick(lang, { en: "no score", bn: "score নেই" })}
              </span>
            </Link>
          </li>
        );
      })}
    </ol>
  );
}

/** Two versions beside each other: what went on the left, what is new on the right. */
function Comparison({ lang, before, after, no }: { lang: Lang; before: Work; after: Work; no: number }) {
  const pieces = compareTexts(before.text, after.text);
  return (
    <section>
      <h2 className="text-2xl font-bold">
        {pick(lang, { en: "What you changed", bn: "যা বদলেছেন" })}
      </h2>
      <div className="mt-4 grid gap-x-10 gap-y-8 lg:grid-cols-2">
        {(
          [
            ["gone", before, no - 1],
            ["new", after, no],
          ] as const
        ).map(([kind, work, number]) => (
          <div key={kind}>
            <h3 className="mb-2 font-bold">
              {pick(lang, { en: `Version ${number}`, bn: `Version ${num("bn", number)}` })}
              <span className="font-normal text-soft">
                {pick(lang, { en: `, ${work.wordCount} words`, bn: `, ${num("bn", work.wordCount)} শব্দ` })}
              </span>
            </h3>
            <p lang="en" className="reading max-w-prose whitespace-pre-wrap">
              {pieces
                .filter((piece) => piece.kind === "same" || piece.kind === kind)
                .map((piece, i) =>
                  piece.kind === "same" ? (
                    piece.text
                  ) : kind === "gone" ? (
                    <del key={i} className="text-brick decoration-1">
                      {piece.text}
                    </del>
                  ) : (
                    <ins key={i} className="bg-petrol-wash font-semibold no-underline">
                      {piece.text}
                    </ins>
                  ),
                )}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
