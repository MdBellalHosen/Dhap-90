"use server";

import { and, eq } from "drizzle-orm";
import { refresh } from "next/cache";
import { z } from "zod";

import { getDb } from "@/db";
import { chatMessages } from "@/db/schema";
import { requireUser } from "@/lib/auth/session";

import { saveWaiting, undoChange } from "./run";
import type { ChatAction } from "./types";

const decision = z.object({
  messageId: z.number().int().positive(),
  index: z.number().int().min(0).max(30),
  what: z.enum(["save", "drop", "undo"]),
});

/** Save, drop or undo one action under a message. Returns how it looks now. */
export async function decide(messageId: number, index: number, what: "save" | "drop" | "undo"): Promise<Omit<ChatAction, "args"> | null> {
  const user = await requireUser();
  const input = decision.parse({ messageId, index, what });
  const db = getDb();
  const mine = and(eq(chatMessages.id, input.messageId), eq(chatMessages.userId, user.id));
  const [message] = await db.select().from(chatMessages).where(mine);
  const action = message?.actions[input.index];
  if (!message || !action) return null;

  let next = action;
  if (input.what === "undo") {
    if (action.change === undefined) return null;
    // Undone from the list of changes already: the button only has to catch up.
    await undoChange(user, action.change);
    next = { ...action, state: "undone" };
  } else if (action.state === "waiting") {
    next = input.what === "save" ? await saveWaiting(user, action) : { ...action, state: "dropped" };
  }
  if (next !== action) {
    await db
      .update(chatMessages)
      .set({ actions: message.actions.map((one, i) => (i === input.index ? next : one)) })
      .where(mine);
    refresh();
  }
  const { args: _args, ...shown } = next;
  void _args;
  return shown;
}

/** From the list of changes. The message in the chat shows it as well. */
export async function undoFromList(form: FormData): Promise<void> {
  const user = await requireUser();
  const id = z.coerce.number().int().positive().parse(form.get("id"));
  if (!(await undoChange(user, id))) return;
  const db = getDb();
  const messages = await db.select().from(chatMessages).where(eq(chatMessages.userId, user.id));
  const message = messages.find((one) => one.actions.some((action) => action.change === id));
  if (message) {
    await db
      .update(chatMessages)
      .set({ actions: message.actions.map((one) => (one.change === id ? { ...one, state: "undone" as const } : one)) })
      .where(eq(chatMessages.id, message.id));
  }
  refresh();
}

export async function clearChat(): Promise<void> {
  const user = await requireUser();
  await getDb().delete(chatMessages).where(eq(chatMessages.userId, user.id));
}
