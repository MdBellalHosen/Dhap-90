import { ownAttempt } from "@/features/tests/api";
import { finishAttempt, inputFor } from "@/features/tests/finish";

/** Hands the test in and marks it. Safe to send again when the connection drops. */
export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const own = await ownAttempt(params);
  if ("response" in own) return own.response;
  const progress = inputFor(own.attempt.paper).safeParse(await request.json().catch(() => null));
  if (!progress.success) return Response.json({ error: "bad_request" }, { status: 400 });

  await finishAttempt(own.userId, own.attempt.id, progress.data);
  return Response.json({ submitted: true });
}
