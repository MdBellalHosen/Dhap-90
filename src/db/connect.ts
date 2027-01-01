import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

import * as schema from "./schema";

export function connect() {
  const connectionString = process.env.DATABASE_URL?.trim();
  if (!connectionString) throw new Error("DATABASE_URL is not set");

  const pool = new Pool({
    connectionString,
    max: 5,
    idleTimeoutMillis: 10_000,
    connectionTimeoutMillis: 15_000,
  });
  // Neon closes idle connections when it goes to sleep. Without a listener
  // that would crash the process; the pool opens a new one on the next query.
  pool.on("error", (error) => console.warn("Idle database connection closed:", error.message));

  return { db: drizzle(pool, { schema }), pool };
}

export type Db = ReturnType<typeof connect>["db"];
