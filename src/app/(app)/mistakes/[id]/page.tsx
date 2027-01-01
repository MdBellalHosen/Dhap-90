import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { SubmitButton } from "@/components/submit-button";
import { judgeMistake } from "@/features/mistakes/actions";
import { getMistake, type MistakeSource } from "@/features/mistakes/queries";
import { Redo, type RedoQuestion } from "@/features/mistakes/redo";
import { RedoExercise } from "@/features/mistakes/redo-exercise";
import { questionText } from "@/features/tests/gaps";
import { LOG_NAMES } from "@/features/tests/labels";
import { isWritten } from "@/features/tests/marking";
import type { Option } from "@/features/tests/types";
import { requireUser } from "@/lib/auth/session";
import { pick } from "@/lib/i18n";
import { getLang } from "@/lib/prefs";

type Props = { params: Promise<{ id: string }> };

export const metadata: Metadata = { title: "Redo a mistake" };

export default async function MistakePage({ params }: Props) {
  const user = await requireUser();
  const [lang, found] = await Promise.all([getLang(), getMistake(user.id, Number((await params).id))]);
  if (!found) notFound();
  const { mistake, source, lesson } = found;

  return (
    <div>
      <Link href="/mistakes" className="link">
        {pick(lang, { en: "All mistakes", bn: "সব ভুল" })}
      </Link>
      <h1 className="mt-2 mb-4 text-3xl font-bold">
        {lesson ? pick(lang, lesson.title) : source ? `${pick(lang, source.test)}, ${LOG_NAMES[mistake.skill]}` : LOG_NAMES[mistake.skill]}
      </h1>
      {lesson ? (
        <RedoExercise
          key={mistake.id}
          lang={lang}
          id={mistake.id}
          step={mistake.step}
          exercise={lesson.exercise}
          audio={lesson.audio}
          lessonId={lesson.lessonId}
        />
      ) : source ? (
        <Redo key={mistake.id} lang={lang} question={toQuestion(mistake.id, source)} />
      ) : (
        <div className="grid max-w-2xl gap-5">
          <div>
            <h2 className="text-soft">{pick(lang, { en: "What you wrote or said", bn: "আপনি যা লিখেছিলেন বা বলেছিলেন" })}</h2>
            <p className="text-xl font-semibold whitespace-pre-wrap">{mistake.note}</p>
          </div>
          <p>
            {pick(lang, {
              en: "Say or write the right version first. Then open it and compare.",
              bn: "আগে ঠিক রূপটা নিজে বলুন বা লিখুন। তারপর খুলে মেলান।",
            })}
          </p>
          <details className="rounded-xl border border-line bg-sheet p-5">
            <summary className="link">{pick(lang, { en: "Show the right version", bn: "ঠিক রূপ দেখান" })}</summary>
            <p className="mt-3 text-xl whitespace-pre-wrap">{mistake.rightAnswer}</p>
            <form action={judgeMistake} className="mt-5 flex flex-wrap gap-3">
              <input type="hidden" name="id" value={mistake.id} />
              <SubmitButton name="right" value="yes">
                {pick(lang, { en: "I got it right", bn: "ঠিক পেরেছি" })}
              </SubmitButton>
              <SubmitButton name="right" value="no" className="button button-plain">
                {pick(lang, { en: "Wrong again", bn: "আবার ভুল" })}
              </SubmitButton>
            </form>
          </details>
        </div>
      )}
    </div>
  );
}

const TRUTH: Partial<Record<MistakeSource["group"]["type"], string[]>> = {
  tfng: ["TRUE", "FALSE", "NOT GIVEN"],
  ynng: ["YES", "NO", "NOT GIVEN"],
};

/** Only what the learner may see before answering. */
function toQuestion(id: number, { question, group, section }: MistakeSource): RedoQuestion {
  const others = group.type === "mcq_multi" ? group.questions.filter((one) => one.id !== question.id) : [];
  const known = others.flatMap((one) => one.accepted);
  const choices: Option[] | null = isWritten(group.type)
    ? null
    : (TRUTH[group.type]?.map((key) => ({ key, text: "" })) ?? question.options ?? group.options ?? []).filter(
        (option) => !known.includes(option.key),
      );

  return {
    id,
    text: questionText(group, question.number),
    instruction: group.instruction,
    figure: group.layout.kind === "list" ? (group.layout.figure ?? null) : null,
    choices,
    known: known[0] ?? null,
    passage: section.passage?.map(({ label, en }) => ({ label, en })) ?? null,
    clip: clipFor(section, question.evidence),
  };
}

/** From the line before the answer to the end of the line with the answer. */
function clipFor(section: MistakeSource["section"], evidence: string): RedoQuestion["clip"] {
  const { audio, script, starts, audioSeconds } = section;
  if (!audio || !script || !starts) return null;
  const line = script.findIndex((item) => item.kind === "line" && item.en.includes(evidence));
  const spoken = script[line];
  if (spoken?.kind !== "line") return null;
  const at = starts[line] ?? 0;
  const before = script[line - 1]?.kind === "line" ? (starts[line - 1] ?? at) : at;
  const after = starts.slice(line + 1).find((start) => start !== null);
  // The next item can follow a long silence, so the length of the line sets a limit too.
  const longest = at + spoken.en.split(" ").length / 1.8 + 2;
  return { audio, from: before, to: Math.min(after ?? audioSeconds ?? longest, longest) };
}
