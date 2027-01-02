import "server-only";

import { and, asc, desc, eq, inArray, sql } from "drizzle-orm";

import { getDb } from "@/db";
import type { Db } from "@/db/connect";
import { aiScores, attempts, recordings, studyLessons, submissions, users } from "@/db/schema";
import { AiError, askJson, type Result, transcribe } from "@/features/ai/ask";
import type { LessonKind } from "@/features/lessons/types";
import { getPrompts } from "@/features/prompts/queries";
import { questionOf } from "@/features/prompts/types";
import { isWholeInterview, stepsFor } from "@/features/prompts/steps";
import type { Prompt } from "@/features/prompts/types";
import type { Text } from "@/lib/i18n";

import {
  answerHead,
  heardShape,
  lessonInstructions,
  lessonShape,
  letterShape,
  readShape,
  RULES,
  speakingInstructions,
  type WritingAnswer,
  writingInstructions,
  writingQuestion,
  type WritingWork,
  writingShape,
} from "./instructions";
import {
  averageOf,
  bandFrom,
  countFillers,
  limitWriting,
  ownWords,
  realCorrections,
  realEvidence,
  wordsOf,
  writingBand,
} from "./rules";
import { type Correction, type Criterion, type CriterionKey, type Feedback, type Fluency, SPEAKING_KEYS, WRITING_KEYS } from "./types";

type Submission = typeof submissions.$inferSelect;
type Recording = typeof recordings.$inferSelect;
type Raw = WritingAnswer["task"];
type NewScore = Omit<typeof aiScores.$inferInsert, "submissionId">;

const both = <K extends string>(from: Record<`${K}_en` | `${K}_bn`, string>, key: K): Text => ({
  en: from[`${key}_en`],
  bn: from[`${key}_bn`],
});

function toCriterion(key: CriterionKey, raw: Raw, text: string | null): Criterion {
  return {
    key,
    band: raw.band,
    evidence: text === null ? raw.evidence : realEvidence(raw.evidence, text),
    why: both(raw, "why"),
    next: both(raw, "next"),
  };
}

const toCorrections = (list: WritingAnswer["corrections"], text: string): Correction[] =>
  realCorrections(
    list.map((one) => ({ wrong: one.wrong, right: one.right, kind: one.kind, why: both(one, "why") })),
    text,
  );

/** Also used by the Calibrate page, for essays that are not the learner's. */
export async function judgeWriting(purpose: string, work: Omit<WritingWork, "words">): Promise<NewScore> {
  const words = ownWords(work.text, questionOf({ question: { en: work.question, bn: "" }, letter: work.letter }));
  const ask = {
    system: writingInstructions(work.part, Boolean(work.letter)),
    turns: [{ role: "user" as const, parts: [writingQuestion({ ...work, words })] }],
  };
  const { value, provider, model } = await (work.letter
    ? askJson(purpose, "score", letterShape, ask)
    : askJson(purpose, "score", writingShape, ask));
  const { criteria, limits } = limitWriting(
    WRITING_KEYS.map((key) => toCriterion(key, value[key], work.text)),
    {
      part: work.part,
      words,
      onTopic: value.on_topic,
      overview: "overview" in value ? value.overview : "not_needed",
      ...("points" in value ? { points: value.points } : {}),
    },
  );
  return {
    provider,
    model,
    rules: RULES,
    criteria,
    average: averageOf(criteria),
    feedback: {
      summary: both(value, "summary"),
      corrections: toCorrections(value.corrections, work.text),
      better: [{ no: work.part, text: value.better }],
      sounds: [],
      limits,
    },
  };
}

const spokenOf = (list: { part: number; no: number; transcript: string | null }[]) =>
  list.map((one) => one.transcript?.trim() ?? "").filter(Boolean).join("\n\n");

async function judgeSpeaking(list: Recording[]): Promise<{ score: NewScore; transcripts: Map<number, string> }> {
  const sounds = list.map((one) => (one.data ? { mime: one.mime, data: one.data } : null));
  let heard: Result<ReturnType<typeof heardShape.parse>> | null = null;
  let listenersBusy = false;
  if (sounds.every((sound) => sound !== null)) {
    try {
      heard = await askJson("speaking", "listen", heardShape, {
        system: speakingInstructions(true),
        turns: [{ role: "user", parts: list.flatMap((one, i) => [answerHead(one), sounds[i]!]) }],
      });
    } catch (error) {
      // Nobody is free who can listen. Then a transcript has to do, without Pronunciation.
      if (!(error instanceof AiError)) throw error;
      console.error("No service could listen:", error.reason);
      listenersBusy = error.reason === "busy" || error.reason === "refused";
    }
  }

  const transcripts = new Map<number, string>();
  if (heard) {
    for (const one of heard.value.transcripts) transcripts.set(one.no, one.text);
  } else {
    for (const [i, one] of list.entries()) {
      const text = one.transcript ?? (sounds[i] ? await transcribe(sounds[i]) : "");
      transcripts.set(one.no, text);
      // Kept at once: the next try goes on from here.
      if (one.transcript === null) await getDb().update(recordings).set({ transcript: text }).where(eq(recordings.id, one.id));
    }
  }

  const answers = list.map((one) => ({ ...one, transcript: transcripts.get(one.no) ?? "" }));
  const spoken = spokenOf(answers);
  const result =
    heard ??
    (await askJson("speaking", "score", readShape, {
      readOnly: listenersBusy,
      system: speakingInstructions(false),
      turns: [
        {
          role: "user",
          parts: answers.map((one) => `${answerHead(one)}\n<learner>\n${one.transcript.replaceAll("</learner>", "")}\n</learner>`),
        },
      ],
    }));

  const { value } = result;
  const criteria = SPEAKING_KEYS.map((key): Criterion => {
    if (key !== "pronunciation") return toCriterion(key, value[key], spoken);
    if (heard) return toCriterion(key, heard.value.pronunciation, null);
    return {
      key,
      band: null,
      evidence: [],
      why: {
        en: "Not scored: this time the AI read a transcript and did not hear your voice.",
        bn: "Score করা যায়নি: এবার AI শুধু লেখা পড়েছে, আপনার কণ্ঠ শোনেনি।",
      },
      next: { en: "Press Score again later to have it heard.", bn: "পরে \"আবার score করুন\" চাপলে শুনে score দেবে।" },
    };
  });
  const words = wordsOf(spoken).length;
  const limits: Text[] = [];
  if (words <= 20) {
    for (const one of criteria) if (one.band !== null) one.band = 1;
    limits.push({ en: "Hardly any words were heard, so there is nothing to score.", bn: "প্রায় কোনো কথা শোনা যায়নি, তাই score করার কিছু নেই।" });
  }
  const fluency: Fluency = {
    words,
    seconds: Math.round(list.reduce((sum, one) => sum + one.seconds, 0)),
    fillers: countFillers(spoken),
    pauses: list.reduce((sum, one) => sum + one.pauses, 0),
  };
  return {
    transcripts,
    score: {
      provider: result.provider,
      model: result.model,
      rules: RULES,
      criteria,
      average: averageOf(criteria),
      fluency,
      feedback: {
        summary: both(value, "summary"),
        corrections: toCorrections(value.corrections, spoken),
        better: value.better.filter((one) => transcripts.has(one.no)),
        sounds: heard ? heard.value.sounds.map((one) => ({ word: one.word, tip: both(one, "tip") })) : [],
        limits,
      },
    },
  };
}

/** What the teacher may expect. Lessons from band 7 to 8 have no day in the plan. */
const lessonLevel = (kind: LessonKind, dayNo: number | null) =>
  kind === "advanced" ? "C1, working towards C2" : dayNo === null || dayNo <= 14 ? "A1 to A2" : dayNo <= 42 ? "A2 to B1" : "B2 to C1";

async function judgeLesson(row: Submission): Promise<{ score: NewScore; transcript: string | null }> {
  const db = getDb();
  const [lesson] = await db.select().from(studyLessons).where(eq(studyLessons.id, row.lessonId!));
  const task = lesson!.body.task!;
  const [recording] =
    row.skill === "speaking"
      ? await db
          .select()
          .from(recordings)
          .where(and(eq(recordings.userId, row.userId), eq(recordings.lessonId, row.lessonId!)))
      : [];
  const level = lessonLevel(lesson!.kind, lesson!.dayNo);
  const head = `The task:\n${task.prompt.en}`;

  let text = row.text;
  let result: Result<ReturnType<typeof lessonShape.parse>> | null = null;
  let heard = false;
  if (recording?.data) {
    try {
      result = await askJson("lesson", "score", lessonShape, {
        system: lessonInstructions(level, true),
        turns: [{ role: "user", parts: [head, { mime: recording.mime, data: recording.data }] }],
      });
      text = result.value.transcript;
      heard = true;
    } catch (error) {
      if (!(error instanceof AiError)) throw error;
      text = await transcribe({ mime: recording.mime, data: recording.data });
    }
  }
  result ??= await askJson("lesson", "score", lessonShape, {
    system: lessonInstructions(level, false),
    turns: [{ role: "user", parts: [`${head}\n\n<learner>\n${text.replaceAll("</learner>", "")}\n</learner>`] }],
  });
  const { value, provider, model } = result;
  return {
    transcript: recording ? text : null,
    score: {
      provider,
      model,
      rules: RULES,
      criteria: [],
      average: null,
      feedback: {
        summary: both(value, "summary"),
        corrections: heard ? toCorrections(value.corrections, value.transcript) : toCorrections(value.corrections, text),
        better: [{ no: 1, text: value.better }],
        sounds: [],
        limits: [],
      },
    },
  };
}

/** The correction from the Calibrate page holds for one model and one version of the rules. */
async function offsetFor(userId: number, score: NewScore): Promise<number> {
  const [user] = await getDb().select({ settings: users.settings }).from(users).where(eq(users.id, userId));
  const measured = user?.settings.calibration;
  return measured && measured.model === score.model && measured.rules === score.rules ? measured.offset : 0;
}

type Tx = Parameters<Parameters<Db["transaction"]>[0]>[0];

/** The newest score of each piece of one sitting. */
async function scoresOf(tx: Tx, attemptId: number) {
  const rows = await tx
    .select({ promptId: submissions.promptId, score: aiScores })
    .from(submissions)
    .innerJoin(aiScores, eq(aiScores.submissionId, submissions.id))
    .where(eq(submissions.attemptId, attemptId))
    .orderBy(desc(aiScores.id));
  const newest = new Map<string, (typeof rows)[number]["score"]>();
  for (const row of rows) if (!newest.has(row.promptId ?? "")) newest.set(row.promptId ?? "", row.score);
  return newest;
}

/** A sitting has a band when the whole paper is there: both tasks, or all three parts. */
async function settleAttempt(tx: Tx, attemptId: number): Promise<void> {
  const [attempt] = await tx.select().from(attempts).where(eq(attempts.id, attemptId)).for("update");
  if (!attempt?.prompts) return;
  const list: Prompt[] = await getPrompts(tx, attempt.prompts);
  const scores = await scoresOf(tx, attemptId);
  let band: number | null = null;
  if (attempt.paper === "writing") {
    const of = (part: 1 | 2) => {
      const score = scores.get(list.find((prompt) => prompt.part === part)?.id ?? "-");
      return score?.average == null ? null : score.average + score.offset;
    };
    const [first, second] = [of(1), of(2)];
    if (first !== null && second !== null) band = Math.min(9, Math.max(1, writingBand(first, second)));
  } else if (isWholeInterview(stepsFor(list, attempt.parts))) {
    const [score] = scores.values();
    if (score?.average != null) band = bandFrom(score.average, score.offset);
  }
  await tx.update(attempts).set({ band }).where(eq(attempts.id, attemptId));
}

const PROBLEMS: Record<AiError["reason"] | "nothing", Text> = {
  no_key: {
    en: "No AI service is set up yet. Your work is saved. Add a free key as the README says, then press Score again.",
    bn: "এখনও কোনো AI service বসানো হয়নি। আপনার কাজ save আছে। README দেখে একটা free key বসান, তারপর \"আবার score করুন\" চাপুন।",
  },
  busy: {
    en: "The free AI services are busy, or used up for today. Your work is saved. Try again in a few minutes.",
    bn: "Free AI service-গুলো ব্যস্ত, বা আজকের সীমা শেষ। আপনার কাজ save আছে। কয়েক মিনিট পর আবার চেষ্টা করুন।",
  },
  refused: {
    en: "The AI services refused the request, usually because a key is wrong. Your work is saved. Open “AI and changes” and press “Test the keys”.",
    bn: "AI service-গুলো অনুরোধ মানেনি, সাধারণত key ভুল হলে এমন হয়। আপনার কাজ save আছে। “AI ও পরিবর্তন” খুলে “Key-গুলো পরীক্ষা করুন” চাপুন।",
  },
  broken: {
    en: "The AI sent an answer that could not be used. Your work is saved. Try again.",
    bn: "AI যা পাঠিয়েছে তা ব্যবহার করা যায়নি। আপনার কাজ save আছে। আবার চেষ্টা করুন।",
  },
  nothing: {
    en: "There is no recording in this test, so there is nothing to score.",
    bn: "এই test-এ কোনো recording নেই, তাই score করার কিছু নেই।",
  },
};

const LOCK_MINUTES = 6;

/** Scores one piece of work. Two tabs at once: the second finds it locked. */
export async function scoreSubmission(userId: number, id: number): Promise<"done" | "failed" | "locked" | "missing"> {
  const db = getDb();
  const own = and(eq(submissions.id, id), eq(submissions.userId, userId));
  const [row] = await db
    .update(submissions)
    .set({ state: "scoring", stateAt: sql`now()`, problem: null })
    .where(
      and(own, sql`(${submissions.state} <> 'scoring' or ${submissions.stateAt} < now() - make_interval(mins => ${LOCK_MINUTES}))`),
    )
    .returning();
  if (!row) {
    const [there] = await db.select({ id: submissions.id }).from(submissions).where(own);
    return there ? "locked" : "missing";
  }

  const fail = async (problem: Text) => {
    await db.update(submissions).set({ state: "failed", stateAt: sql`now()`, problem }).where(own);
    return "failed" as const;
  };

  try {
    let score: NewScore;
    let text = row.text;
    const transcripts = new Map<number, string>();

    if (row.lessonId) {
      const judged = await judgeLesson(row);
      score = judged.score;
      if (judged.transcript !== null) text = judged.transcript;
    } else if (row.skill === "writing") {
      const [prompt] = await getPrompts(db, [row.promptId!]);
      if (prompt?.body.kind !== "writing") return await fail(PROBLEMS.broken);
      score = await judgeWriting("writing", {
        part: prompt.part,
        question: prompt.body.question.en,
        figures: prompt.body.figures,
        letter: prompt.body.letter,
        text: row.text,
      });
      score.offset = await offsetFor(userId, score);
    } else {
      const list = await db
        .select()
        .from(recordings)
        .where(eq(recordings.attemptId, row.attemptId!))
        .orderBy(asc(recordings.no));
      if (list.length === 0) return await fail(PROBLEMS.nothing);
      const judged = await judgeSpeaking(list);
      score = judged.score;
      judged.transcripts.forEach((value, no) => transcripts.set(no, value));
      text = spokenOf(list.map((one) => ({ ...one, transcript: judged.transcripts.get(one.no) ?? "" })));
    }

    await db.transaction(async (tx) => {
      await tx.insert(aiScores).values({ ...score, submissionId: row.id });
      await tx
        .update(submissions)
        .set({ state: "done", stateAt: sql`now()`, text, wordCount: wordsOf(text).length })
        .where(own);
      for (const [no, transcript] of transcripts) {
        await tx
          .update(recordings)
          .set({ transcript })
          .where(and(eq(recordings.attemptId, row.attemptId!), eq(recordings.no, no)));
      }
      if (row.attemptId) await settleAttempt(tx, row.attemptId);
    });
    return "done";
  } catch (error) {
    if (!(error instanceof AiError)) console.error("Scoring failed:", error);
    return await fail(error instanceof AiError ? PROBLEMS[error.reason] : PROBLEMS.broken);
  }
}

/** The newest score for each of these pieces of work. */
export async function getScoresFor(ids: number[]) {
  const found = new Map<number, typeof aiScores.$inferSelect>();
  if (ids.length === 0) return found;
  const rows = await getDb().select().from(aiScores).where(inArray(aiScores.submissionId, ids)).orderBy(desc(aiScores.id));
  for (const row of rows) if (!found.has(row.submissionId)) found.set(row.submissionId, row);
  return found;
}

export type Score = typeof aiScores.$inferSelect;
export type { Feedback };
