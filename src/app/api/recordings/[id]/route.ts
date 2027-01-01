import { and, eq } from "drizzle-orm";

import { getDb } from "@/db";
import { recordings } from "@/db/schema";
import { getUser } from "@/lib/auth/session";

/** One recording, for its owner. Safari only plays sound that it can ask for in pieces. */
export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const user = await getUser();
  if (!user) return Response.json({ error: "signed_out" }, { status: 401 });
  const id = Number((await params).id);
  const [row] =
    Number.isInteger(id) && id > 0 && id < 2_147_483_647
      ? await getDb()
          .select({ data: recordings.data, mime: recordings.mime })
          .from(recordings)
          .where(and(eq(recordings.id, id), eq(recordings.userId, user.id)))
      : [];
  if (!row?.data) return Response.json({ error: "not_found" }, { status: 404 });

  const size = row.data.length;
  const headers: Record<string, string> = {
    "content-type": row.mime,
    "accept-ranges": "bytes",
    "cache-control": "private, max-age=3600",
    "content-disposition": "inline",
  };
  const range = /^bytes=(\d*)-(\d*)$/.exec(request.headers.get("range") ?? "");
  if (!range || (range[1] === "" && range[2] === "")) {
    return new Response(new Uint8Array(row.data), { headers: { ...headers, "content-length": String(size) } });
  }
  const from = range[1] === "" ? Math.max(0, size - Number(range[2])) : Number(range[1]);
  const to = range[1] === "" || range[2] === "" ? size - 1 : Math.min(size - 1, Number(range[2]));
  if (from > to) return new Response(null, { status: 416, headers: { "content-range": `bytes */${size}` } });
  return new Response(new Uint8Array(row.data.subarray(from, to + 1)), {
    status: 206,
    headers: { ...headers, "content-range": `bytes ${from}-${to}/${size}`, "content-length": String(to - from + 1) },
  });
}
