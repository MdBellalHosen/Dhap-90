import { advise } from "@/features/mock/advise";
import { getUser } from "@/lib/auth/session";

export const maxDuration = 180;

export async function POST(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const user = await getUser();
  if (!user) return Response.json({ error: "signed_out" }, { status: 401 });
  const result = await advise(user.id, Number((await params).id), user.settings.targetBand);
  return Response.json(result, { status: result.state === "missing" ? 404 : 200 });
}
