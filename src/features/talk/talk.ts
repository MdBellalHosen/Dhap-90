import "server-only";

import { and, desc, eq, isNull, sql } from "drizzle-orm";

import { getDb } from "@/db";
import { practiceResults, talks } from "@/db/schema";
import { AiError, askJson, transcribe } from "@/features/ai/ask";
import type { Sound } from "@/features/ai/request";
import { getPrompt } from "@/features/prompts/queries";
import { realCorrections, realEvidence, wordsOf } from "@/features/scoring/rules";
import { appToday } from "@/lib/dates";

import {
  checkTurn,
  feedbackInstructions,
  feedbackShape,
  newestAnswer,
  type Scene,
  talkInstructions,
  talkSoFar,
  turnShape,
  wholeTalk,
} from "./instructions";
import { newTurn, type TalkFeedback, type TalkTurn } from "./types";

export type Talk = typeof talks.$inferSelect;

const own = (userId: number, id: number) => and(eq(talks.userId, userId), eq(talks.id, id));

export async function getTalk(userId: number, id: number): Promise<Talk | null> {
  if (!Number.isInteger(id) || id < 1 || id > 2_147_483_647) return null;
  const [row] = await getDb().select().from(talks).where(own(userId, id));
  return row ?? null;
}

/** The newest first. */
export const getTalks = (userId: number, most = 30): Promise<Talk[]> =>
  getDb().select().from(talks).where(eq(talks.userId, userId)).orderBy(desc(talks.id)).limit(most);

async function sceneOf(talk: Talk): Promise<Scene> {
  const prompt = await getPrompt(talk.promptId);
  const examples = prompt && prompt.body.kind !== "writing" ? prompt.body.questions.map((one) => one.en) : [talk.turns[0]!.question];
  return { theme: talk.theme, part: talk.part, examples };
}

/** What the learner says: a recording, or text when there is no microphone. */
export type Said = { sound: Sound & { seconds: number; pauses: number } } | { text: string };

type Heard = { text: string; reply: string; question: string; questionBn: string };

async function goOn(talk: Talk, no: number, said: Said): Promise<Heard> {
  const last = no >= talk.wanted;
  const scene = await sceneOf(talk);
  const before = `The talk so far:\n${talkSoFar(talk.turns)}`;
  const check = (answer: Parameters<typeof checkTurn>[0]) => checkTurn(answer, last, talk.turns.map((turn) => turn.question));
  const ask = async (text: string, readOnly: boolean): Promise<Heard> => {
    const { value } = await askJson(
      "talk",
      "chat",
      turnShape,
      { system: talkInstructions(scene, false, last), readOnly, turns: [{ role: "user", parts: [`${before}\n\n${newestAnswer(text)}`] }] },
      check,
    );
    return { text, reply: value.reply, question: value.question, questionBn: value.question_bn };
  };

  if ("text" in said) return ask(said.text, false);
  const { sound } = said;
  try {
    const { value } = await askJson(
      "talk",
      "chat",
      turnShape,
      {
        system: talkInstructions(scene, true, last),
        turns: [{ role: "user", parts: [`${before}\n\nThe learner's newest answer, ${Math.round(sound.seconds)} seconds long:`, sound] }],
      },
      // Silence has no next question: the learner is asked to say it again.
      (answer) => (answer.heard.trim() === "" ? null : check(answer)),
    );
    return { text: value.heard.trim(), reply: value.reply, question: value.question, questionBn: value.question_bn };
  } catch (error) {
    // Nobody is free who can listen. Then somebody writes it down, and another one asks on.
    if (!(error instanceof AiError) || !process.env.GROQ_API_KEY?.trim()) throw error;
    const text = (await transcribe(sound)).trim();
    if (wordsOf(text).length === 0) return { text: "", reply: "", question: "", questionBn: "" };
    return ask(text, error.reason !== "no_key");
  }
}

export type Step =
  | { state: "next"; turns: TalkTurn[]; answered: number }
  | { state: "over"; reply: string }
  | { state: "silent" }
  | { state: "missing" }
  | { state: "failed"; reason: AiError["reason"] };

/** Takes the answer to question `no`, and gives the next question. The same answer sent twice counts once. */
export async function answerTurn(userId: number, id: number, no: number, said: Said): Promise<Step> {
  const now = (talk: Talk): Step =>
    talk.finishedAt || talk.answered >= talk.wanted ? { state: "over", reply: "" } : { state: "next", turns: talk.turns, answered: talk.answered };
  const talk = await getTalk(userId, id);
  if (!talk) return { state: "missing" };
  if (talk.finishedAt || no !== talk.answered + 1) return now(talk);

  let heard: Heard;
  try {
    heard = await goOn(talk, no, said);
  } catch (error) {
    if (error instanceof AiError) return { state: "failed", reason: error.reason };
    throw error;
  }
  if (wordsOf(heard.text).length === 0) return { state: "silent" };

  const last = no >= talk.wanted;
  const turns = talk.turns.map((turn, i) =>
    i === no - 1
      ? {
          ...turn,
          answer: heard.text,
          ...("text" in said
            ? { typed: true }
            : { seconds: Math.round(said.sound.seconds * 10) / 10, pauses: said.sound.pauses }),
        }
      : turn,
  );
  if (!last) turns.push(newTurn(heard.question, heard.questionBn, heard.reply));
  const [saved] = await getDb()
    .update(talks)
    .set({ turns, answered: no })
    .where(and(own(userId, id), eq(talks.answered, no - 1), isNull(talks.finishedAt)))
    .returning();
  if (!saved) {
    const other = await getTalk(userId, id);
    return other ? now(other) : { state: "missing" };
  }
  if (!last) return now(saved);
  await endTalk(userId, id);
  return { state: "over", reply: heard.reply };
}

/** Closes the talk. Without a single answer there is nothing to keep. */
export async function endTalk(userId: number, id: number): Promise<"ended" | "deleted" | "missing"> {
  return getDb().transaction(async (tx) => {
    const [talk] = await tx.select().from(talks).where(own(userId, id)).for("update");
    if (!talk) return "missing";
    if (talk.finishedAt) return "ended";
    if (talk.answered === 0) {
      await tx.delete(talks).where(own(userId, id));
      return "deleted";
    }
    // The question that got no answer is left out.
    await tx
      .update(talks)
      .set({ finishedAt: sql`now()`, turns: talk.turns.slice(0, talk.answered) })
      .where(own(userId, id));
    await tx.insert(practiceResults).values({
      userId,
      kind: "talk",
      key: talk.promptId,
      score: talk.answered,
      total: Math.max(talk.wanted, talk.answered),
      doneOn: appToday(),
    });
    return "ended";
  });
}

/** What to correct and how to say it better. Only after the talk, so it never breaks the flow. */
export async function giveFeedback(userId: number, id: number): Promise<{ state: "done" | "missing" } | { state: "failed"; reason: AiError["reason"] }> {
  const talk = await getTalk(userId, id);
  if (!talk?.finishedAt) return { state: "missing" };
  if (talk.feedback) return { state: "done" };
  const spoken = talk.turns.map((turn) => turn.answer ?? "").join("\n\n");
  try {
    const { value, model } = await askJson("talk", "score", feedbackShape, {
      system: feedbackInstructions(talk.part),
      turns: [{ role: "user", parts: [`The theme: ${talk.theme.en}\n\n${wholeTalk(talk.turns)}`] }],
    });
    const feedback: TalkFeedback = {
      summary: { en: value.summary_en, bn: value.summary_bn },
      corrections: realCorrections(
        value.corrections.map((one) => ({ wrong: one.wrong, right: one.right, kind: one.kind, why: { en: one.why_en, bn: one.why_bn } })),
        spoken,
      ),
      better: value.better.filter((one) => one.no <= talk.turns.length),
      words: value.words.filter((one) => realEvidence([one.said], spoken).length > 0),
      model,
    };
    await getDb().update(talks).set({ feedback }).where(own(userId, id));
    return { state: "done" };
  } catch (error) {
    if (error instanceof AiError) return { state: "failed", reason: error.reason };
    throw error;
  }
}

/** A theme that was talked about before begins with another question. */
export async function startWith(userId: number, promptId: string, wanted: number): Promise<number | null> {
  const prompt = await getPrompt(promptId);
  if (!prompt || prompt.body.kind === "writing") return null;
  const before = await getDb().$count(talks, and(eq(talks.userId, userId), eq(talks.promptId, promptId)));
  const first = prompt.body.questions[before % prompt.body.questions.length]!;
  const [row] = await getDb()
    .insert(talks)
    .values({
      userId,
      promptId,
      theme: prompt.title,
      part: prompt.part === 1 ? 1 : 3,
      wanted,
      turns: [newTurn(first.en, first.bn)],
    })
    .returning({ id: talks.id });
  return row!.id;
}
