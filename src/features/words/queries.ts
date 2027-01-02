import "server-only";

import { and, asc, count, desc, eq, ilike, inArray, isNotNull, isNull, lte, ne, not, or, type SQL, sql } from "drizzle-orm";
import { cache } from "react";

import { getDb } from "@/db";
import { wordReviews, words } from "@/db/schema";
import { appToday } from "@/lib/dates";

import { FIRM_STEP } from "./schedule";

const columns = {
  id: words.id,
  en: words.en,
  pos: words.pos,
  bn: words.bn,
  meaning: words.meaning,
  example: words.example,
  exampleBn: words.exampleBn,
  goesWith: words.goesWith,
  ipa: words.ipa,
  audio: words.audio,
  clip: words.clip,
  source: words.source,
};

/** The words of the app and the learner's own, without what was put away. */
const mine = (userId: number) =>
  and(or(isNull(words.userId), eq(words.userId, userId)), isNull(words.archivedAt));
/** Still there after a month, or put away as known. */
const firm = sql`${wordReviews.id} is not null and (${wordReviews.dueOn} is null or ${wordReviews.step} >= ${FIRM_STEP})`;
const reviewOf = (userId: number) => and(eq(wordReviews.wordId, words.id), eq(wordReviews.userId, userId));

/** The words of one plan day, and which of them were learnt already. */
export async function getDayWords(userId: number, dayNo: number) {
  return getDb()
    .select({ ...columns, step: wordReviews.step })
    .from(words)
    .leftJoin(wordReviews, reviewOf(userId))
    .where(and(eq(words.dayNo, dayNo), isNull(words.userId)))
    .orderBy(asc(words.position));
}

/** The words of one set of a deck, and which of them were learnt already. */
export async function getSetWords(userId: number, setId: string) {
  return getDb()
    .select({ ...columns, step: wordReviews.step })
    .from(words)
    .leftJoin(wordReviews, reviewOf(userId))
    .where(and(eq(words.setId, setId), isNull(words.userId)))
    .orderBy(asc(words.position));
}

/** For each set: how many words, how many started, and how many sit firmly. */
export const getWordSets = cache(async (userId: number) =>
  getDb()
    .select({
      setId: sql<string>`${words.setId}`,
      total: count(words.id),
      learnt: count(wordReviews.id),
      firm: sql<number>`count(*) filter (where ${firm})`.mapWith(Number),
    })
    .from(words)
    .leftJoin(wordReviews, reviewOf(userId))
    .where(isNotNull(words.setId))
    .groupBy(words.setId),
);

/** How many words each day has, and how many of them were learnt. */
export const getWordDays = cache(async (userId: number) =>
  getDb()
    .select({ dayNo: sql<number>`${words.dayNo}`, total: count(words.id), learnt: count(wordReviews.id) })
    .from(words)
    .leftJoin(wordReviews, reviewOf(userId))
    .where(isNotNull(words.dayNo))
    .groupBy(words.dayNo)
    .orderBy(asc(words.dayNo)),
);

export const countWordsDue = cache(async (userId: number): Promise<number> => {
  const [row] = await getDb()
    .select({ due: count() })
    .from(wordReviews)
    .where(and(eq(wordReviews.userId, userId), lte(wordReviews.dueOn, appToday())));
  return row?.due ?? 0;
});

/** One sitting of review: the oldest first. */
export const REVIEW_SIZE = 30;

export async function getDueWords(userId: number) {
  return getDb()
    .select({ ...columns, step: wordReviews.step })
    .from(wordReviews)
    .innerJoin(words, eq(words.id, wordReviews.wordId))
    .where(and(eq(wordReviews.userId, userId), lte(wordReviews.dueOn, appToday())))
    .orderBy(asc(wordReviews.dueOn), asc(wordReviews.id))
    .limit(REVIEW_SIZE);
}

/** Bangla meanings to choose from, next to the right one. */
export async function getOtherMeanings(without: string[]) {
  return getDb()
    .select(columns)
    .from(words)
    .where(and(isNull(words.userId), without.length > 0 ? sql`${words.id} <> all(${sql.param(without)})` : undefined))
    .orderBy(sql`random()`)
    .limit(60);
}

export const getWordCounts = cache(async (userId: number) => {
  const [row] = await getDb()
    .select({
      started: count(),
      known: sql<number>`count(*) filter (where ${firm})`.mapWith(Number),
    })
    .from(wordReviews)
    .where(eq(wordReviews.userId, userId));
  const [own] = await getDb().select({ total: count() }).from(words).where(and(eq(words.userId, userId), isNull(words.archivedAt)));
  const [app] = await getDb().select({ total: count() }).from(words).where(and(isNull(words.userId), isNull(words.archivedAt)));
  const known = row?.known ?? 0;
  return { learning: (row?.started ?? 0) - known, known, own: own?.total ?? 0, all: (app?.total ?? 0) + (own?.total ?? 0) };
});

export const SHOWS = ["all", "learning", "known", "new", "hard", "own", "tests"] as const;
export type Show = (typeof SHOWS)[number];
export const PAGE_SIZE = 40;

export async function findWords(userId: number, search: string, show: Show, page: number) {
  const like = `%${search.replace(/[\\%_]/g, "\\$&")}%`;
  const filters: Record<Show, SQL | undefined> = {
    all: undefined,
    learning: and(isNotNull(wordReviews.id), not(firm)),
    known: firm,
    new: isNull(wordReviews.id),
    hard: sql`${wordReviews.wrong} >= 2`,
    own: eq(words.userId, userId),
    tests: and(eq(words.userId, userId), ne(words.source, "")),
  };
  const where = and(mine(userId), filters[show], search ? or(ilike(words.en, like), ilike(words.bn, like)) : undefined);
  const rows = await getDb()
    .select({
      ...columns,
      own: sql<boolean>`${words.userId} is not null`,
      dayNo: words.dayNo,
      setId: words.setId,
      reviewId: wordReviews.id,
      dueOn: wordReviews.dueOn,
      wrong: wordReviews.wrong,
      sentence: wordReviews.sentence,
    })
    .from(words)
    .leftJoin(wordReviews, reviewOf(userId))
    .where(where)
    // A search for "work" shows "work" before "homework".
    .orderBy(
      ...(search ? [desc(sql`lower(${words.en}) = lower(${search})`), desc(sql`lower(${words.en}) like lower(${search}) || '%'`)] : []),
      desc(sql`${words.userId} is not null`),
      // The newest of the own words first.
      desc(sql`case when ${words.userId} is not null then ${words.createdAt} end`).append(sql` nulls last`),
      asc(words.position),
    )
    .limit(PAGE_SIZE)
    .offset((page - 1) * PAGE_SIZE);
  const [all] = await getDb()
    .select({ total: count() })
    .from(words)
    .leftJoin(wordReviews, reviewOf(userId))
    .where(where);
  return { rows, total: all?.total ?? 0 };
}

export type FoundWord = Awaited<ReturnType<typeof findWords>>["rows"][number];

export async function getOwnWords(userId: number) {
  return getDb().select(columns).from(words).where(and(eq(words.userId, userId), isNull(words.archivedAt))).orderBy(asc(words.createdAt), asc(words.en));
}

/** Every word the learner may look up, small enough to search in memory. */
export async function getLookupList(userId: number) {
  return getDb()
    .select({ id: words.id, en: words.en })
    .from(words)
    .where(mine(userId))
    .orderBy(desc(sql`${words.userId} is not null`), asc(words.position));
}

export async function getWordsById(userId: number, ids: string[]) {
  if (ids.length === 0) return [];
  return getDb()
    .select({ ...columns, step: wordReviews.step, reviewId: wordReviews.id, dayNo: words.dayNo })
    .from(words)
    .leftJoin(wordReviews, reviewOf(userId))
    .where(and(inArray(words.id, ids), mine(userId)));
}

/** For listening with the eyes closed: words on their way, the weakest first. Before the first review, those of Day 1. */
export async function getRadioWords(userId: number, limit: number) {
  const db = getDb();
  const learning = await db
    .select(columns)
    .from(words)
    .innerJoin(wordReviews, reviewOf(userId))
    .where(and(mine(userId), isNotNull(words.audio), isNotNull(words.clip), isNotNull(wordReviews.dueOn)))
    .orderBy(asc(wordReviews.step), asc(wordReviews.dueOn), asc(words.id))
    .limit(limit);
  return learning.length > 0 ? learning : getDayWords(userId, 1);
}
