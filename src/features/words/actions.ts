"use server";

import { randomUUID } from "node:crypto";

import { and, count, eq, inArray, isNull, sql } from "drizzle-orm";
import { refresh } from "next/cache";
import { z } from "zod";

import { getDb } from "@/db";
import { wordReviews, words } from "@/db/schema";
import type { FormState } from "@/features/plan/actions";
import { tickTask } from "@/features/plan/tick";
import { requireUser } from "@/lib/auth/session";
import { appToday } from "@/lib/dates";

import { MOST_ROWS, readWords } from "./csv";
import { formsOf } from "./forms";
import { getLookupList, getWordsById } from "./queries";
import { afterWord, firstReview } from "./schedule";
import { PARTS_OF_SPEECH } from "./types";

const wordIdInput = z.string().min(1).max(80);

const learntInput = z.array(z.object({ id: wordIdInput, right: z.boolean(), known: z.boolean() })).min(1).max(40);

/** New words go into the review list. The day's task is ticked when all its words are in. */
export async function learnWords(learnt: { id: string; right: boolean; known: boolean }[]): Promise<void> {
  const user = await requireUser();
  const input = learntInput.parse(learnt);
  const found = await getWordsById(user.id, input.map((one) => one.id));
  if (found.length === 0) return;
  const today = appToday();
  await getDb().transaction(async (tx) => {
    await tx
      .insert(wordReviews)
      .values(
        input
          .filter((one) => found.some((word) => word.id === one.id))
          .map((one) => ({
            userId: user.id,
            wordId: one.id,
            ...firstReview(today, one.known && one.right),
            right: one.right ? 1 : 0,
            wrong: one.right ? 0 : 1,
          })),
      )
      // Doing a day again changes nothing for words that are already on their way.
      .onConflictDoNothing();

    const days = [...new Set(found.map((word) => word.dayNo).filter((day) => day !== null))];
    for (const dayNo of days) {
      const [left] = await tx
        .select({ total: count() })
        .from(words)
        .leftJoin(wordReviews, and(eq(wordReviews.wordId, words.id), eq(wordReviews.userId, user.id)))
        .where(and(eq(words.dayNo, dayNo), isNull(words.userId), isNull(wordReviews.id)));
      if (left?.total === 0) await tickTask(tx, user.id, dayNo, "words", true);
    }
  });
  refresh();
}

/** One answer in the review. */
export async function reviewWord(id: string, right: boolean): Promise<void> {
  const user = await requireUser();
  const wordId = wordIdInput.parse(id);
  const ok = z.boolean().parse(right);
  const today = appToday();
  await getDb().transaction(async (tx) => {
    const own = and(eq(wordReviews.userId, user.id), eq(wordReviews.wordId, wordId));
    const [row] = await tx.select().from(wordReviews).where(own).for("update");
    // Pressed twice, or open in two tabs: the first answer counts.
    if (!row?.dueOn || row.dueOn > today) return;
    await tx
      .update(wordReviews)
      .set({
        ...afterWord(row.step, ok, today),
        right: row.right + (ok ? 1 : 0),
        wrong: row.wrong + (ok ? 0 : 1),
        lastAt: new Date(),
      })
      .where(own);
  });
}

const sentenceInput = z.array(z.object({ id: wordIdInput, sentence: z.string().trim().max(300) })).max(10);

export async function saveSentences(list: { id: string; sentence: string }[]): Promise<void> {
  const user = await requireUser();
  for (const { id, sentence } of sentenceInput.parse(list)) {
    if (!sentence) continue;
    await getDb()
      .update(wordReviews)
      .set({ sentence })
      .where(and(eq(wordReviews.userId, user.id), eq(wordReviews.wordId, id)));
  }
  refresh();
}

/** Takes a word out of the review, or puts it back for tomorrow. */
export async function setKnown(form: FormData): Promise<void> {
  const user = await requireUser();
  const id = wordIdInput.parse(form.get("id"));
  const known = form.get("known") === "yes";
  const [word] = await getWordsById(user.id, [id]);
  if (!word) return;
  const change = known ? { dueOn: null } : firstReview(appToday());
  await getDb()
    .insert(wordReviews)
    .values({ userId: user.id, wordId: id, step: 0, ...change })
    .onConflictDoUpdate({ target: [wordReviews.userId, wordReviews.wordId], set: change });
  refresh();
}

const ownInput = z.object({
  en: z.string().trim().min(1).max(60).regex(/[a-z]/i),
  bn: z.string().trim().min(1).max(120),
  pos: z.enum(PARTS_OF_SPEECH).catch("phr"),
  meaning: z.string().trim().max(200).catch(""),
  example: z.string().trim().max(300).catch(""),
  exampleBn: z.string().trim().max(300).catch(""),
  source: z.string().trim().max(100).catch(""),
});

type OwnWord = z.infer<typeof ownInput>;

/** Returns how many were new. The same word with the same meaning is not added twice. */
async function insertOwn(userId: number, list: OwnWord[]): Promise<number> {
  const today = appToday();
  return getDb().transaction(async (tx) => {
    const there = await tx
      .select({ en: words.en })
      .from(words)
      .where(and(eq(words.userId, userId), inArray(sql`lower(${words.en})`, list.map((one) => one.en.toLowerCase()))));
    const known = new Set(there.map((one) => one.en.toLowerCase()));
    const rows = list.filter((one) => {
      const key = one.en.toLowerCase();
      if (known.has(key)) return false;
      known.add(key);
      return true;
    });
    if (rows.length === 0) return 0;
    const values = rows.map((one) => ({ ...one, id: `own-${randomUUID()}`, userId }));
    await tx.insert(words).values(values);
    await tx.insert(wordReviews).values(values.map((one) => ({ userId, wordId: one.id, ...firstReview(today) })));
    return rows.length;
  });
}

export async function addWord(_previous: FormState, form: FormData): Promise<FormState> {
  const user = await requireUser();
  const input = ownInput.safeParse(Object.fromEntries(form));
  if (!input.success) {
    return {
      error: {
        en: "Write the English word (up to 60 letters) and its Bangla meaning (up to 120).",
        bn: "ইংরেজি শব্দ (সর্বোচ্চ ৬০ অক্ষর) আর তার বাংলা অর্থ (সর্বোচ্চ ১২০) লিখুন।",
      },
    };
  }
  const added = await insertOwn(user.id, [input.data]);
  refresh();
  return added > 0
    ? { saved: true }
    : { error: { en: "This word is already in your own list.", bn: "শব্দটা আপনার নিজের তালিকায় আগে থেকেই আছে।" } };
}

export type ImportState = { added?: number; same?: number; skipped?: number[]; error?: { en: string; bn: string } };

export async function importWords(_previous: ImportState, form: FormData): Promise<ImportState> {
  const user = await requireUser();
  const file = form.get("file");
  if (!(file instanceof File) || file.size === 0) {
    return { error: { en: "Choose a CSV file first.", bn: "আগে একটা CSV file বাছুন।" } };
  }
  if (file.size > 500_000) {
    return { error: { en: "The file is too big: 500 KB at most.", bn: "File বেশি বড়: সর্বোচ্চ ৫০০ KB।" } };
  }
  const { words: list, skipped } = readWords(await file.text());
  if (list.length === 0) {
    return {
      error: {
        en: "No words found. The first two columns must be the word and its Bangla meaning.",
        bn: "কোনো শব্দ পাওয়া যায়নি। প্রথম দুই column-এ থাকতে হবে শব্দ আর তার বাংলা অর্থ।",
      },
    };
  }
  if (list.length > MOST_ROWS) {
    return {
      error: { en: `One file can hold ${MOST_ROWS} words at most.`, bn: "এক file-এ সর্বোচ্চ ৫০০টা শব্দ রাখা যায়।" },
    };
  }
  const added = await insertOwn(user.id, list.map((one) => ({ ...one, source: "" })));
  refresh();
  return { added, same: list.length - added, skipped };
}

export async function removeWord(form: FormData): Promise<void> {
  const user = await requireUser();
  await getDb()
    .delete(words)
    .where(and(eq(words.id, wordIdInput.parse(form.get("id"))), eq(words.userId, user.id)));
  refresh();
}

export type Looked = {
  word: { id: string; en: string; bn: string; ipa: string; pos: string; meaning: string; audio: string | null; clip: readonly [number, number] | null } | null;
  /** Already in the learner's review. */
  learning: boolean;
};

/** The meaning of a word met in a text: "studied" finds "study". */
export async function lookUp(text: string): Promise<Looked> {
  const user = await requireUser();
  const asked = z.string().trim().min(1).max(60).parse(text).toLowerCase().replace(/[’‘]/g, "'");
  const list = await getLookupList(user.id);
  const hit =
    list.find((word) => word.en.toLowerCase() === asked) ??
    list.find((word) => !word.en.includes(" ") && formsOf(word.en).includes(asked));
  if (!hit) return { word: null, learning: false };
  const [word] = await getWordsById(user.id, [hit.id]);
  return word ? { word, learning: word.reviewId !== null } : { word: null, learning: false };
}

/** Puts a word from the list into the review before its day comes. */
export async function startWord(id: string): Promise<void> {
  const user = await requireUser();
  const [word] = await getWordsById(user.id, [wordIdInput.parse(id)]);
  if (!word) return;
  await getDb()
    .insert(wordReviews)
    .values({ userId: user.id, wordId: word.id, ...firstReview(appToday()) })
    .onConflictDoNothing();
}

const fromText = ownInput.pick({ en: true, bn: true, source: true, example: true });

/** A word from a passage that is not in the list, with the learner's own meaning. */
export async function addFromText(input: { en: string; bn: string; source: string; example: string }): Promise<void> {
  const user = await requireUser();
  await insertOwn(user.id, [{ ...fromText.parse(input), pos: "phr", meaning: "", exampleBn: "" }]);
}
