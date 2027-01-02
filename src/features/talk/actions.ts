"use server";

import { and, eq, isNotNull } from "drizzle-orm";
import { redirect } from "next/navigation";
import { z } from "zod";

import { getDb } from "@/db";
import { talks } from "@/db/schema";
import { getBank } from "@/features/prompts/queries";
import { requireUser } from "@/lib/auth/session";

import { endTalk, getTalks, startWith } from "./talk";
import { LENGTHS } from "./types";

const input = z.object({
  /** Empty: a theme that was used the least. */
  prompt: z.string().max(60),
  wanted: z.coerce.number().refine((value) => LENGTHS.some((one) => one === value)),
});

export async function startTalk(form: FormData): Promise<void> {
  const user = await requireUser();
  const { prompt, wanted } = input.parse({ prompt: form.get("prompt") ?? "", wanted: form.get("wanted") ?? LENGTHS[0] });
  let chosen = prompt;
  if (!chosen) {
    const [bank, before] = await Promise.all([getBank("speaking"), getTalks(user.id, 200)]);
    const times = (id: string) => before.filter((talk) => talk.promptId === id).length;
    chosen = bank
      .map((one) => ({ id: one.id, rank: times(one.id) + Math.random() }))
      .sort((a, b) => a.rank - b.rank)[0]?.id ?? "";
  }
  const id = await startWith(user.id, chosen, wanted);
  redirect(id === null ? "/talk" : `/talk/${id}`);
}

const talkId = z.coerce.number().int().min(1).max(2_147_483_647);

/** "End here": what has been said so far is kept and gets its feedback. */
export async function stopTalk(form: FormData): Promise<void> {
  const user = await requireUser();
  const id = talkId.parse(form.get("id"));
  redirect((await endTalk(user.id, id)) === "ended" ? `/talk/${id}` : "/talk");
}

export async function deleteTalk(form: FormData): Promise<void> {
  const user = await requireUser();
  const id = talkId.parse(form.get("id"));
  await getDb()
    .delete(talks)
    .where(and(eq(talks.id, id), eq(talks.userId, user.id), isNotNull(talks.finishedAt)));
  redirect("/talk");
}
