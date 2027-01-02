import "server-only";

import { gte, sql } from "drizzle-orm";

import { getDb } from "@/db";
import { aiCalls } from "@/db/schema";

import { STOPPED } from "./routes";

/** What was asked of each model since midnight, and in the last 30 days. */
export async function getUsage() {
  const zone = process.env.APP_TIMEZONE?.trim() || "Asia/Dhaka";
  const today = sql`${aiCalls.at} >= date_trunc('day', now() at time zone ${zone}) at time zone ${zone}`;
  return getDb()
    .select({
      provider: aiCalls.provider,
      model: aiCalls.model,
      today: sql<number>`(count(*) filter (where ${today}))::int`,
      refusedToday: sql<number>`(count(*) filter (where ${today} and ${aiCalls.status} not in (200, ${STOPPED})))::int`,
      month: sql<number>`count(*)::int`,
      tokens: sql<number>`coalesce(sum(${aiCalls.tokensIn} + ${aiCalls.tokensOut}), 0)::float8`,
      last: sql<number>`(array_agg(${aiCalls.status} order by ${aiCalls.id} desc))[1]`,
    })
    .from(aiCalls)
    .where(gte(aiCalls.at, sql`now() - interval '30 days'`))
    .groupBy(aiCalls.provider, aiCalls.model)
    .orderBy(sql`count(*) desc`);
}
