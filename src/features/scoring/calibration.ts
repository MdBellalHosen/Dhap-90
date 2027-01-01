"use server";

import { and, eq, isNotNull, sql } from "drizzle-orm";
import { refresh } from "next/cache";
import { z } from "zod";

import { getDb } from "@/db";
import { calibrationEssays, users } from "@/db/schema";
import type { FormState } from "@/features/plan/actions";
import { requireUser } from "@/lib/auth/session";

import { RULES } from "./instructions";
import { calibrate } from "./rules";

const MOST = 20;

const essayInput = z.object({
  part: z.coerce.number().refine((value) => value === 1 || value === 2),
  question: z.string().trim().min(10).max(2000),
  text: z.string().trim().min(100).max(8000),
  known: z.coerce.number().min(1).max(9),
});

export async function addEssay(_previous: FormState, form: FormData): Promise<FormState> {
  const user = await requireUser();
  const input = essayInput.safeParse(Object.fromEntries(form));
  if (!input.success) {
    return {
      error: {
        en: "Fill in the question, the whole essay, and the band that an examiner gave.",
        bn: "প্রশ্ন, পুরো essay আর examiner-এর দেওয়া band লিখুন।",
      },
    };
  }
  const own = await getDb().select({ id: calibrationEssays.id }).from(calibrationEssays).where(eq(calibrationEssays.userId, user.id));
  if (own.length >= MOST) return { error: { en: `${MOST} essays are enough.`, bn: "২০টা essay-ই যথেষ্ট।" } };
  await getDb().insert(calibrationEssays).values({ ...input.data, part: input.data.part as 1 | 2, userId: user.id });
  refresh();
  return { saved: true };
}

export async function removeEssay(form: FormData): Promise<void> {
  const user = await requireUser();
  const id = z.coerce.number().int().positive().parse(form.get("id"));
  await getDb()
    .delete(calibrationEssays)
    .where(and(eq(calibrationEssays.id, id), eq(calibrationEssays.userId, user.id)));
  refresh();
}

/** From here a measurement says more than chance. */
const FEWEST = 5;

/** Uses the average difference from now on, for the model it was measured with. */
export async function applyCalibration(): Promise<void> {
  const user = await requireUser();
  const rows = await getDb()
    .select()
    .from(calibrationEssays)
    .where(and(eq(calibrationEssays.userId, user.id), eq(calibrationEssays.rules, RULES), isNotNull(calibrationEssays.given)));
  const [model, list] =
    [...Map.groupBy(rows, (row) => row.model!)].sort((a, b) => b[1].length - a[1].length)[0] ?? [];
  if (!model || !list || list.length < FEWEST) return;
  const calibration = { model, rules: RULES, ...calibrate(list.map((row) => ({ known: row.known, given: row.given! }))) };
  await getDb()
    .update(users)
    .set({ settings: sql`${users.settings} || ${JSON.stringify({ calibration })}::jsonb` })
    .where(eq(users.id, user.id));
  refresh();
}

export async function dropCalibration(): Promise<void> {
  const user = await requireUser();
  await getDb()
    .update(users)
    .set({ settings: sql`${users.settings} - 'calibration'` })
    .where(eq(users.id, user.id));
  refresh();
}
