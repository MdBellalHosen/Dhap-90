import "server-only";

import { desc, eq } from "drizzle-orm";
import { cache } from "react";

import { getDb } from "@/db";
import { bookScores } from "@/db/schema";
import { getFinished } from "@/features/tests/queries";
import type { ExamSkill } from "@/features/tests/types";
import { type DateString, todayIn } from "@/lib/dates";

export type Score = {
  key: string;
  skill: ExamSkill;
  raw: number | null;
  band: number | null;
  date: DateString;
  /** A test in the app, or one from the learner's own book. */
  from: { kind: "app"; attempt: number; title: { en: string; bn: string } } | { kind: "book"; name: string };
};

export const getBookScores = cache(async (userId: number) =>
  getDb()
    .select()
    .from(bookScores)
    .where(eq(bookScores.userId, userId))
    .orderBy(desc(bookScores.takenOn), desc(bookScores.id)),
);

/** Whole papers under exam conditions, in the app and from books, newest first. */
export const getScores = cache(async (userId: number): Promise<Score[]> => {
  const [finished, books] = await Promise.all([getFinished(userId), getBookScores(userId)]);
  const zone = process.env.APP_TIMEZONE?.trim() || "Asia/Dhaka";

  const app = finished.flatMap((attempt): Score[] =>
    attempt.mode === "test" &&
    (((attempt.paper === "listening" || attempt.paper === "reading") && attempt.max === 40) ||
      // Writing and Speaking have a band only when the whole paper was scored.
      ((attempt.paper === "writing" || attempt.paper === "speaking") && attempt.band !== null))
      ? [
          {
            key: `app-${attempt.id}`,
            skill: attempt.paper,
            raw: attempt.raw,
            band: attempt.band,
            date: todayIn(zone, attempt.submittedAt),
            from: { kind: "app", attempt: attempt.id, title: attempt.title },
          },
        ]
      : [],
  );
  const own = books.map(
    (row): Score => ({
      key: `book-${row.id}`,
      skill: row.skill,
      raw: row.raw,
      band: row.band,
      date: row.takenOn,
      from: { kind: "book", name: `${row.book}, Test ${row.testNo}` },
    }),
  );
  return [...app, ...own].sort((a, b) => b.date.localeCompare(a.date));
});

export function latestBand(scores: Score[], skill: ExamSkill): number | null {
  return scores.find((score) => score.skill === skill && score.band !== null)?.band ?? null;
}
