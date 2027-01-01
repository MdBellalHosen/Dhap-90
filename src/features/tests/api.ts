import "server-only";

import { getUser } from "@/lib/auth/session";

import { type Attempt, getAttempt } from "./queries";

/** For the routes a running test talks to. They answer with a status, never with a sign-in page. */
export async function ownAttempt(
  params: Promise<{ id: string }>,
): Promise<{ userId: number; attempt: Attempt } | { response: Response }> {
  const user = await getUser();
  if (!user) return { response: Response.json({ error: "signed_out" }, { status: 401 }) };
  const attempt = await getAttempt(user.id, Number((await params).id));
  if (!attempt) return { response: Response.json({ error: "not_found" }, { status: 404 }) };
  return { userId: user.id, attempt };
}

/** Times are sent as milliseconds together with the server's own time, so a wrong clock on the device does no harm. */
export function attemptState(attempt: Attempt) {
  return {
    now: Date.now(),
    startedAt: attempt.startedAt?.getTime() ?? null,
    deadlineAt: attempt.deadlineAt?.getTime() ?? null,
    submitted: attempt.submittedAt !== null,
    responses: attempt.responses,
    partSeconds: attempt.partSeconds,
    revision: attempt.revision,
  };
}

export type AttemptState = ReturnType<typeof attemptState>;

/** With the moment it reached the browser, by the device's own clock. */
export type ReceivedState = AttemptState & { received: number };
