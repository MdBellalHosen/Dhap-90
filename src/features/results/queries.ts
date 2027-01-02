import "server-only";

import { and, desc, eq } from "drizzle-orm";
import { cache } from "react";

import { getDb } from "@/db";
import { type PracticeKind, practiceResults } from "@/db/schema";

export type PracticeSummary = {
  last: number;
  best: number;
  total: number;
  times: number;
  doneOn: string;
  speed: number | null;
};

/** For each key the latest result, the best one and how often it was done. */
export const getResults = cache(async (userId: number, kind: PracticeKind): Promise<Map<string, PracticeSummary>> => {
  const rows = await getDb()
    .select()
    .from(practiceResults)
    .where(and(eq(practiceResults.userId, userId), eq(practiceResults.kind, kind)))
    .orderBy(desc(practiceResults.id));
  const found = new Map<string, PracticeSummary>();
  for (const row of rows) {
    const known = found.get(row.key);
    if (known) {
      known.best = Math.max(known.best, row.score);
      known.times += 1;
    } else {
      found.set(row.key, {
        last: row.score,
        best: row.score,
        total: row.total,
        times: 1,
        doneOn: row.doneOn,
        speed: row.speed,
      });
    }
  }
  return found;
});

/** The kinds of practice that were done at least once. */
export async function getPractised(userId: number): Promise<Set<PracticeKind>> {
  const rows = await getDb().selectDistinct({ kind: practiceResults.kind }).from(practiceResults).where(eq(practiceResults.userId, userId));
  return new Set(rows.map((row) => row.kind));
}
