"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { markExercise } from "@/features/lessons/marking";
import { type Answered, Question } from "@/features/lessons/practice";
import type { Exercise } from "@/features/lessons/types";
import { formatDate } from "@/lib/dates";
import { type Lang, pick } from "@/lib/i18n";

import { checkExercise } from "./actions";

/** An old mistake from a lesson. */
export function RedoExercise({
  lang,
  id,
  step: now,
  exercise,
  audio,
  lessonId,
}: {
  lang: Lang;
  id: number;
  step: number;
  exercise: Exercise;
  audio: string | null;
  lessonId: string;
}) {
  const router = useRouter();
  // The step before this answer. It changes on the server as soon as the answer is sent.
  const [step] = useState(now);
  const [answered, setAnswered] = useState<Answered | null>(null);
  const [after, setAfter] = useState<{ dueOn: string | null; next: number | null } | "failed" | null>(null);

  async function send(value: string, also = false) {
    setAfter(null);
    try {
      setAfter((await checkExercise(id, value, also ? { step } : null)) ?? "failed");
    } catch {
      setAfter("failed");
    }
  }

  const next = after !== null && after !== "failed" ? after.next : null;
  return (
    <div className="max-w-2xl">
      <Question
        lang={lang}
        exercise={exercise}
        audio={audio}
        answered={answered}
        onAnswer={(value) => {
          setAnswered({ exercise, value, mark: markExercise(exercise, value) });
          void send(value);
        }}
        onAlso={(also) => {
          const { value } = answered!;
          setAnswered({
            exercise,
            value,
            also,
            mark: also ? { correct: true, reason: null } : markExercise(exercise, value),
          });
          void send(value, also);
        }}
        next={next !== null ? pick(lang, { en: "Next mistake", bn: "পরের ভুল" }) : pick(lang, { en: "All mistakes", bn: "সব ভুল" })}
        onNext={() => router.push(next !== null ? `/mistakes/${next}` : "/mistakes")}
      />
      {after === "failed" && (
        <div role="alert" className="mt-4">
          <p className="font-semibold text-wrong">
            {pick(lang, { en: "The result was not saved.", bn: "ফল save হয়নি।" })}
          </p>
          <button type="button" className="button button-plain mt-2" onClick={() => void send(answered!.value, answered!.also)}>
            {pick(lang, { en: "Save it again", bn: "আবার save করুন" })}
          </button>
        </div>
      )}
      {after !== null && after !== "failed" && (
        <p role="status" className="mt-4">
          {after.dueOn
            ? pick(lang, {
                en: `It comes back on ${formatDate(after.dueOn, "en")}.`,
                bn: `${formatDate(after.dueOn, "bn")} আবার আসবে।`,
              })
            : pick(lang, { en: "Right three times in a row: this mistake is fixed.", bn: "পরপর তিনবার ঠিক: এই ভুলটা শেষ।" })}{" "}
          <Link href={`/lessons/${lessonId}`} className="link">
            {pick(lang, { en: "Read the lesson again", bn: "Lesson-টা আবার পড়ুন" })}
          </Link>
        </p>
      )}
    </div>
  );
}
