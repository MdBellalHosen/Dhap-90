import { getDb } from "@/db";
import { recordings } from "@/db/schema";
import { getPrompts } from "@/features/prompts/queries";
import { questionText, stepsFor } from "@/features/prompts/steps";
import { readSound } from "@/features/scoring/sound";
import { ownAttempt } from "@/features/tests/api";

/** Keeps one spoken answer. Sending it again replaces it. */
export async function PUT(request: Request, { params }: { params: Promise<{ id: string; no: string }> }) {
  const own = await ownAttempt(params);
  if ("response" in own) return own.response;
  const { attempt, userId } = own;
  if (attempt.paper !== "speaking" || attempt.submittedAt) return Response.json({ error: "closed" }, { status: 400 });

  const no = Number((await params).no);
  const step = stepsFor(await getPrompts(getDb(), attempt.prompts ?? []), attempt.parts).find((one) => one.no === no);
  if (!step) return Response.json({ error: "bad_request" }, { status: 400 });
  const read = await readSound(request);
  if ("response" in read) return read.response;

  const row = { ...read.sound, part: step.part, question: questionText(step), transcript: null };
  await getDb()
    .insert(recordings)
    .values({ ...row, userId, attemptId: attempt.id, no })
    .onConflictDoUpdate({ target: [recordings.attemptId, recordings.no], set: row });
  return Response.json({ saved: true });
}
