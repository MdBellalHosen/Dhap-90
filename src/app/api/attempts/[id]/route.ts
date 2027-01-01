import { and, eq, isNull, lte } from "drizzle-orm";

import { getDb } from "@/db";
import { attempts } from "@/db/schema";
import { attemptState, ownAttempt } from "@/features/tests/api";
import { inputFor } from "@/features/tests/finish";

type Context = { params: Promise<{ id: string }> };

export async function GET(_request: Request, { params }: Context) {
  const own = await ownAttempt(params);
  return "response" in own ? own.response : Response.json(attemptState(own.attempt));
}

/** Saves the answers so far. */
export async function PUT(request: Request, { params }: Context) {
  const own = await ownAttempt(params);
  if ("response" in own) return own.response;
  const progress = inputFor(own.attempt.paper).safeParse(await request.json().catch(() => null));
  if (!progress.success) return Response.json({ error: "bad_request" }, { status: 400 });

  await getDb()
    .update(attempts)
    .set(progress.data)
    .where(
      and(
        eq(attempts.id, own.attempt.id),
        isNull(attempts.submittedAt),
        lte(attempts.revision, progress.data.revision),
      ),
    );
  return Response.json(attemptState(own.attempt));
}
