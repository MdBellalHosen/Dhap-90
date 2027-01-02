import { and, eq, isNull, sql } from "drizzle-orm";
import { z } from "zod";

import { getDb } from "@/db";
import { attempts } from "@/db/schema";
import { attemptState, ownAttempt } from "@/features/tests/api";
import { getAttempt, getPaper } from "@/features/tests/queries";
import { SCREENS } from "@/features/mock/types";
import { getPrompts } from "@/features/prompts/queries";
import { secondsAllowed, writingSeconds } from "@/features/tests/timing";

/** Starts the clock. A second call finds it running and changes nothing. */
export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const own = await ownAttempt(params);
  if ("response" in own) return own.response;
  const { attempt, userId } = own;
  const sent = z.object({ screen: z.enum(SCREENS) }).safeParse(await request.json().catch(() => null));

  const seconds =
    attempt.paper === "writing"
      ? writingSeconds(attempt.mode, (await getPrompts(getDb(), attempt.prompts ?? [])).map((prompt) => prompt.part))
      : secondsAllowed(
          attempt.paper,
          attempt.mode,
          await getPaper(getDb(), attempt),
        );
  await getDb()
    .update(attempts)
    .set({
      startedAt: sql`now()`,
      screen: sent.success ? sent.data.screen : null,
      deadlineAt: seconds === null ? null : sql`now() + make_interval(secs => ${seconds})`,
    })
    .where(and(eq(attempts.id, attempt.id), isNull(attempts.startedAt)));
  return Response.json(attemptState((await getAttempt(userId, attempt.id))!));
}
