import "server-only";

import { eq } from "drizzle-orm";
import { generateVAPIDKeys, sendNotification, WebPushError } from "web-push";

import { getDb } from "@/db";
import { appKeys, pushDevices } from "@/db/schema";

import type { Message } from "./message";

type Keys = { publicKey: string; privateKey: string };
const NAME = "push";

/** The pair that signs every message. Made once, on the first use, and kept: a new pair would silence all devices. */
export async function pushKeys(): Promise<Keys> {
  const db = getDb();
  const read = async () => (await db.select().from(appKeys).where(eq(appKeys.name, NAME)))[0]?.value as Keys | undefined;
  const known = await read();
  if (known) return known;
  await db.insert(appKeys).values({ name: NAME, value: generateVAPIDKeys() }).onConflictDoNothing();
  return (await read())!;
}

/** The services want to know who sends, in case something goes wrong. */
const SENDER = "https://github.com/MdBellalHosen/Dhap-90";

/** The learner may have moved on by then. */
const KEEP_SECONDS = 3 * 3600;

type Device = Pick<typeof pushDevices.$inferSelect, "id" | "endpoint" | "p256dh" | "auth">;
export type Sent = "sent" | "gone" | "failed";

/** Sends one message to one device. A device that no longer wants them is forgotten. */
export async function push(device: Device, message: Message): Promise<Sent> {
  const { publicKey, privateKey } = await pushKeys();
  try {
    await sendNotification(
      { endpoint: device.endpoint, keys: { p256dh: device.p256dh, auth: device.auth } },
      JSON.stringify(message),
      {
        vapidDetails: { subject: SENDER, publicKey, privateKey },
        TTL: KEEP_SECONDS,
        urgency: "high",
        topic: message.tag,
        timeout: 10_000,
      },
    );
    return "sent";
  } catch (error) {
    const status = error instanceof WebPushError ? error.statusCode : 0;
    if (status === 404 || status === 410) {
      await getDb().delete(pushDevices).where(eq(pushDevices.id, device.id));
      return "gone";
    }
    console.error(`A reminder was not sent: ${status || (error instanceof Error ? error.message : "unknown")}`);
    return "failed";
  }
}
