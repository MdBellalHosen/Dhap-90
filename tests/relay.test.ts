import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { pause, relay, type Try } from "@/features/ai/relay";
import { buildRequest } from "@/features/ai/request";
import { type LastCall, type Route, routesFrom, STOPPED, troubleLast } from "@/features/ai/routes";

beforeEach(() => vi.useFakeTimers());
afterEach(() => vi.useRealTimers());

describe("asking several services", () => {
  let asked: string[];
  let stopped: string[];
  beforeEach(() => {
    asked = [];
    stopped = [];
  });
  /** Answers after `ms` with its name, or with nothing. */
  const service = (name: string, ms: number, good = true): Try<string> => async (stop) => {
    asked.push(name);
    await pause(ms, stop);
    if (stop.aborted) stopped.push(name);
    return good && !stop.aborted ? name : null;
  };
  const timed = async (run: Promise<string | null>) => {
    const from = Date.now();
    let took = -1;
    const end = run.then((value) => {
      took = Date.now() - from;
      return value;
    });
    await vi.runAllTimersAsync();
    return { value: await end, took };
  };

  it("leaves the others alone when the first one is quick", async () => {
    expect(await timed(relay([service("a", 1000), service("b", 10)], 6000, 50_000))).toEqual({ value: "a", took: 1000 });
    expect(asked).toEqual(["a"]);
  });
  it("does not sit waiting for one that hangs", async () => {
    expect(await timed(relay([service("hangs", 85_000), service("b", 2000)], 6000, 50_000))).toEqual({ value: "b", took: 8000 });
    expect(stopped).toEqual(["hangs"]);
  });
  it("still takes the slow one when it is first after all", async () => {
    expect(await timed(relay([service("slow", 7000), service("b", 5000)], 6000, 50_000))).toEqual({ value: "slow", took: 7000 });
    expect(stopped).toEqual(["b"]);
  });
  it("goes on at once after a failure", async () => {
    const { value, took } = await timed(relay([service("a", 300, false), service("b", 200, false), service("c", 500)], 6000, 50_000));
    expect([value, took]).toEqual(["c", 1000]);
  });
  it("lets a busy one come back at the end", async () => {
    const queue: Try<string>[] = [];
    queue.push(async (stop) => {
      await service("busy", 400, false)(stop);
      queue.push(service("busy again", 600));
      return null;
    }, service("b", 100, false));
    expect(await timed(relay(queue, 6000, 50_000))).toEqual({ value: "busy again", took: 1100 });
    expect(asked).toEqual(["busy", "b", "busy again"]);
  });
  it("gives up when nobody can, and after the whole time", async () => {
    expect(await timed(relay([service("a", 10, false), service("b", 10, false)], 6000, 50_000))).toEqual({ value: null, took: 20 });
    expect(await timed(relay([service("x", 900_000), service("y", 900_000)], 6000, 50_000))).toEqual({ value: null, took: 50_000 });
    expect(await timed(relay([], 6000, 50_000))).toEqual({ value: null, took: 0 });
  });
  it("counts a crash as a failure", async () => {
    const crash: Try<string> = async () => {
      throw new Error("no");
    };
    expect((await timed(relay([crash, service("b", 10)], 6000, 50_000))).value).toBe("b");
  });
});

describe("the order of the services", () => {
  const env = { GEMINI_API_KEY: "g" };
  const names = (routes: Route[]) => routes.map((route) => route.model);
  const call = (model: string, status: number, ms = 100, minutesAgo = 1): LastCall => ({ provider: "gemini", model, status, ms, minutesAgo });

  it("has the fastest first for the chat and the strongest first for a score", () => {
    expect(names(routesFrom(env, "chat"))[0]).toBe("gemini-3.5-flash-lite");
    expect(names(routesFrom(env, "score"))[0]).toBe("gemini-4-hydrogen");
    expect(new Set(names(routesFrom(env, "chat")))).toEqual(new Set(names(routesFrom(env, "score"))));
  });
  it("puts one that was just silent, busy or slow at the end", () => {
    const routes = routesFrom(env, "score");
    for (const bad of [call("gemini-4-hydrogen", 0), call("gemini-4-hydrogen", 503), call("gemini-4-hydrogen", 429), call("gemini-4-hydrogen", STOPPED, 20_000)]) {
      expect(names(troubleLast(routes, [bad], 15_000)).at(-1)).toBe("gemini-4-hydrogen");
    }
    // Stopped early only means that another one was faster, and the newest call counts.
    expect(troubleLast(routes, [call("gemini-4-hydrogen", STOPPED, 900)], 15_000)).toEqual(routes);
    expect(troubleLast(routes, [call("gemini-4-hydrogen", 200), call("gemini-4-hydrogen", 503)], 15_000)).toEqual(routes);
    expect(troubleLast(routes, [], 15_000)).toEqual(routes);
    // A hanging service is remembered for an hour, a busy one for ten minutes.
    expect(names(troubleLast(routes, [call("gemini-4-hydrogen", 0, 75_000, 40)], 15_000)).at(-1)).toBe("gemini-4-hydrogen");
    expect(troubleLast(routes, [call("gemini-4-hydrogen", 503, 100, 40)], 15_000)).toEqual(routes);
  });
  it("says how long to think, in the words of each service", () => {
    const ask = { system: "s", turns: [{ role: "user" as const, parts: ["hello"] }], schema: {}, effort: "low" as const };
    const body = (route: Partial<Route>, schema = true) =>
      JSON.parse(String(buildRequest({ provider: "gemini", model: "gemini-4-hydrogen", key: "k", hears: true, ...route }, ask, schema).init.body));
    expect(body({}).generationConfig.thinkingConfig).toEqual({ thinkingLevel: "low" });
    expect(body({}, false).generationConfig).toEqual({ thinkingConfig: { thinkingLevel: "low" } });
    expect(body({ model: "gemini-2.5-flash" }).generationConfig.thinkingConfig).toBeUndefined();
    expect(body({ provider: "groq", model: "openai/gpt-oss-120b" }).reasoning_effort).toBe("low");
    expect(body({ provider: "groq", model: "another" }).reasoning_effort).toBeUndefined();
  });
});
