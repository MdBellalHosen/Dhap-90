"use server";

import { and, eq, sql } from "drizzle-orm";
import { refresh } from "next/cache";
import { z } from "zod";

import { getDb } from "@/db";
import { pushDevices, users } from "@/db/schema";
import { requireUser } from "@/lib/auth/session";
import { getLang } from "@/lib/prefs";

import { TEST_MESSAGE } from "./message";
import { push, type Sent } from "./push";
import { HOURS } from "./times";

const hour = z.coerce.number().refine((value) => HOURS.includes(value));
const times = z.object({ first: hour, second: z.union([z.literal("none"), hour]) });

/** Saves when to remind. The second time may be empty. */
export async function saveTimes(input: z.input<typeof times>): Promise<void> {
  const user = await requireUser();
  const { first, second } = times.parse(input);
  const remindAt = [...new Set(second === "none" ? [first] : [first, second])].sort((a, b) => a - b);
  await getDb()
    .update(users)
    .set({ settings: sql`${users.settings} || ${JSON.stringify({ remindAt })}::jsonb` })
    .where(eq(users.id, user.id));
  refresh();
}

export async function forgetDevice(endpoint: string): Promise<void> {
  const user = await requireUser();
  await getDb()
    .delete(pushDevices)
    .where(and(eq(pushDevices.userId, user.id), eq(pushDevices.endpoint, z.string().max(1000).parse(endpoint))));
  refresh();
}

/** One message at once, so the learner sees that it works. */
export async function testDevice(endpoint: string): Promise<Sent> {
  const user = await requireUser();
  const [device] = await getDb()
    .select()
    .from(pushDevices)
    .where(and(eq(pushDevices.userId, user.id), eq(pushDevices.endpoint, z.string().max(1000).parse(endpoint))));
  if (!device) return "gone";
  const sent = await push(device, TEST_MESSAGE(await getLang()));
  if (sent === "gone") refresh();
  return sent;
}
