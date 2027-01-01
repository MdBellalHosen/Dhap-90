import "server-only";

import { eq, sql } from "drizzle-orm";

import { getDb } from "@/db";
import { users } from "@/db/schema";
import { appToday } from "@/lib/dates";

import { FORMAT, type Row } from "./file";
import { CHANGED, type ChangedName, SAVED, SAVED_NAMES } from "./tables";

/** Everything in one moment, so that no row points to another one that is missing. */
async function readAll(user: number): Promise<[string, Row[]][]> {
  return getDb().transaction(
    async (tx) => {
      const all: [string, Row[]][] = [];
      for (const name of SAVED_NAMES) all.push([name, await SAVED[name].rows(tx, user)]);
      for (const name of Object.keys(CHANGED) as ChangedName[]) all.push([name, await CHANGED[name](tx, user)]);
      return all;
    },
    { isolationLevel: "repeatable read", accessMode: "read only" },
  );
}

/**
 * The backup in pieces of text. They are sent one by one, because Vercel does not let a function
 * answer with more than 4.5 MB at once.
 */
export async function makeBackup(user: number): Promise<Iterable<string>> {
  const tables = await readAll(user);
  await getDb()
    .update(users)
    .set({ settings: sql`${users.settings} || ${JSON.stringify({ backupOn: appToday() })}::jsonb` })
    .where(eq(users.id, user));
  return pieces(tables);
}

function* pieces(tables: [string, Row[]][]): Generator<string> {
  yield `{"app":"dhap-90","format":${FORMAT},"made":"${new Date().toISOString()}","tables":{`;
  for (const [i, [name, rows]] of tables.entries()) {
    yield `${i > 0 ? "," : ""}\n"${name}":[`;
    for (const [j, row] of rows.entries()) yield `${j > 0 ? ",\n" : "\n"}${JSON.stringify(row)}`;
    yield "]";
  }
  yield "}}\n";
}
