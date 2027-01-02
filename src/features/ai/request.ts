import type { Provider, Route } from "./routes";

/* One request to one service, and its answer. Each has its own form; the rest of the app sees only this. */

export type Sound = { mime: string; data: Buffer };
export type Turn = { role: "user" | "assistant"; parts: (string | Sound)[] };

export type Ask = {
  system: string;
  turns: Turn[];
  /** JSON Schema of the answer. */
  schema?: object;
  /** How long the model may think before it answers. Without it the strongest models think for a minute or more. */
  effort?: Effort;
};
export type Effort = "low" | "medium";

export type Answer = { text: string; tokensIn: number; tokensOut: number };

const HOSTS: Record<Provider, string> = {
  gemini: "https://generativelanguage.googleapis.com",
  groq: "https://api.groq.com",
  openrouter: "https://openrouter.ai",
};

/** A test server can stand in for all of them. */
const host = (provider: Provider) => process.env.AI_TEST_HOST || HOSTS[provider];

/** Safari records audio/mp4. Gemini knows the same sound as audio/m4a. */
const geminiMime = (mime: string) => {
  const plain = mime.split(";")[0]!.trim().toLowerCase();
  return plain === "audio/mp4" ? "audio/m4a" : plain;
};

const isSound = (part: string | Sound): part is Sound => typeof part !== "string";

/** Gemini 2.5 and older have another setting for this. */
const knowsLevels = (model: string) => !/^gemini-[12][.-]/.test(model);

export function buildRequest(route: Route, ask: Ask, withSchema = true): { url: string; init: RequestInit } {
  if (route.provider === "gemini") {
    const config = {
      ...(ask.schema && withSchema ? { responseFormat: { text: { mimeType: "APPLICATION_JSON", schema: ask.schema } } } : {}),
      ...(ask.effort && knowsLevels(route.model) ? { thinkingConfig: { thinkingLevel: ask.effort } } : {}),
    };
    return {
      url: `${host("gemini")}/v1beta/models/${route.model}:generateContent`,
      init: {
        method: "POST",
        headers: { "content-type": "application/json", "x-goog-api-key": route.key },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: ask.system }] },
          contents: ask.turns.map((turn) => ({
            role: turn.role === "user" ? "user" : "model",
            parts: turn.parts.map((part) =>
              isSound(part)
                ? { inlineData: { mimeType: geminiMime(part.mime), data: part.data.toString("base64") } }
                : { text: part },
            ),
          })),
          ...(Object.keys(config).length > 0 ? { generationConfig: config } : {}),
        }),
      },
    };
  }
  const groq = route.provider === "groq";
  return {
    url: groq ? `${host("groq")}/openai/v1/chat/completions` : `${host("openrouter")}/api/v1/chat/completions`,
    init: {
      method: "POST",
      headers: { "content-type": "application/json", authorization: `Bearer ${route.key}` },
      body: JSON.stringify({
        model: route.model,
        messages: [
          { role: "system", content: ask.system },
          ...ask.turns.map((turn) => ({
            role: turn.role,
            content: turn.parts.filter((part) => !isSound(part)).join("\n\n"),
          })),
        ],
        // The free plan of Groq counts this against its limit for the minute.
        ...(groq ? { max_completion_tokens: 3500 } : {}),
        ...(groq && ask.effort && route.model.includes("gpt-oss") ? { reasoning_effort: ask.effort } : {}),
        ...(groq && ask.schema && withSchema ? { response_format: { type: "json_object" } } : {}),
      }),
    },
  };
}

type GeminiReply = {
  candidates?: { content?: { parts?: { text?: string; thought?: boolean }[] } }[];
  usageMetadata?: { promptTokenCount?: number; candidatesTokenCount?: number; thoughtsTokenCount?: number };
};
type ChatReply = {
  choices?: { message?: { content?: string | null } }[];
  usage?: { prompt_tokens?: number; completion_tokens?: number };
};

export function readAnswer(provider: Provider, body: unknown): Answer {
  if (provider === "gemini") {
    const reply = body as GeminiReply;
    const use = reply.usageMetadata;
    return {
      text: (reply.candidates?.[0]?.content?.parts ?? [])
        .filter((part) => !part.thought)
        .map((part) => part.text ?? "")
        .join(""),
      tokensIn: use?.promptTokenCount ?? 0,
      tokensOut: (use?.candidatesTokenCount ?? 0) + (use?.thoughtsTokenCount ?? 0),
    };
  }
  const reply = body as ChatReply;
  return {
    text: reply.choices?.[0]?.message?.content ?? "",
    tokensIn: reply.usage?.prompt_tokens ?? 0,
    tokensOut: reply.usage?.completion_tokens ?? 0,
  };
}

export function buildTranscription(key: string, sound: Sound): { url: string; init: RequestInit } {
  const form = new FormData();
  const mime = sound.mime.split(";")[0]!;
  const ending = mime.includes("mp4") ? "m4a" : (mime.split("/")[1] ?? "webm");
  form.set("model", process.env.GROQ_WHISPER_MODEL?.trim() || "whisper-large-v3");
  form.set("file", new Blob([new Uint8Array(sound.data)], { type: mime }), `answer.${ending}`);
  form.set("language", "en");
  // Without this Whisper leaves out the hesitations.
  form.set("prompt", "Um, well, uh, I think, er, you know, it's, it's like...");
  return {
    url: `${host("groq")}/openai/v1/audio/transcriptions`,
    init: { method: "POST", headers: { authorization: `Bearer ${key}` }, body: form },
  };
}
