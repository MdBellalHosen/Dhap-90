import { promisify } from "node:util";
import { gunzip } from "node:zlib";

import { backupName, FORMAT, isBackup } from "@/features/backup/file";
import { makeBackup } from "@/features/backup/make";
import { restoreBackup } from "@/features/backup/restore";
import { getUser } from "@/lib/auth/session";
import { appToday } from "@/lib/dates";

export const maxDuration = 120;

/** The whole progress of the learner as one JSON file. */
export async function GET() {
  const user = await getUser();
  if (!user) return Response.json({ error: "signed_out" }, { status: 401 });
  const pieces = (await makeBackup(user.id))[Symbol.iterator]();
  const encoder = new TextEncoder();
  const body = new ReadableStream<Uint8Array>({
    pull(controller) {
      let text = "";
      while (text.length < 65_536) {
        const next = pieces.next();
        if (next.done) {
          if (text) controller.enqueue(encoder.encode(text));
          return controller.close();
        }
        text += next.value;
      }
      controller.enqueue(encoder.encode(text));
    },
  });
  return new Response(body, {
    headers: {
      "content-type": "application/json; charset=utf-8",
      "content-disposition": `attachment; filename="${backupName(appToday())}"`,
      "cache-control": "no-store",
    },
  });
}

/** Far more than 90 days of work can be, and far less than a function can hold. */
const MOST = 80_000_000;

/** Puts a backup back. The browser sends it compressed, because a request may not be larger than 4.5 MB. */
export async function POST(request: Request) {
  const user = await getUser();
  if (!user) return Response.json({ error: "signed_out" }, { status: 401 });
  if (request.headers.get("content-type") !== "application/gzip") return Response.json({ error: "not_a_backup" }, { status: 415 });

  let content: unknown;
  try {
    const bytes = await promisify(gunzip)(Buffer.from(await request.arrayBuffer()), { maxOutputLength: MOST });
    content = JSON.parse(bytes.toString("utf8"));
  } catch {
    return Response.json({ error: "not_a_backup" }, { status: 400 });
  }
  if (!isBackup(content)) return Response.json({ error: "not_a_backup" }, { status: 400 });
  if (content.format > FORMAT) return Response.json({ error: "too_new" }, { status: 400 });

  try {
    return Response.json(await restoreBackup(user.id, content));
  } catch (error) {
    console.error("The backup was not restored, and nothing changed:", error);
    return Response.json({ error: "not_restored" }, { status: 422 });
  }
}
