import "server-only";

import { asc, eq } from "drizzle-orm";

import { getDb } from "@/db";
import { pushDevices } from "@/db/schema";

/** The devices that get reminders, oldest first. */
export const getDevices = (userId: number) =>
  getDb()
    .select({ id: pushDevices.id, endpoint: pushDevices.endpoint, name: pushDevices.name })
    .from(pushDevices)
    .where(eq(pushDevices.userId, userId))
    .orderBy(asc(pushDevices.id));
