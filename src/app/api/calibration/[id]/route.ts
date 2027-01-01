import { and, eq } from "drizzle-orm";

import { getDb } from "@/db";
import { calibrationEssays } from "@/db/schema";
import { AiError } from "@/features/ai/ask";
import { toHalfBand } from "@/features/tests/bands";
import { judgeWriting } from "@/features/scoring/score";
import { getUser } from "@/lib/auth/session";

export const maxDuration = 300;

/** Scores one essay with a known band, as if the learner had written it. */
export async function POST(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const user = await getUser();
  if (!user) return Response.json({ error: "signed_out" }, { status: 401 });
  const id = Number((await params).id);
  if (!Number.isInteger(id) || id < 1 || id > 2_147_483_647) return Response.json({ error: "not_found" }, { status: 404 });
  const own = and(eq(calibrationEssays.id, id), eq(calibrationEssays.userId, user.id));
  const [essay] = await getDb().select().from(calibrationEssays).where(own);
  if (!essay) return Response.json({ error: "not_found" }, { status: 404 });
  try {
    const score = await judgeWriting("calibration", { part: essay.part, question: essay.question, figures: [], text: essay.text });
    await getDb()
      .update(calibrationEssays)
      .set({ given: toHalfBand(score.average ?? 1), model: score.model, rules: score.rules })
      .where(own);
    return Response.json({ done: true });
  } catch (error) {
    if (!(error instanceof AiError)) throw error;
    return Response.json({ error: error.reason }, { status: 503 });
  }
}
