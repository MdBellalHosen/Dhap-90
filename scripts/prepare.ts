import "./env";

/*
 * Runs before `next build` on Vercel: brings the database up to date, so nobody has to do it by hand.
 * Both steps can run again and again. They refresh the lessons and tests, and never touch progress.
 */

const where = process.env.VERCEL_ENV;
if (where !== "production") {
  // A preview of a branch must not change the database of the live app.
  console.log(`The database is left alone: this is ${where ? `a ${where} build` : "not a build on Vercel"}.`);
} else if (!process.env.DATABASE_URL?.trim()) {
  console.warn("DATABASE_URL is not set yet. The app will show what to do.");
} else {
  // Neon offers a second address for long work like this, past its pooler.
  const direct = process.env.DATABASE_URL_UNPOOLED?.trim();
  if (direct) process.env.DATABASE_URL = direct;
  await import("./migrate");
  await import("./seed");
}
