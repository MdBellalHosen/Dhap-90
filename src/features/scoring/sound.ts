import "server-only";

import { z } from "zod";

/** Under the 4.5 MB that Vercel lets through. At 32 kbit/s that is more than 15 minutes. */
const MOST_BYTES = 4_200_000;

const headers = z.object({
  mime: z.string().regex(/^audio\/[\w.+-]+(;.*)?$/i).max(80),
  seconds: z.coerce.number().min(0).max(900),
  pauses: z.coerce.number().int().min(0).max(500).catch(0),
});

/** Reads a recording from the body of a request, or says why not. */
export async function readSound(
  request: Request,
): Promise<{ sound: { mime: string; seconds: number; pauses: number; size: number; data: Buffer } } | { response: Response }> {
  const head = headers.safeParse({
    mime: request.headers.get("content-type"),
    seconds: request.headers.get("x-seconds"),
    pauses: request.headers.get("x-pauses") ?? 0,
  });
  const no = (error: string, status: number) => ({ response: Response.json({ error }, { status }) });
  if (!head.success) return no("bad_request", 400);
  if (Number(request.headers.get("content-length") ?? 0) > MOST_BYTES) return no("too_big", 413);
  const data = Buffer.from(await request.arrayBuffer());
  if (data.length === 0) return no("bad_request", 400);
  if (data.length > MOST_BYTES) return no("too_big", 413);
  return { sound: { ...head.data, size: data.length, data } };
}
