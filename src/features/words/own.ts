import "server-only";

import { randomUUID } from "node:crypto";

import { and, eq, inArray, isNull, sql } from "drizzle-orm";
import { z } from "zod";

import type { Db } from "@/db/connect";
import { wordReviews, words } from "@/db/schema";
import { appToday } from "@/lib/dates";

import { firstReview } from "./schedule";
import { PARTS_OF_SPEECH } from "./types";

type Tx = Parameters<Parameters<Db["transaction"]>[0]>[0];

export const ownInput = z.object({
  en: z.string().trim().min(1).max(60).regex(/[a-z]/i),
  bn: z.string().trim().min(1).max(120),
  pos: z.enum(PARTS_OF_SPEECH).catch("phr"),
  meaning: z.string().trim().max(200).catch(""),
  example: z.string().trim().max(300).catch(""),
  exampleBn: z.string().trim().max(300).catch(""),
  source: z.string().trim().max(100).catch(""),
});

export type OwnWord = z.infer<typeof ownInput>;

/** Adds the words that are new, and puts them into the review. Returns them with their ids. */
export async function insertOwn(tx: Tx, userId: number, list: OwnWord[]): Promise<(OwnWord & { id: string })[]> {
  const today = appToday();
  const there = await tx
    .select({ en: words.en })
    .from(words)
    .where(
      and(
        eq(words.userId, userId),
        isNull(words.archivedAt),
        inArray(sql`lower(${words.en})`, list.map((one) => one.en.toLowerCase())),
      ),
    );
  const known = new Set(there.map((one) => one.en.toLowerCase()));
  const rows = list.filter((one) => {
    const key = one.en.toLowerCase();
    if (known.has(key)) return false;
    known.add(key);
    return true;
  });
  if (rows.length === 0) return [];
  const values = rows.map((one) => ({ ...one, id: `own-${randomUUID()}`, userId }));
  await tx.insert(words).values(values);
  await tx.insert(wordReviews).values(values.map((one) => ({ userId, wordId: one.id, ...firstReview(today) })));
  return values;
}
