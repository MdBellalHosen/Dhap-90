import "./env";

import { migrate } from "drizzle-orm/node-postgres/migrator";

import { connect } from "../src/db/connect";

const { db, pool } = connect();
try {
  await migrate(db, { migrationsFolder: "drizzle" });
  console.log("Database is up to date.");
} finally {
  await pool.end();
}
