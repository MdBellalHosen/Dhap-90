import "server-only";

import type { z } from "zod";

import { getDb } from "@/db";
import { aiCalls } from "@/db/schema";

import { parseJson, schemaFor } from "./json";
import { type Answer, type Ask, buildRequest, buildTranscription, readAnswer, type Sound } from "./request";
import { aiRoutes, type Provider, type Route } from "./routes";

/**
 * no_key: nothing is set up. busy: a free plan is used up or slow. refused: every service said no, mostly because
 * of a wrong key. broken: answers came, but none could be used.
 */
export class AiError extends Error {
  constructor(readonly reason: "no_key" | "busy" | "refused" | "broken") {
    super(`AI: ${reason}`);
  }
}

/** Vercel stops a request after 300 seconds, so three slow services must fit in that. */
const TIMEOUT = 85_000;
const RETRY_AFTER = 2_500;

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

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

/** Status 0 stands for no answer at all: no connection, or too slow. */
async function send(route: Route, purpose: string, ask: Ask, withSchema: boolean) {
  const from = Date.now();
  const { url, init } = buildRequest(route, ask, withSchema);
  try {
    const response = await fetch(url, { ...init, signal: AbortSignal.timeout(TIMEOUT), cache: "no-store" });
    const answer = response.ok ? readAnswer(route.provider, await response.json()) : undefined;
    // The reason, for the server log. It holds no key and no text of the learner.
    if (!response.ok) console.error(`${route.provider} ${route.model}: ${response.status}`, (await response.text()).slice(0, 300));
    await note(route, purpose, response.status, from, answer);
    return { status: response.status, answer };
  } catch (error) {
    console.error(`${route.provider} ${route.model}:`, error instanceof Error ? error.name : error);
    await note(route, purpose, 0, from);
    return { status: 0, answer: undefined };
  }
}

const isPassing = (status: number) => status === 0 || status === 429 || status >= 500;

export type Result<T> = { value: T; provider: Provider; model: string };

/**
 * Asks for an answer in a fixed form. Goes from service to service until one gives it.
 * `check` may refuse an answer that has the right form and is still wrong: its text goes back to the model once.
 */
export async function askJson<S extends z.ZodType>(
  purpose: string,
  shape: S,
  /** `free`: the form is only described in words, for answers with parts that no schema can name. */
  /** `readOnly`: only ask the services that cannot listen, because the others have just said no. */
  ask: Omit<Ask, "schema"> & { free?: boolean; readOnly?: boolean },
  check: (value: z.infer<S>) => string | null = () => null,
): Promise<Result<z.infer<S>>> {
  const withSound = ask.turns.some((turn) => turn.parts.some((part) => typeof part !== "string"));
  const all = aiRoutes();
  const fitting = all.filter((route) => (withSound ? route.hears : !(ask.readOnly && route.hears)));
  const routes = fitting.length > 0 || withSound ? fitting : all;
  if (routes.length === 0) throw new AiError("no_key");

  const schema = schemaFor(shape);
  const system = `${ask.system}\n\nAnswer with one JSON object and nothing else. It must fit this JSON Schema:\n${JSON.stringify(schema)}`;
  let answered = false;
  let busy = false;

  for (const [i, route] of routes.entries()) {
    let turns = ask.turns;
    let withSchema = !ask.free;
    let retried = false;
    // Enough for one retry, one try without the schema and one correction.
    for (let round = 0; round < 4; round++) {
      const { status, answer } = await send(route, purpose, { system, turns, schema }, withSchema);
      if (status === 400 && withSchema) {
        withSchema = false;
        continue;
      }
      if (status !== 0 && isPassing(status) && !retried && (i === 0 || i === routes.length - 1)) {
        retried = true;
        await wait(RETRY_AFTER);
        continue;
      }
      if (!answer) {
        busy ||= isPassing(status);
        break;
      }

      answered = true;
      const found = shape.safeParse(parseJson(answer.text));
      const wrong = found.success
        ? check(found.data)
        : found.error.issues.slice(0, 8).map((issue) => `${issue.path.join(".")}: ${issue.message}`).join("\n");
      if (found.success && wrong === null) return { value: found.data, provider: route.provider, model: route.model };
      if (turns !== ask.turns) break;
      turns = [
        ...ask.turns,
        { role: "assistant", parts: [answer.text.slice(0, 20_000) || "{}"] },
        { role: "user", parts: [`That answer cannot be used:\n${wrong}\nSend the whole JSON object again, corrected.`] },
      ];
    }
  }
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
    let pause = RETRY_AFTER;
    try {
      const response = await fetch(url, { ...init, signal: AbortSignal.timeout(60_000) });
      await note(route, "transcribe", response.status, from);
      if (response.ok) return ((await response.json()) as { text?: string }).text?.trim() ?? "";
      if (!isPassing(response.status)) throw new AiError("refused");
      // Ten recordings a minute are free: wait for the next place.
      pause = Math.min(30, Number(response.headers.get("retry-after")) || 5) * 1000;
    } catch (error) {
      if (error instanceof AiError) throw error;
      await note(route, "transcribe", 0, from);
    }
    await wait(pause);
  }
  throw new AiError("busy");
}
