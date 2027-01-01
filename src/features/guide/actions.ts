"use server";

import { GUIDE } from "@content/guide/exam-day";
import { eq } from "drizzle-orm";
import { refresh } from "next/cache";
import { z } from "zod";

import { getDb } from "@/db";
import { users } from "@/db/schema";
import { requireUser } from "@/lib/auth/session";

const KNOWN = new Set(GUIDE.flatMap((step) => step.items.map((item) => `${step.id}/${item.id}`)));
const input = z.object({ key: z.string().refine((key) => KNOWN.has(key)), done: z.boolean() });

/** Ticks one line of the exam-day list, or takes the tick away. */
export async function setReady(key: string, done: boolean): Promise<void> {
  const user = await requireUser();
  const change = input.parse({ key, done });
  await getDb().transaction(async (tx) => {
    // Two quick ticks must not undo each other.
    const [row] = await tx.select({ settings: users.settings }).from(users).where(eq(users.id, user.id)).for("update");
    const others = (row?.settings.ready ?? []).filter((one) => one !== change.key);
    await tx
      .update(users)
      .set({ settings: { ...row?.settings, ready: change.done ? [...others, change.key] : others } })
      .where(eq(users.id, user.id));
  });
  refresh();
}
