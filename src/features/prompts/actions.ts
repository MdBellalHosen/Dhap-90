"use server";

import { and, desc, eq } from "drizzle-orm";
import { redirect } from "next/navigation";
import { z } from "zod";

import { getDb } from "@/db";
import { attempts, tests } from "@/db/schema";
import { examOf } from "@/features/settings/types";
import type { Exam } from "@/features/tests/types";
import { requireUser } from "@/lib/auth/session";

import { getBank, getPrompts } from "./queries";

/** The test that single tasks belong to. */
const BANK = "bank";

const startInput = z.object({
  paper: z.enum(["writing", "speaking"]),
  mode: z.enum(["test", "practice"]),
  testId: z.string().min(1).max(60).optional(),
  prompt: z.array(z.string().min(1).max(60)).max(6),
  /** Speaking: only some parts of it. */
  part: z.array(z.coerce.number().int().min(1).max(3)).max(3),
});

/** Opens a sitting for Writing or Speaking: the paper of a test, or tasks from the bank. */
export async function startWork(form: FormData): Promise<void> {
  const user = await requireUser();
  const input = startInput.parse({
    paper: form.get("paper"),
    mode: form.get("mode"),
    testId: form.get("testId") ?? undefined,
    prompt: form.getAll("prompt"),
    part: form.getAll("part"),
  });
  const db = getDb();
  let ids = input.prompt;
  let exam: Exam = "academic";
  if (input.testId) {
    const [test] = await db.select().from(tests).where(eq(tests.id, input.testId));
    ids = test?.[input.paper] ?? [];
    if (test && input.paper === "writing" && test.writingGeneral.length > 0 && examOf(user.settings) === "general") {
      ids = test.writingGeneral;
      exam = "general";
    }
  }
  const list = (await getPrompts(db, ids)).filter((prompt) => prompt.skill === input.paper);
  if (list.length === 0) redirect(input.testId ? "/tests" : `/${input.paper}`);

  const [row] = await db
    .insert(attempts)
    .values({
      userId: user.id,
      testId: input.testId ?? BANK,
      paper: input.paper,
      exam,
      mode: input.mode,
      parts: input.part.length > 0 ? [...new Set(input.part)].sort() : null,
      prompts: list.map((prompt) => prompt.id),
    })
    .returning({ id: attempts.id });
  redirect(`/attempts/${row!.id}`);
}

/** A whole interview with questions that have been used the least. */
export async function startInterview(): Promise<void> {
  const user = await requireUser();
  const [bank, used] = await Promise.all([
    getBank("speaking"),
    getDb()
      .select({ prompts: attempts.prompts })
      .from(attempts)
      .where(and(eq(attempts.userId, user.id), eq(attempts.paper, "speaking")))
      .orderBy(desc(attempts.id))
      .limit(200),
  ]);
  const times = new Map<string, number>();
  for (const id of used.flatMap((one) => one.prompts ?? [])) times.set(id, (times.get(id) ?? 0) + 1);
  const pick = (part: 1 | 2, count: number) =>
    bank
      .filter((prompt) => prompt.part === part)
      .map((prompt) => ({ id: prompt.id, rank: (times.get(prompt.id) ?? 0) + Math.random() }))
      .sort((a, b) => a.rank - b.rank)
      .slice(0, count)
      .map((one) => one.id);
  const ids = [...pick(1, 3), ...pick(2, 1)];
  if (ids.length < 4) redirect("/speaking");
  const [row] = await getDb()
    .insert(attempts)
    .values({ userId: user.id, testId: BANK, paper: "speaking", mode: "test", prompts: ids })
    .returning({ id: attempts.id });
  redirect(`/attempts/${row!.id}`);
}
