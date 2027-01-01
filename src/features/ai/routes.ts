/* Which AI services can be asked, and in which order (PRD 14.3). Free plans only. */

export type Provider = "gemini" | "groq" | "openrouter";
export type Route = { provider: Provider; model: string; key: string; hears: boolean };

type Env = Record<string, string | undefined>;

/** Both have a free plan. The second answers when the first is busy or has been retired. */
const GEMINI_MODELS = "gemini-4-hydrogen,gemini-3.8-flash";

const list = (value: string | undefined, normal: string) =>
  (value?.trim() || normal)
    .split(",")
    .map((name) => name.trim())
    .filter(Boolean);

export function routesFrom(env: Env): Route[] {
  const routes: Route[] = [];
  const gemini = env.GEMINI_API_KEY?.trim();
  if (gemini) {
    for (const model of list(env.GEMINI_MODEL, GEMINI_MODELS)) {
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

export const aiRoutes = () => routesFrom(process.env);
export const aiReady = () => aiRoutes().length > 0;
