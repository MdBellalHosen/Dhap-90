import { COLUMNS, writeCsv } from "@/features/words/csv";
import { getOwnWords } from "@/features/words/queries";
import { getUser } from "@/lib/auth/session";

/** The learner's own words as a file for a spreadsheet. */
export async function GET(): Promise<Response> {
  const user = await getUser();
  if (!user) return Response.json({ error: "sign in" }, { status: 401 });
  const words = await getOwnWords(user.id);
  const rows = words.map((word) => [word.en, word.bn, word.pos, word.meaning, word.example, word.exampleBn]);
  return new Response(writeCsv([COLUMNS, ...rows]), {
    headers: {
      "content-type": "text/csv; charset=utf-8",
      "content-disposition": 'attachment; filename="dhap-90-words.csv"',
      "cache-control": "no-store",
    },
  });
}
