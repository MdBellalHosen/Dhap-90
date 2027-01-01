import { and, notInArray, sql } from "drizzle-orm";

import { PROMPTS } from "../content/prompts/index";
import type { Db } from "../src/db/connect";
import { prompts, tests } from "../src/db/schema";
import type { Lesson } from "../src/features/lessons/types";
import { checkPrompt } from "../src/features/prompts/check";
import { clipsOf } from "./recordings";

type Tx = Parameters<Parameters<Db["transaction"]>[0]>[0];

export function promptRows() {
  const errors = PROMPTS.flatMap(checkPrompt).filter((problem) => problem.level === "error");
  if (errors.length > 0) throw new Error(`The prompts have ${errors.length} errors. Run npm run content:check to see them.`);
  return PROMPTS.map(({ title, body, audio, ...prompt }, position) => {
    const clips = audio && body.kind !== "writing" ? clipsOf(audio, body.questions.length) : [];
    return {
      ...prompt,
      position,
      titleEn: title.en,
      titleBn: title.bn,
      audio,
      body:
        body.kind === "writing"
          ? body
          : { ...body, questions: body.questions.map((question, i) => ({ ...question, clip: clips[i]! })) },
    };
  });
}

/** Adds or updates Writing and Speaking tasks. What the learner wrote is never touched. */
export async function seedPrompts(tx: Tx): Promise<string> {
  const rows = promptRows();
  await tx
    .insert(prompts)
    .values(rows)
    .onConflictDoUpdate({
      target: prompts.id,
      set: {
        position: sql`excluded.position`,
        form: sql`excluded.form`,
        topic: sql`excluded.topic`,
        titleEn: sql`excluded.title_en`,
        titleBn: sql`excluded.title_bn`,
        body: sql`excluded.body`,
        audio: sql`excluded.audio`,
      },
    });
  // A task that left content/ stays while something was written for it.
  await tx.delete(prompts).where(
    and(
      notInArray(prompts.id, rows.map((row) => row.id)),
      sql`not exists (select 1 from submissions where submissions.prompt_id = ${prompts.id})`,
      sql`not exists (select 1 from attempts where ${prompts.id} = any(attempts.prompts))`,
    ),
  );
  // Single tasks are sittings too, and every sitting belongs to a test.
  await tx
    .insert(tests)
    .values({ id: "bank", kind: "bank", position: 999, titleEn: "Single tasks", titleBn: "আলাদা task" })
    .onConflictDoNothing();
  return `${rows.length} writing and speaking tasks`;
}

type Uses = { id: string; writing?: string[]; speaking?: string[]; general?: { writing?: string[] } };

/** A Task 2 may be the same in both versions of one test. */
const tasksOf = (test: Uses, skill: "writing" | "speaking") => [
  ...new Set([...(test[skill] ?? []), ...(skill === "writing" ? (test.general?.writing ?? []) : [])]),
];

/** Tests may only name tasks that exist, and no task belongs to two tests. */
export function checkTestPrompts(list: Uses[]): string[] {
  const known = new Map(PROMPTS.map((prompt) => [prompt.id, prompt]));
  const seen = new Map<string, string>();
  const problems: string[] = [];
  for (const test of list) {
    for (const skill of ["writing", "speaking"] as const) {
      for (const id of tasksOf(test, skill)) {
        if (known.get(id)?.skill !== skill) problems.push(`${test.id}: there is no ${skill} task "${id}"`);
        if (seen.has(id)) problems.push(`${id} is in ${seen.get(id)} and in ${test.id}`);
        seen.set(id, test.id);
      }
    }
  }
  return problems;
}
/** The exam task at the end of a lesson has to exist, and it must not give away a test. */
export function checkLessonPrompts(
  lessons: Pick<Lesson, "id" | "prompt" | "task">[],
  list: Uses[],
): string[] {
  const known = new Map(PROMPTS.map((prompt) => [prompt.id, prompt]));
  const taken = new Map(list.flatMap((test) => [...tasksOf(test, "writing"), ...tasksOf(test, "speaking")].map((id) => [id, test.id])));
  const seen = new Map<string, string>();
  return lessons.flatMap(({ id, prompt, task }) => {
    if (!prompt) return [];
    const problems: string[] = [];
    const skill = task?.mode === "speak" ? "speaking" : "writing";
    if (known.get(prompt)?.skill !== skill) problems.push(`${id}: there is no ${skill} task "${prompt}"`);
    if (taken.has(prompt)) problems.push(`${id}: ${prompt} belongs to ${taken.get(prompt)}`);
    if (seen.has(prompt)) problems.push(`${id}: ${prompt} is already in ${seen.get(prompt)}`);
    seen.set(prompt, id);
    return problems;
  });
}
