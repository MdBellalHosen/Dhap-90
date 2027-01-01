import "server-only";

import { and, eq, gt, isNotNull, isNull, or, sql } from "drizzle-orm";

import { getDb } from "@/db";
import { attempts, changeLog } from "@/db/schema";
import { AiError } from "@/features/ai/ask";
import type { User } from "@/lib/auth/session";

import { CHANGES, type Change, type ChangeName, Refused } from "./changes";
import type { ChatAction } from "./types";

/* Carries out what the assistant asked for, writes it down, and takes it back again. */

type Outcome = { action: ChatAction; report: string };

const failed = (name: string, why: string): Outcome => ({
  action: { name, label: { en: why, bn: why }, state: "failed" },
  report: `${name} failed: ${why}`,
});

async function commit(user: User, name: ChangeName, apply: (tx: Parameters<Parameters<ReturnType<typeof getDb>["transaction"]>[0]>[0]) => Promise<Change>) {
  return getDb().transaction(async (tx) => {
    const change = await apply(tx);
    const [row] = await tx
      .insert(changeLog)
      .values({ userId: user.id, action: name, label: change.label, before: change.before, after: change.after })
      .returning({ id: changeLog.id });
    return { change, id: row!.id };
  });
}

/** Direct actions happen at once. The others only get ready, and wait for the learner. */
export async function runChange(user: User, name: ChangeName, raw: unknown): Promise<Outcome> {
  const action = CHANGES[name];
  const args = action.args.safeParse(raw);
  if (!args.success) {
    return failed(name, args.error.issues.slice(0, 4).map((issue) => `${issue.path.join(".") || "args"}: ${issue.message}`).join("; "));
  }
  try {
    if (action.kind === "direct") {
      const { change, id } = await commit(user, name, (tx) => action.apply(tx, user, args.data as never));
      return {
        action: { name, label: change.label, state: "done", change: id, ...(change.href ? { href: change.href } : {}) },
        report: `${name} done: ${change.label.en}`,
      };
    }
    const draft = await action.draft(user, args.data as never);
    return {
      action: { name, label: draft.label, state: "waiting", args: draft.payload, preview: draft.preview },
      report: `${name} is ready and waits for the learner to press Save: ${draft.label.en}`,
    };
  } catch (error) {
    if (error instanceof Refused) return failed(name, error.message);
    if (error instanceof AiError) return failed(name, "The AI service could not write it now. Try again in a few minutes.");
    console.error(`Chat action ${name} failed:`, error);
    return failed(name, "Something went wrong, and nothing was changed.");
  }
}

/** Saves an action that was waiting. */
export async function saveWaiting(user: User, action: ChatAction): Promise<ChatAction> {
  const entry = CHANGES[action.name as ChangeName];
  if (!entry || entry.kind === "direct") return action;
  const payload = entry.payload.safeParse(action.args);
  if (!payload.success) return failed(action.name, "It can no longer be saved.").action;
  try {
    const { change, id } = await commit(user, action.name as ChangeName, (tx) => entry.apply(tx, user, payload.data as never));
    return { name: action.name, label: change.label, state: "saved", change: id, ...(change.href ? { href: change.href } : {}) };
  } catch (error) {
    if (!(error instanceof Refused)) console.error(`Saving ${action.name} failed:`, error);
    return failed(action.name, error instanceof Refused ? error.message : "It was not saved.").action;
  }
}

/** Puts back what was there before. Only once. */
export async function undoChange(user: User, id: number): Promise<boolean> {
  return getDb().transaction(async (tx) => {
    const [row] = await tx
      .update(changeLog)
      .set({ undoneAt: new Date() })
      .where(and(eq(changeLog.id, id), eq(changeLog.userId, user.id), isNull(changeLog.undoneAt)))
      .returning();
    const entry = row && CHANGES[row.action as ChangeName];
    if (!entry) return false;
    await entry.undo(tx, user, row.before as never, row.after as never);
    return true;
  });
}

/** PRD 8.3: no help while a test is running. */
export async function isInTest(userId: number): Promise<boolean> {
  const [row] = await getDb()
    .select({ id: attempts.id })
    .from(attempts)
    .where(
      and(
        eq(attempts.userId, userId),
        eq(attempts.mode, "test"),
        isNull(attempts.submittedAt),
        isNotNull(attempts.startedAt),
        or(
          gt(attempts.deadlineAt, sql`now()`),
          // An interview has no clock of its own.
          and(isNull(attempts.deadlineAt), gt(attempts.startedAt, sql`now() - interval '30 minutes'`)),
        ),
      ),
    )
    .limit(1);
  return row !== undefined;
}
