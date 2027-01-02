"use server";

import { eq } from "drizzle-orm";
import { refresh } from "next/cache";
import { z } from "zod";

import { getDb } from "@/db";
import { users } from "@/db/schema";
import type { FormState } from "@/features/plan/actions";
import { requireUser } from "@/lib/auth/session";
import { appToday } from "@/lib/dates";

import { getCodes } from "./queries";
import type { Check } from "./state";

const input = z.object({ id: z.string().min(1).max(80), by: z.string().trim().min(2).max(80) });

async function change(user: number, id: string, check: Check | null) {
  await getDb().transaction(async (tx) => {
    const [row] = await tx.select({ settings: users.settings }).from(users).where(eq(users.id, user)).for("update");
    const others = { ...row?.settings.checked };
    delete others[id];
    await tx
      .update(users)
      .set({ settings: { ...row?.settings, checked: check ? { ...others, [id]: check } : others } })
      .where(eq(users.id, user));
  });
}

/** Notes that a person has solved the test and compared the answers. */
export async function markChecked(_previous: FormState, form: FormData): Promise<FormState> {
  const user = await requireUser();
  const found = input.safeParse(Object.fromEntries(form));
  if (!found.success) return { error: { en: "Write the name of the person who checked it.", bn: "যিনি মিলিয়েছেন তাঁর নাম লিখুন।" } };
  const { id, by } = found.data;
  const code = (await getCodes()).get(id);
  if (!code) return { error: { en: "This test is no longer there.", bn: "এই test-টা আর নেই।" } };
  await change(user.id, id, { by, on: appToday(), code });
  refresh();
  return {};
}

export async function unmarkChecked(form: FormData): Promise<void> {
  const user = await requireUser();
  await change(user.id, z.string().min(1).max(80).parse(form.get("id")), null);
  refresh();
}
