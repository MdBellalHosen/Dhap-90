import { getDb } from "@/db";
import { recordings } from "@/db/schema";
import { getLesson } from "@/features/lessons/queries";
import { readSound } from "@/features/scoring/sound";
import { getUser } from "@/lib/auth/session";

/** The spoken task of a lesson. Only the last one is kept. */
export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const user = await getUser();
  if (!user) return Response.json({ error: "signed_out" }, { status: 401 });
  const lesson = await getLesson((await params).id);
  if (lesson?.task?.mode !== "speak") return Response.json({ error: "not_found" }, { status: 404 });
  const read = await readSound(request);
  if ("response" in read) return read.response;

  const row = { ...read.sound, question: lesson.task.prompt.en, transcript: null, createdAt: new Date() };
  await getDb()
    .insert(recordings)
    .values({ ...row, userId: user.id, lessonId: lesson.id, no: 1, part: 0 })
    .onConflictDoUpdate({ target: [recordings.userId, recordings.lessonId], set: row });
  return Response.json({ saved: true });
}
