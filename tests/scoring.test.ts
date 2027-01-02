import { describe, expect, it } from "vitest";

import { parseJson, schemaFor } from "@/features/ai/json";
import { buildRequest, readAnswer } from "@/features/ai/request";
import { routesFrom } from "@/features/ai/routes";
import {
  averageOf,
  bandFrom,
  calibrate,
  countFillers,
  limitWriting,
  ownWords,
  rangeOf,
  realCorrections,
  realEvidence,
  wordsOf,
  writingBand,
} from "@/features/scoring/rules";
import type { Criterion } from "@/features/scoring/types";
import { z } from "zod";

const criteria = (...bands: number[]): Criterion[] =>
  (["task", "coherence", "lexical", "grammar"] as const).map((key, i) => ({
    key,
    band: bands[i] ?? bands[0]!,
    evidence: [],
    why: { en: "", bn: "" },
    next: { en: "", bn: "" },
  }));

describe("counting words", () => {
  it("counts a hyphenated word and a number once", () => {
    expect(wordsOf("A well-known shop sold 20% more — in 2020.")).toHaveLength(8);
  });
  it("does not count six words in a row from the question", () => {
    const question = "Some people believe that children should learn to cook at school.";
    expect(ownWords("Some people believe that children should learn to cook. I agree with this.", question)).toBe(4);
    expect(ownWords("I believe that children should cook at home.", question)).toBe(8);
  });
});

describe("limits of the descriptors", () => {
  const facts = { part: 2 as const, words: 260, onTopic: "yes" as const, overview: "not_needed" as const };
  it("leaves a good essay alone", () => {
    const result = limitWriting(criteria(7, 7, 6, 7), facts);
    expect(result.criteria.map((one) => one.band)).toEqual([7, 7, 6, 7]);
    expect(result.limits).toEqual([]);
  });
  it("gives band 1 to 20 words or fewer", () => {
    expect(limitWriting(criteria(8), { ...facts, words: 20 }).criteria.every((one) => one.band === 1)).toBe(true);
    expect(limitWriting(criteria(8), { ...facts, words: 21 }).criteria.every((one) => one.band === 8)).toBe(true);
  });
  it("stops at 2 when the question is not answered", () => {
    expect(limitWriting(criteria(7), { ...facts, onTopic: "no" }).criteria.every((one) => one.band === 2)).toBe(true);
  });
  it("stops Task Achievement at 6 without a clear overview, and nothing else", () => {
    const result = limitWriting(criteria(8), { ...facts, part: 1, overview: "unclear" });
    expect(result.criteria.map((one) => one.band)).toEqual([6, 8, 8, 8]);
    expect(result.limits).toHaveLength(1);
  });
});

describe("bands", () => {
  it("counts Task 2 twice", () => {
    expect(writingBand(6, 7)).toBe(6.5);
    expect(writingBand(5, 7)).toBe(6.5);
    expect(writingBand(8, 5.75)).toBe(6.5);
    expect(writingBand(5.5, 6)).toBe(6);
  });
  it("averages only what was judged", () => {
    const list = criteria(6, 7, 7, 7);
    list[3]!.band = null;
    expect(averageOf(list)).toBeCloseTo(6.667, 2);
    expect(averageOf([])).toBeNull();
  });
  it("moves a band by the correction and stays on the scale", () => {
    expect(bandFrom(6.25, 0)).toBe(6.5);
    expect(bandFrom(6.25, -0.5)).toBe(6);
    expect(bandFrom(9, 0.5)).toBe(9);
    expect(rangeOf(6.5)).toEqual([6, 7]);
    expect(rangeOf(9)).toEqual([8.5, 9]);
  });
  it("measures the AI against examiners", () => {
    expect(calibrate([{ known: 7, given: 6 }, { known: 6, given: 6 }, { known: 8, given: 7 }, { known: 5, given: 5.5 }])).toEqual({
      offset: 0.5,
      missed: 0.625,
      count: 4,
    });
  });
});

describe("keeping the AI honest", () => {
  const text = "The number of cars have increased. However, trains was less popular.";
  it("drops quotes that are not in the text", () => {
    expect(realEvidence(["the number of cars have", "cars has increased", " "], text)).toEqual(["the number of cars have"]);
  });
  it("drops corrections of words that were never written", () => {
    const one = { kind: "grammar" as const, why: { en: "", bn: "" } };
    expect(
      realCorrections(
        [
          { ...one, wrong: "trains was", right: "trains were" },
          { ...one, wrong: "buses was", right: "buses were" },
          { ...one, wrong: "However", right: "However" },
        ],
        text,
      ),
    ).toHaveLength(1);
  });
  it("counts hesitations", () => {
    expect(countFillers("Um, I think, uh, it was, you know, a summer day. Her hat was umber.")).toBe(3);
  });
});

describe("the AI services", () => {
  const env = { GEMINI_API_KEY: "g", GROQ_API_KEY: "q", OPENROUTER_API_KEY: " " };
  it("asks Gemini first, and leaves out a service without a key", () => {
    expect(routesFrom(env).map((route) => route.provider)).toEqual(["gemini", "gemini", "gemini", "gemini", "groq"]);
    expect(routesFrom({})).toEqual([]);
    expect(routesFrom({ GEMINI_API_KEY: "g", GEMINI_MODEL: "one" }).map((route) => route.model)).toEqual(["one"]);
  });
  it("sends the sound to Gemini and keeps the key out of the address", () => {
    const [gemini, , , , groq] = routesFrom(env);
    const ask = {
      system: "s",
      turns: [{ role: "user" as const, parts: ["hello", { mime: "audio/mp4;codecs=mp4a", data: Buffer.from("x") }] }],
      schema: {},
    };
    const request = buildRequest(gemini!, ask);
    expect(request.url).not.toContain("key");
    const body = JSON.parse(String(request.init.body));
    expect(body.contents[0].parts[1].inlineData.mimeType).toBe("audio/m4a");
    expect(body.generationConfig).toBeDefined();
    expect(JSON.parse(String(buildRequest(gemini!, ask, false).init.body)).generationConfig).toBeUndefined();
    expect(JSON.parse(String(buildRequest(groq!, ask).init.body)).messages[1].content).toBe("hello");
  });
  it("leaves the thinking out of the answer", () => {
    const answer = readAnswer("gemini", {
      candidates: [{ content: { parts: [{ text: "hm", thought: true }, { text: "{}" }] } }],
      usageMetadata: { promptTokenCount: 5, candidatesTokenCount: 2, thoughtsTokenCount: 3 },
    });
    expect(answer).toEqual({ text: "{}", tokensIn: 5, tokensOut: 5 });
  });
  it("reads JSON with words around it", () => {
    expect(parseJson('Here it is:\n```json\n{"a": 1}\n```')).toEqual({ a: 1 });
    expect(parseJson('{"a": "}"} ok')).toEqual({ a: "}" });
    expect(parseJson("no")).toBeUndefined();
  });
  it("sends only the keywords the services know", () => {
    const schema = schemaFor(z.object({ band: z.number().int().min(1).max(9), kind: z.enum(["a"]), title: z.string().max(5) }));
    expect(JSON.stringify(schema)).not.toContain("maxLength");
    expect(JSON.stringify(schema)).not.toContain("$schema");
    expect(schema).toMatchObject({ properties: { band: { type: "integer", minimum: 1, maximum: 9 }, title: { type: "string" } } });
  });
});
