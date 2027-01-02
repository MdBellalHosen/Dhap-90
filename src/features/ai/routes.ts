/* Which AI services can be asked, and in which order (PRD 14.3). Free plans only. */

export type Provider = "gemini" | "groq" | "openrouter";
export type Route = { provider: Provider; model: string; key: string; hears: boolean };

/** chat: somebody is waiting. score, listen and author: a careful answer is worth a few seconds more. */
export type Job = "chat" | "score" | "listen" | "author";

type Env = Record<string, string | undefined>;

/** All have a free plan, each with its own limit. The fastest first, or the strongest first. */
const FAST = "gemini-3.5-flash-lite,gemini-3.8-flash,gemini-3.6-flash,gemini-4-hydrogen";
const STRONG = "gemini-4-hydrogen,gemini-3.8-flash,gemini-3.6-flash,gemini-3.5-flash-lite";

const list = (value: string | undefined, normal: string) =>
  (value?.trim() || normal)
    .split(",")
    .map((name) => name.trim())
    .filter(Boolean);

export function routesFrom(env: Env, job: Job = "score"): Route[] {
  const routes: Route[] = [];
  const gemini = env.GEMINI_API_KEY?.trim();
  if (gemini) {
    for (const model of list(env.GEMINI_MODEL, job === "chat" ? FAST : STRONG)) {
      routes.push({ provider: "gemini", model, key: gemini, hears: true });
    }
  }
  const groq = env.GROQ_API_KEY?.trim();
  if (groq) {
    for (const model of list(env.GROQ_MODEL, "openai/gpt-oss-120b")) {
      routes.push({ provider: "groq", model, key: groq, hears: false });
    }
  }
  const openrouter = env.OPENROUTER_API_KEY?.trim();
  if (openrouter) {
    for (const model of list(env.OPENROUTER_MODEL, "openrouter/free")) {
      routes.push({ provider: "openrouter", model, key: openrouter, hears: false });
    }
  }
  return routes;
}

export const aiRoutes = (job?: Job) => routesFrom(process.env, job);
export const aiReady = () => aiRoutes().length > 0;

/** Written down for a request that was stopped because another service was faster. */
export const STOPPED = 499;

export type LastCall = { provider: string; model: string; status: number; ms: number; minutesAgo: number };

/** "High demand" is over in minutes. A service that hangs mostly does so for longer, and finding out costs the most. */
const REMEMBER = { busy: 10, silent: 60 };

/** Services that were silent, busy or used up a moment ago go to the end of the line. `calls` has the newest first. */
export function troubleLast(routes: Route[], calls: LastCall[], patience: number): Route[] {
  const inTrouble = (route: Route) => {
    const last = calls.find((call) => call.provider === route.provider && call.model === route.model);
    if (!last) return false;
    if (last.status === 0 || (last.status === STOPPED && last.ms >= patience)) return last.minutesAgo < REMEMBER.silent;
    return (last.status === 429 || last.status >= 500) && last.minutesAgo < REMEMBER.busy;
  };
  return [...routes.filter((route) => !inTrouble(route)), ...routes.filter(inTrouble)];
}
