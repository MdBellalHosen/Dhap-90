import "server-only";

import { connect, type Db } from "./connect";

const store = globalThis as unknown as { dhapDb?: Db };

/** Opened on first use, so a build needs no database. */
export function getDb(): Db {
  return (store.dhapDb ??= connect().db);
}
