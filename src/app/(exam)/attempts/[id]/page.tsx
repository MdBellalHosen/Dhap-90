import { eq } from "drizzle-orm";
import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";

import { getDb } from "@/db";
import { recordings } from "@/db/schema";
import { examinerLines } from "@/features/prompts/examiner";
import { getPrompts } from "@/features/prompts/queries";
import { stepsFor } from "@/features/prompts/steps";
import { Player } from "@/features/tests/player/player";
import { SpeakingPlayer } from "@/features/tests/player/speaking";
import { WritingPlayer } from "@/features/tests/player/writing";
import { type Attempt, getAttempt, getPaper, withoutAnswers } from "@/features/tests/queries";
import { secondsAllowed, writingSeconds } from "@/features/tests/timing";
import { requireUser } from "@/lib/auth/session";
import { type Lang, pick } from "@/lib/i18n";
import { getLang } from "@/lib/prefs";

type Props = { params: Promise<{ id: string }> };

export const metadata: Metadata = { title: "Test" };

export default async function AttemptPage({ params }: Props) {
  const user = await requireUser();
  const attempt = await getAttempt(user.id, Number((await params).id));
  if (!attempt) notFound();
  if (attempt.submittedAt) redirect(`/attempts/${attempt.id}/result`);

  const lang = await getLang();
  if (attempt.paper === "writing" || attempt.paper === "speaking") return <Work attempt={attempt} lang={lang} />;

  const sections = await getPaper(getDb(), attempt.testId, attempt.paper, attempt.parts);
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

async function Work({ attempt, lang }: { attempt: Attempt; lang: Lang }) {
  const list = await getPrompts(getDb(), attempt.prompts ?? []);
  if (list.length === 0) notFound();
  const title = pick(attempt.mode === "test" ? "en" : lang, attempt.kind === "bank" ? list.at(-1)!.title : attempt.title);

  if (attempt.paper === "writing") {
    // The model answers and the overview stay on the server.
    const tasks = list.flatMap(({ part, body }) =>
      body.kind === "writing" ? [{ part, question: body.question, figures: body.figures }] : [],
    );
    return (
      <WritingPlayer
        id={attempt.id}
        lang={lang}
        mode={attempt.mode}
        title={title}
        tasks={tasks}
        allowed={writingSeconds(attempt.mode, tasks.map((task) => task.part))}
      />
    );
  }

  const saved = await getDb().select({ no: recordings.no }).from(recordings).where(eq(recordings.attemptId, attempt.id));
  return (
    <SpeakingPlayer
      id={attempt.id}
      lang={lang}
      mode={attempt.mode}
      title={title}
      steps={stepsFor(list, attempt.parts)}
      done={saved.map((row) => row.no)}
      examiner={examinerLines()}
    />
  );
}
