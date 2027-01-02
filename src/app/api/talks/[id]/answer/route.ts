import { z } from "zod";

import { readSound } from "@/features/scoring/sound";
import { answerTurn, type Said } from "@/features/talk/talk";
import { getUser } from "@/lib/auth/session";

/** The examiner waits for the newest answer, hears it, and asks on. */
export const maxDuration = 300;

const written = z.object({ text: z.string().trim().min(1).max(4000) });

export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const user = await getUser();
  if (!user) return Response.json({ error: "signed_out" }, { status: 401 });
  const no = Number(new URL(request.url).searchParams.get("no"));
  if (!Number.isInteger(no) || no < 1) return Response.json({ error: "bad_request" }, { status: 400 });

  let said: Said;
  if (request.headers.get("content-type")?.startsWith("application/json")) {
    const input = written.safeParse(await request.json().catch(() => null));
    if (!input.success) return Response.json({ error: "bad_request" }, { status: 400 });
    said = input.data;
  } else {
    const read = await readSound(request);
    if ("response" in read) return read.response;
    said = { sound: read.sound };
  }

  const step = await answerTurn(user.id, Number((await params).id), no, said);
  return Response.json(step, { status: step.state === "missing" ? 404 : 200 });
}
