import { scoreSubmission } from "@/features/scoring/score";
import { getUser } from "@/lib/auth/session";

/** Listening to a whole interview can take a minute or two. */
export const maxDuration = 300;

export async function POST(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const user = await getUser();
  if (!user) return Response.json({ error: "signed_out" }, { status: 401 });
  const id = Number((await params).id);
  if (!Number.isInteger(id) || id < 1 || id > 2_147_483_647) return Response.json({ error: "not_found" }, { status: 404 });
  const state = await scoreSubmission(user.id, id);
  return Response.json({ state }, { status: state === "missing" ? 404 : 200 });
}
