"use server";

import { sql } from "drizzle-orm";
import { refresh } from "next/cache";
import { z } from "zod";

import { getDb } from "@/db";
import { mistakes, practiceResults, submissions } from "@/db/schema";
import { firstDue } from "@/features/mistakes/schedule";
import { tickTask } from "@/features/plan/tick";
import type { LogSkill } from "@/features/tests/types";
import { requireUser } from "@/lib/auth/session";
import { appToday } from "@/lib/dates";

import { markExercise } from "./marking";
import { getLesson } from "./queries";
import type { Lesson } from "./types";

const finishInput = z.object({
  id: z.string().min(1).max(40),
  answers: z.record(z.string().regex(/^\d{1,2}$/), z.string().max(300)),
  /** Typed answers that the learner calls right as well. */
  also: z.array(z.number().int()).max(50),
});

/** Keeps the result of the questions. Mistakes go to the Error Log, and the plan is ticked. */
export async function finishLesson(id: string, answers: Record<string, string>, also: number[] = []): Promise<void> {
  const user = await requireUser();
  const input = finishInput.parse({ id, answers, also });
  const lesson = await getLesson(input.id);
  if (!lesson || lesson.exercises.length === 0) return;

  const today = appToday();
  const marked = lesson.exercises.map((exercise) => {
    const value = input.answers[exercise.no] ?? "";
    const mark = markExercise(exercise, value);
    const right = exercise.kind !== "choose" && value !== "" && input.also.includes(exercise.no);
    return { exercise, value, ...(right ? { correct: true, reason: null } : mark) };
  });
  const wrong = marked.filter((mark) => !mark.correct && mark.reason !== "blank");

  await getDb().transaction(async (tx) => {
    await tx.insert(practiceResults).values({
      userId: user.id,
      kind: "lesson",
      key: lesson.id,
      score: marked.filter((mark) => mark.correct).length,
      total: marked.length,
      doneOn: today,
    });
    // Questions about the exam itself need no second look later.
    if (wrong.length > 0 && lesson.kind !== "intro") {
      const dueOn = firstDue(today);
      await tx
        .insert(mistakes)
        .values(
          wrong.map((mark) => ({
            userId: user.id,
            exerciseKey: `${lesson.id}/${mark.exercise.no}`,
            skill: logSkill(lesson),
            lastValue: mark.value,
            reason: mark.reason,
            dueOn,
          })),
        )
        .onConflictDoUpdate({
          target: [mistakes.userId, mistakes.exerciseKey],
          set: {
            lastValue: sql`excluded.last_value`,
            reason: sql`excluded.reason`,
            step: 0,
            dueOn,
            timesWrong: sql`${mistakes.timesWrong} + 1`,
            fixedAt: null,
          },
        });
    }
    // With a task still to do, the lesson is not finished yet.
    if (lesson.dayNo !== null && lesson.slot && !lesson.task) {
      await tickTask(tx, user.id, lesson.dayNo, lesson.slot, true);
    }
  });
  refresh();
}

/** Writing and speaking lessons ask about sentences, so their mistakes are grammar too. */
function logSkill(lesson: Lesson): LogSkill {
  if (lesson.exercises.some((exercise) => exercise.say)) return "listening";
  return lesson.passage ? "reading" : "grammar";
}

const taskInput = z.object({ id: z.string().min(1).max(40), text: z.string().trim().max(10_000) });

export async function saveText(id: string, text: string): Promise<void> {
  const user = await requireUser();
  const input = taskInput.parse({ id, text });
  const lesson = await getLesson(input.id);
  if (lesson?.task?.mode !== "write" || !input.text) return;
  const wordCount = input.text.split(/\s+/).length;
  await getDb()
    .insert(submissions)
    .values({ userId: user.id, lessonId: lesson.id, text: input.text, wordCount })
    .onConflictDoUpdate({
      target: [submissions.userId, submissions.lessonId],
      set: { text: input.text, wordCount, updatedAt: new Date() },
    });
}

/** The writing or speaking at the end of a lesson is done. */
export async function finishTask(id: string): Promise<void> {
  const user = await requireUser();
  const lesson = await getLesson(z.string().min(1).max(40).parse(id));
  if (!lesson?.task) return;
  await getDb().transaction(async (tx) => {
    if (lesson.exercises.length === 0) {
      await tx
        .insert(practiceResults)
        .values({ userId: user.id, kind: "lesson", key: lesson.id, score: 0, total: 0, doneOn: appToday() });
    }
    if (lesson.dayNo !== null && lesson.slot) await tickTask(tx, user.id, lesson.dayNo, lesson.slot, true);
  });
  refresh();
}
