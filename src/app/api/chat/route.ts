import { z } from "zod";

import { aiReady } from "@/features/ai/routes";
import { answerMessage, getMessages } from "@/features/chat/answer";
import { isInTest } from "@/features/chat/run";
import { getUser } from "@/lib/auth/session";
import { getLang } from "@/lib/prefs";

/** The assistant may read, act and write a lesson in one answer. */
export const maxDuration = 300;

const input = z.object({
  text: z.string().trim().min(1).max(4000),
  page: z.string().max(200).regex(/^\//).catch("/"),
  about: z
    .object({ kind: z.enum(["question", "exercise"]), id: z.string().min(1).max(80), answer: z.string().max(300).optional() })
    .optional(),
});

async function state(userId: number) {
  return { ready: aiReady(), testing: await isInTest(userId), messages: await getMessages(userId) };
}
export type ChatState = Awaited<ReturnType<typeof state>>;

export async function GET() {
  const user = await getUser();
  if (!user) return Response.json({ error: "signed_out" }, { status: 401 });
  return Response.json(await state(user.id));
}

export async function POST(request: Request) {
  const user = await getUser();
  if (!user) return Response.json({ error: "signed_out" }, { status: 401 });
  const message = input.safeParse(await request.json().catch(() => null));
  if (!message.success) return Response.json({ error: "bad_request" }, { status: 400 });
  if (await isInTest(user.id)) return Response.json(await state(user.id));
  await answerMessage(user, await getLang(), message.data);
  return Response.json(await state(user.id));
}
