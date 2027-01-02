import { timingSafeEqual } from "node:crypto";

import { runReminders } from "@/features/reminders/run";

export const maxDuration = 60;

function mayCall(request: Request): boolean {
  const secret = process.env.CRON_SECRET?.trim();
  // Without the secret anybody may knock. All that does is send a reminder that is due anyway, once.
  if (!secret) return true;
  const given = Buffer.from(request.headers.get("authorization") ?? "");
  const wanted = Buffer.from(`Bearer ${secret}`);
  return given.length === wanted.length && timingSafeEqual(given, wanted);
}

/** Vercel calls this every hour of the day (vercel.json). */
export async function GET(request: Request) {
  if (!mayCall(request)) return Response.json({ error: "not_allowed" }, { status: 401 });
  // A preview has the same schedule, and must not remind a second time.
  if (process.env.VERCEL_ENV === "preview") return Response.json({ sent: 0, failed: 0 });
  const result = await runReminders();
  return Response.json(result, { headers: { "cache-control": "no-store" } });
}
