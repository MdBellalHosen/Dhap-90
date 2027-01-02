import { and, eq } from "drizzle-orm";

import { getDb } from "@/db";
import { pushDevices } from "@/db/schema";
import { deviceInput, deviceName } from "@/features/reminders/device";
import { getUser } from "@/lib/auth/session";
import { getLang } from "@/lib/prefs";

/** Remembers a browser that may show reminders. The service worker calls it too, when its address changes. */
export async function PUT(request: Request) {
  const user = await getUser();
  if (!user) return Response.json({ error: "signed_out" }, { status: 401 });
  const input = deviceInput.safeParse(await request.json().catch(() => null));
  if (!input.success) return Response.json({ error: "bad_request" }, { status: 400 });
  const { endpoint, keys, old } = input.data;
  const row = {
    userId: user.id,
    ...keys,
    name: deviceName(request.headers.get("user-agent") ?? ""),
    lang: await getLang(),
  };
  await getDb().transaction(async (tx) => {
    if (old && old !== endpoint) {
      await tx.delete(pushDevices).where(and(eq(pushDevices.userId, user.id), eq(pushDevices.endpoint, old)));
    }
    await tx.insert(pushDevices).values({ endpoint, ...row }).onConflictDoUpdate({ target: pushDevices.endpoint, set: row });
  });
  return Response.json({ saved: true });
}
