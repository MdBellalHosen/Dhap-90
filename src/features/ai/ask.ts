import "server-only";

import { desc, gt, sql } from "drizzle-orm";
import type { z } from "zod";

import { getDb } from "@/db";
import { aiCalls } from "@/db/schema";

import { findingOf } from "./findings";
import { parseJson, schemaFor } from "./json";
import { pause, relay, type Try } from "./relay";
import { type Answer, type Ask, buildRequest, buildTranscription, type Effort, readAnswer, type Sound } from "./request";
import { aiRoutes, type Job, type Provider, type Route, STOPPED, troubleLast } from "./routes";

/**
 * no_key: nothing is set up. busy: a free plan is used up or slow. refused: every service said no, mostly because
 * of a wrong key. broken: answers came, but none could be used.
 */
export class AiError extends Error {
  constructor(readonly reason: "no_key" | "busy" | "refused" | "broken") {
    super(`AI: ${reason}`);
  }
}

type Pace = {
  effort: Effort;
  /** After this long without an answer, the next service is asked as well. */
  patience: number;
  /** How often a service that said "high demand" is asked again. */
  returns: number;
  /** One request gets no longer than this. */
  each: number;
  /** All of it together. Vercel stops a page after 300 seconds, and a speaking test needs two of these. */
  whole: number;
};
const PACE: Record<Job, Pace> = {
  chat: { effort: "low", patience: 6_000, returns: 1, each: 30_000, whole: 50_000 },
  score: { effort: "medium", patience: 15_000, returns: 2, each: 75_000, whole: 120_000 },
  listen: { effort: "medium", patience: 30_000, returns: 2, each: 110_000, whole: 130_000 },
  author: { effort: "medium", patience: 20_000, returns: 2, each: 90_000, whole: 120_000 },
};

const RETRY_AFTER = 2_500;

const isPassing = (status: number) => status === 0 || status === 429 || status >= 500;

/** Counts one call, for the table on the page "AI and changes". */
export async function note(route: Pick<Route, "provider" | "model">, purpose: string, status: number, from: number, answer?: Answer) {
  await getDb()
    .insert(aiCalls)
    .values({
      purpose,
      provider: route.provider,
      model: route.model,
      status,
      ms: Date.now() - from,
      tokensIn: answer?.tokensIn ?? 0,
      tokensOut: answer?.tokensOut ?? 0,
    })
    .catch((error: unknown) => console.error("The AI call was not counted:", error));
}

type Sent = { status: number; answer?: Answer; said: string };

/** Status 0 stands for no answer at all: no connection, or too slow. */
async function send(route: Route, purpose: string, ask: Ask, withSchema: boolean, each: number, stop: AbortSignal): Promise<Sent> {
  const from = Date.now();
  const name = `${purpose} ${route.provider} ${route.model}`;
  const { url, init } = buildRequest(route, ask, withSchema);
  try {
    const response = await fetch(url, { ...init, signal: AbortSignal.any([AbortSignal.timeout(each), stop]), cache: "no-store" });
    const body = await response.text();
    const answer = response.ok ? readAnswer(route.provider, JSON.parse(body)) : undefined;
    // For the server log: how long it took, or why not. It holds no key and no text of the learner.
    if (response.ok) console.info(`${name}: ${Date.now() - from} ms`);
    else console.error(`${name}: ${response.status}`, body.slice(0, 300));
    await note(route, purpose, response.status, from, answer);
    return { status: response.status, answer, said: response.ok ? "" : body };
  } catch (error) {
    const status = stop.aborted ? STOPPED : 0;
    if (status === 0) console.error(`${name}: no answer after ${Date.now() - from} ms,`, error instanceof Error ? error.name : error);
    await note(route, purpose, status, from);
    return { status, said: "" };
  }
}

/** What happened in the last hour, so that a service that hangs is not asked first again. */
const lastCalls = () =>
  getDb()
    .select({
      provider: aiCalls.provider,
      model: aiCalls.model,
      status: aiCalls.status,
      ms: aiCalls.ms,
      minutesAgo: sql<number>`(extract(epoch from now() - ${aiCalls.at}) / 60)::float8`,
    })
    .from(aiCalls)
    .where(gt(aiCalls.at, sql`now() - interval '1 hour'`))
    .orderBy(desc(aiCalls.id))
    .limit(100)
    .catch(() => []);

export type Result<T> = { value: T; provider: Provider; model: string };

/**
 * Asks for an answer in a fixed form. Goes from service to service until one gives it, and asks two at once when the
 * first is slow.
 * `check` may refuse an answer that has the right form and is still wrong: its text goes back to the model once.
 */
export async function askJson<S extends z.ZodType>(
  purpose: string,
  job: Job,
  shape: S,
  /** `free`: the form is only described in words, for answers with parts that no schema can name. */
  /** `readOnly`: only ask the services that cannot listen, because the others have just said no. */
  ask: Omit<Ask, "schema" | "effort"> & { free?: boolean; readOnly?: boolean },
  check: (value: z.infer<S>) => string | null = () => null,
): Promise<Result<z.infer<S>>> {
  const withSound = ask.turns.some((turn) => turn.parts.some((part) => typeof part !== "string"));
  const all = aiRoutes(job);
  const fitting = all.filter((route) => (withSound ? route.hears : !(ask.readOnly && route.hears)));
  const usable = fitting.length > 0 || withSound ? fitting : all;
  if (usable.length === 0) throw new AiError("no_key");

  const pace = PACE[job];
  const routes = troubleLast(usable, await lastCalls(), pace.patience);
  const schema = schemaFor(shape);
  const system = `${ask.system}\n\nAnswer with one JSON object and nothing else. It must fit this JSON Schema:\n${JSON.stringify(schema)}`;
  let answered = false;
  let busy = false;

  const askOne = async (route: Route, stop: AbortSignal): Promise<{ result: Result<z.infer<S>> | null; again: boolean }> => {
    const no = (again = false) => ({ result: null, again });
    let turns = ask.turns;
    let withSchema = !ask.free;
    let effort: Effort | undefined = pace.effort;
    // Enough for a try without the schema, one without the effort, and one correction.
    for (let round = 0; round < 4; round++) {
      const { status, answer, said } = await send(route, purpose, { system, turns, schema, effort }, withSchema, pace.each, stop);
      if (status === STOPPED) return no();
      if (status === 400 && (withSchema || effort) && findingOf(status, said) === "other") {
        // A model of another age may not know one of the settings.
        if (effort && (!withSchema || /think|reasoning/i.test(said))) effort = undefined;
        else withSchema = false;
        continue;
      }
      if (!answer) {
        busy ||= isPassing(status);
        // "High demand" passes in seconds. A limit that is used up does not, and neither does silence.
        return no(status >= 500);
      }

      answered = true;
      const found = shape.safeParse(parseJson(answer.text));
      const wrong = found.success
        ? check(found.data)
        : found.error.issues.slice(0, 8).map((issue) => `${issue.path.join(".")}: ${issue.message}`).join("\n");
      if (found.success && wrong === null) {
        return { result: { value: found.data, provider: route.provider, model: route.model }, again: false };
      }
      if (turns !== ask.turns) return no();
      turns = [
        ...ask.turns,
        { role: "assistant", parts: [answer.text.slice(0, 20_000) || "{}"] },
        { role: "user", parts: [`That answer cannot be used:\n${wrong}\nSend the whole JSON object again, corrected.`] },
      ];
    }
    return no();
  };

  const queue: Try<Result<z.infer<S>>>[] = [];
  const line = (route: Route, times: number): Try<Result<z.infer<S>>> => async (stop) => {
    if (times > 0) await pause(RETRY_AFTER * times, stop);
    if (stop.aborted) return null;
    const { result, again } = await askOne(route, stop);
    if (again && times < pace.returns) queue.push(line(route, times + 1));
    return result;
  };
  queue.push(...routes.map((route) => line(route, 0)));

  const result = await relay(queue, pace.patience, pace.whole);
  if (result) return result;
  throw new AiError(answered ? "broken" : busy ? "busy" : "refused");
}

/** Words from a recording, when no service that listens is free. */
export async function transcribe(sound: Sound): Promise<string> {
  const key = process.env.GROQ_API_KEY?.trim();
  if (!key) throw new AiError("no_key");
  const route = { provider: "groq" as const, model: "whisper" };
  for (let round = 0; round < 3; round++) {
    const from = Date.now();
    const { url, init } = buildTranscription(key, sound);
    let rest = RETRY_AFTER;
    try {
      const response = await fetch(url, { ...init, signal: AbortSignal.timeout(60_000) });
      await note(route, "transcribe", response.status, from);
      if (response.ok) return ((await response.json()) as { text?: string }).text?.trim() ?? "";
      if (!isPassing(response.status)) throw new AiError("refused");
      // Ten recordings a minute are free: wait for the next place.
      rest = Math.min(30, Number(response.headers.get("retry-after")) || 5) * 1000;
    } catch (error) {
      if (error instanceof AiError) throw error;
      await note(route, "transcribe", 0, from);
    }
    await new Promise((resolve) => setTimeout(resolve, rest));
  }
  throw new AiError("busy");
}
