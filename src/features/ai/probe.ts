import "server-only";

import { z } from "zod";

import { note } from "./ask";
import { type Finding, findingOf } from "./findings";
import { parseJson, schemaFor } from "./json";
import { PROBE_SOUND } from "./probe-sound";
import { type Answer, type Ask, buildRequest, buildTranscription, readAnswer, type Sound } from "./request";
import { aiRoutes, type Provider, type Route } from "./routes";

/* Asks every service that has a key one tiny question, so a wrong key shows before an essay is waiting. */

export type Probe = { provider: Provider; model: string; task: "write" | "listen"; finding: Finding; ms: number };

const TIMEOUT = 40_000;
const sound = (): Sound => ({ mime: "audio/mpeg", data: Buffer.from(PROBE_SOUND, "base64") });

const Ready = z.object({ word: z.literal("ready") });
const Heard = z.object({ words: z.string() });
const SYSTEM = "This is a test of the connection. Answer with one JSON object and nothing else.";

type Call = { url: string; init: RequestInit };

async function call(route: Pick<Route, "provider" | "model">, { url, init }: Call, read: (body: unknown) => Answer) {
  const from = Date.now();
  let status = 0;
  let body = "";
  let answer: Answer | undefined;
  try {
    const response = await fetch(url, { ...init, signal: AbortSignal.timeout(TIMEOUT), cache: "no-store" });
    status = response.status;
    body = await response.text();
    if (response.ok) answer = read(JSON.parse(body));
  } catch {
    // No connection, too slow, or an answer that is not JSON.
  }
  // The reason is for the log of the server. It holds no key.
  if (!answer) console.error(`Test of ${route.provider} ${route.model}: ${status}`, body.slice(0, 300));
  await note(route, "check", status, from, answer);
  return { status, body, answer, ms: Date.now() - from };
}

async function ask(route: Route, task: Probe["task"], question: Ask, fits: (value: unknown) => boolean): Promise<Probe> {
  const read = (body: unknown) => readAnswer(route.provider, body);
  const result = (finding: Finding, ms: number): Probe => ({ provider: route.provider, model: route.model, task, finding, ms });

  let plain = false;
  let reply = await call(route, buildRequest(route, { ...question, effort: "low" }, true), read);
  if (reply.status === 400 && findingOf(reply.status, reply.body) === "other") {
    // The same way out as for a real score: describe the form in words only.
    plain = true;
    reply = await call(route, buildRequest(route, question, false), read);
  }
  const problem = findingOf(reply.status, reply.body);
  if (problem) return result(problem, reply.ms);
  if (!reply.answer || !fits(parseJson(reply.answer.text))) return result("wrong", reply.ms);
  return result(plain ? "plain" : "ok", reply.ms);
}

const canWrite = (route: Route) =>
  ask(
    route,
    "write",
    { system: `${SYSTEM} It must be {"word": "ready"}.`, turns: [{ role: "user", parts: ["Are you ready?"] }], schema: schemaFor(Ready) },
    (value) => Ready.safeParse(value).success,
  );

const canListen = (route: Route) =>
  ask(
    route,
    "listen",
    {
      system: `${SYSTEM} It must be {"words": "what you heard"}.`,
      turns: [{ role: "user", parts: [sound(), "Write down the words in this recording."] }],
      schema: schemaFor(Heard),
    },
    (value) => /water/i.test(Heard.safeParse(value).data?.words ?? ""),
  );

async function canTranscribe(key: string): Promise<Probe> {
  const route = { provider: "groq" as const, model: "whisper" };
  const reply = await call(route, buildTranscription(key, sound()), (body) => ({
    text: (body as { text?: string }).text ?? "",
    tokensIn: 0,
    tokensOut: 0,
  }));
  const finding = findingOf(reply.status, reply.body) ?? (/water/i.test(reply.answer?.text ?? "") ? "ok" : "wrong");
  return { ...route, task: "listen", finding, ms: reply.ms };
}

export async function probeServices(): Promise<Probe[]> {
  const routes = aiRoutes();
  const groq = routes.find((route) => route.provider === "groq")?.key;
  return Promise.all([
    ...routes.flatMap((route) => (route.hears ? [canWrite(route), canListen(route)] : [canWrite(route)])),
    ...(groq ? [canTranscribe(groq)] : []),
  ]);
}
