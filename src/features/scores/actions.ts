"use server";

import { and, eq } from "drizzle-orm";
import { refresh } from "next/cache";
import { z } from "zod";

import { getDb } from "@/db";
import { bookScores } from "@/db/schema";
import type { FormState } from "@/features/plan/actions";
import { examOf } from "@/features/settings/types";
import { bandFor } from "@/features/tests/bands";
import { getBandRows } from "@/features/tests/queries";
import { requireUser } from "@/lib/auth/session";
import { appToday, isDateString } from "@/lib/dates";

const input = z
  .object({
    book: z.string().trim().min(1).max(80),
    testNo: z.coerce.number().int().min(1).max(20),
    skill: z.enum(["listening", "reading", "writing", "speaking"]),
    result: z.coerce.number().min(0).max(40),
    takenOn: z.string().refine((value) => isDateString(value) && value <= appToday()),
  })
  .refine(({ skill, result }) =>
    skill === "listening" || skill === "reading"
      ? Number.isInteger(result)
      : result >= 1 && result <= 9 && Number.isInteger(result * 2),
  );

export async function addBookScore(_previous: FormState, form: FormData): Promise<FormState> {
  const user = await requireUser();
  const parsed = input.safeParse(Object.fromEntries(form));
  if (!parsed.success) {
    return {
      error: {
        en: "Check the numbers: right answers go from 0 to 40, bands from 1 to 9 in halves, and the date cannot be in the future.",
        bn: "সংখ্যাগুলো দেখুন: ঠিক উত্তর 0 থেকে 40, band 1 থেকে 9 আধা করে, আর তারিখ ভবিষ্যতের হতে পারবে না।",
      },
    };
  }
  const { result, skill, ...rest } = parsed.data;
  const counted = skill === "listening" || skill === "reading";
  await getDb()
    .insert(bookScores)
    .values({
      ...rest,
      skill,
      userId: user.id,
      raw: counted ? result : null,
      band: counted
        ? bandFor(
            await getBandRows(),
            skill === "listening" ? "listening" : examOf(user.settings) === "general" ? "reading_general" : "reading_academic",
            result,
          )
        : result,
    });
  refresh();
  return { saved: true };
}

export async function removeBookScore(form: FormData): Promise<void> {
  const user = await requireUser();
  const id = z.coerce.number().int().positive().parse(form.get("id"));
  await getDb()
    .delete(bookScores)
    .where(and(eq(bookScores.id, id), eq(bookScores.userId, user.id)));
  refresh();
}
