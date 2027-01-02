import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Bi } from "@/components/bi";
import { aiReady } from "@/features/ai/routes";
import { LessonView } from "@/features/lessons/lesson-view";
import { getLesson, getLessons } from "@/features/lessons/queries";
import { examOf } from "@/features/settings/types";
import { nextPlace, type Place } from "@/features/plan/places";
import { getPlan } from "@/features/plan/queries";
import { getPrompt } from "@/features/prompts/queries";
import { getResults } from "@/features/results/queries";
import { getLessonWork } from "@/features/scoring/queries";
import { requireUser } from "@/lib/auth/session";
import { num, pick } from "@/lib/i18n";
import { getLang } from "@/lib/prefs";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: (await getLesson((await params).id))?.title.en ?? "Lesson" };
}

export default async function LessonPage({ params }: Props) {
  const user = await requireUser();
  const { id } = await params;
  const [lang, lesson, all, plan, results, { work }] = await Promise.all([
    getLang(),
    getLesson(id),
    getLessons(examOf(user.settings)),
    getPlan(user.id),
    getResults(user.id, "lesson"),
    getLessonWork(user.id, id),
  ]);
  if (!lesson) notFound();
  const exam = lesson.prompt ? await getPrompt(lesson.prompt) : null;
  const result = results.get(lesson.id);
  const day = lesson.dayNo !== null ? plan[lesson.dayNo - 1] : undefined;

  return (
    <div>
      <Link href="/lessons" className="link">
        {pick(lang, { en: "All lessons", bn: "সব lesson" })}
      </Link>
      <h1 className="mt-2 text-4xl font-bold text-balance">
        <Bi lang={lang} text={lesson.title} second="block text-2xl font-semibold text-soft" />
      </h1>
      <p className="mt-2 text-soft">
        {pick(lang, { en: `About ${lesson.minutes} minutes`, bn: `প্রায় ${num("bn", lesson.minutes)} মিনিট` })}
        {result && result.total > 0 && (
          <>
            {", "}
            {pick(lang, { en: "last time", bn: "গতবার" })} {num(lang, result.last)} / {num(lang, result.total)}
          </>
        )}
      </p>
      {lesson.why && (
        <p className="mt-4 mb-6 max-w-prose">
          <Bi lang={lang} text={lesson.why} />
        </p>
      )}
      <LessonView
        key={lesson.id}
        lang={lang}
        lesson={lesson}
        saved={lesson.task?.mode === "write" ? (work?.text ?? "") : ""}
        work={work}
        ready={aiReady()}
        exam={
          exam && {
            href: `/${exam.skill}/${exam.id}`,
            text:
              exam.skill === "writing"
                ? { en: `Now an exam task: ${exam.title.en}`, bn: `এবার পরীক্ষার task: ${exam.title.bn}` }
                : { en: `Now with the examiner: ${exam.title.en}`, bn: `এবার examiner-এর সাথে: ${exam.title.bn}` },
          }
        }
        next={next()}
      />
    </div>
  );

  function next(): Place {
    if (lesson!.kind === "intro") {
      const after = all[all.findIndex((one) => one.id === id) + 1];
      return after?.kind === "intro"
        ? {
            href: `/lessons/${after.id}`,
            text: { en: `Next: ${after.title.en}`, bn: `এরপর: ${after.title.bn}` },
          }
        : { href: "/tests", text: { en: "Now the Placement Test", bn: "এবার Placement Test" } };
    }
    if (lesson!.kind === "advanced") {
      const after = all[all.findIndex((one) => one.id === id) + 1];
      if (after?.kind === "advanced") {
        return { href: `/lessons/${after.id}`, text: { en: `Next: ${after.title.en}`, bn: `এরপর: ${after.title.bn}` } };
      }
    }
    return day && lesson!.slot
      ? nextPlace(day, lesson!.slot, all)
      : { href: "/lessons", text: { en: "All lessons", bn: "সব lesson" } };
  }
}
