"use server";

import { refresh } from "next/cache";
import { z } from "zod";

import { getDb } from "@/db";
import { practiceResults } from "@/db/schema";
import { requireUser } from "@/lib/auth/session";
import { appToday } from "@/lib/dates";

const resultInput = z
  .object({
    kind: z.enum([
      "dictation",
      "numbers",
      "speed",
      "collocations",
      "slips",
      "paraphrase",
      "bangla",
      "sounds",
      "shadowing",
      "chart",
      "tone",
      "typing",
      "challenge",
    ]),
    key: z.string().min(1).max(40),
    score: z.number().int().min(0).max(500),
    total: z.number().int().min(1).max(500),
    speed: z.number().int().min(1).max(5000).nullable().default(null),
  })
  .refine((result) => result.score <= result.total);

export async function saveResult(result: z.input<typeof resultInput>): Promise<void> {
  const user = await requireUser();
  await getDb()
    .insert(practiceResults)
    .values({ ...resultInput.parse(result), userId: user.id, doneOn: appToday() });
  refresh();
}
