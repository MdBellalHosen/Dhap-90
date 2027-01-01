import { readFileSync } from "node:fs";

import { and, inArray, isNotNull, isNull, like, not, notInArray, sql } from "drizzle-orm";

import type { AnyPgColumn } from "drizzle-orm/pg-core";

import { LESSONS } from "../content/lessons/index";
import { WORDS } from "../content/words/index";
import type { Db } from "../src/db/connect";
import { mistakes, studyLessons, words } from "../src/db/schema";
import { checkLesson } from "../src/features/lessons/check";
import { checkWords } from "../src/features/words/check";
import { clipsOf, wordsAudio } from "./recordings";

type Tx = Parameters<Parameters<Db["transaction"]>[0]>[0];

/** Keeps a column that the learner has changed, and takes the new one otherwise. */
export const unlessEdited = (edited: AnyPgColumn, column: AnyPgColumn, name: string) =>
  sql`case when ${edited} then ${column} else ${sql.raw(`excluded.${name}`)} end`;

const readJson = <T>(path: string) => JSON.parse(readFileSync(path, "utf8")) as T;

/** Rows for the lessons and words, with the place of each recording. */
export function learningRows() {
  const problems = [...LESSONS.flatMap(checkLesson), ...checkWords(WORDS, 20)].filter(
    (problem) => problem.level === "error",
  );
  if (problems.length > 0) {
    throw new Error(`The lessons or words have ${problems.length} errors. Run npm run content:check to see them.`);
  }
  const ipa = readJson<Record<string, string>>("content/audio/ipa.json");

  // Where General Training has its own lesson, the other one is only for Academic.
  const letters = new Set(LESSONS.filter((lesson) => lesson.exam === "general").map((lesson) => `${lesson.dayNo} ${lesson.slot}`));
  const lessonRows = LESSONS.map(({ id, kind, exam, dayNo, slot, title, minutes, ...body }, position) => {
    const spoken = body.exercises.filter((exercise) => exercise.say);
    const clips = body.audio ? clipsOf(body.audio, spoken.length) : [];
    return {
      id,
      kind,
      position,
      dayNo,
      slot,
      exam: exam ?? (dayNo !== null && letters.has(`${dayNo} ${slot}`) ? ("academic" as const) : null),
      titleEn: title.en,
      titleBn: title.bn,
      minutes,
      body: {
        ...body,
        exercises: body.exercises.map((exercise) =>
          exercise.say ? { ...exercise, clip: clips[spoken.indexOf(exercise)]! } : exercise,
        ),
      },
    };
  });

  const days = Map.groupBy(WORDS, (word) => word.dayNo);
  const wordRows = [...days].flatMap(([dayNo, list]) => {
    const audio = wordsAudio(dayNo);
    const clips = clipsOf(audio, list.length);
    return list.map((word, i) => ({
      ...word,
      position: dayNo * 100 + i,
      ipa: ipa[word.id] ?? "",
      audio,
      clip: clips[i]!,
    }));
  });
  return { lessonRows, wordRows };
}

/** Adds or updates lessons and words. Results, reviews and own words are never touched. */
export async function seedLearning(tx: Tx): Promise<string> {
  const { lessonRows, wordRows } = learningRows();
  await tx
    .insert(studyLessons)
    .values(lessonRows)
    .onConflictDoUpdate({
      target: studyLessons.id,
      set: {
        kind: sql`excluded.kind`,
        position: sql`excluded.position`,
        dayNo: sql`excluded.day_no`,
        slot: sql`excluded.slot`,
        exam: sql`excluded.exam`,
        // What was changed in the chat stays as it is.
        titleEn: unlessEdited(studyLessons.edited, studyLessons.titleEn, "title_en"),
        titleBn: unlessEdited(studyLessons.edited, studyLessons.titleBn, "title_bn"),
        minutes: unlessEdited(studyLessons.edited, studyLessons.minutes, "minutes"),
        body: unlessEdited(studyLessons.edited, studyLessons.body, "body"),
      },
    });

  // In pieces: one statement can only carry so many values.
  for (let i = 0; i < wordRows.length; i += 400) {
    await tx
      .insert(words)
      .values(wordRows.slice(i, i + 400))
      .onConflictDoUpdate({
        target: words.id,
        set: {
          position: sql`excluded.position`,
          en: sql`excluded.en`,
          bn: unlessEdited(words.edited, words.bn, "bn"),
          meaning: unlessEdited(words.edited, words.meaning, "meaning"),
          example: unlessEdited(words.edited, words.example, "example"),
          exampleBn: unlessEdited(words.edited, words.exampleBn, "example_bn"),
          goesWith: unlessEdited(words.edited, words.goesWith, "goes_with"),
          ipa: sql`excluded.ipa`,
          dayNo: sql`excluded.day_no`,
          audio: sql`excluded.audio`,
          clip: sql`excluded.clip`,
        },
      });
  }

  // A question that is gone cannot come back as an old mistake.
  const exercises = LESSONS.flatMap((lesson) => lesson.exercises.map((exercise) => `${lesson.id}/${exercise.no}`));
  await tx
    .delete(mistakes)
    .where(
      and(
        isNotNull(mistakes.exerciseKey),
        // Lessons made in the chat have their own exercises.
        not(like(mistakes.exerciseKey, "own-%")),
        sql`${mistakes.exerciseKey} <> all(${sql.param(exercises)})`,
      ),
    );

  // A word that left the list goes, unless the learner is already learning it.
  await tx
    .update(words)
    .set({ dayNo: null })
    .where(and(isNull(words.userId), notInArray(words.id, wordRows.map((word) => word.id))));
  const old = await tx
    .select({ id: words.id })
    .from(words)
    .where(
      and(
        isNull(words.userId),
        notInArray(
          words.id,
          wordRows.map((word) => word.id),
        ),
        sql`not exists (select 1 from word_reviews where word_reviews.word_id = ${words.id})`,
      ),
    );
  if (old.length > 0) {
    await tx.delete(words).where(
      inArray(
        words.id,
        old.map((word) => word.id),
      ),
    );
  }
  return `${lessonRows.length} lessons, ${wordRows.length} words`;
}
