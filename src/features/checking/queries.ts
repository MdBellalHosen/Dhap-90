import "server-only";

import { and, eq, isNull, ne, sql } from "drizzle-orm";

import { getDb } from "@/db";
import { tests } from "@/db/schema";
import { getPaper } from "@/features/tests/queries";

/**
 * A short code for the words, questions and right answers of every test. When one of them changes, the code
 * changes, and an older check no longer counts.
 */
export async function getCodes(): Promise<Map<string, string>> {
  const { rows } = await getDb().execute<{ test_id: string; code: string }>(sql`
    with parts as (
      select g.section_id, string_agg(
        concat_ws('|', q.number, q.prompt, q.options::text, q.accepted::text, g.type, g.layout::text, g.options::text),
        ' ' order by g.position, q.number) as asked
      from question_groups g join questions q on q.group_id = g.id
      group by g.section_id
    )
    select s.test_id, md5(string_agg(md5(concat_ws('|', p.asked, s.passage::text, s.script::text)), '' order by s.position)) as code
    from test_sections s join parts p on p.section_id = s.id
    group by s.test_id`);
  return new Map(rows.map((row) => [row.test_id, row.code]));
}

/** Everything of one test on one sheet, with the answers. */
export async function getSheet(id: string) {
  const db = getDb();
  const [test] = await db.select().from(tests).where(and(eq(tests.id, id), isNull(tests.archivedAt), ne(tests.kind, "bank")));
  if (!test) return null;
  const sections = await getPaper(db, { testId: id, paper: "drill", exam: "academic", parts: null });
  const general = await getPaper(db, { testId: id, paper: "reading", exam: "general", parts: null });
  // Section 3 of General Training is a passage of the Academic paper, and stands on the sheet already.
  const known = new Set(sections.map((section) => section.title));
  const more = general.filter((section) => !known.has(section.title));
  if (sections.length === 0) return null;
  return { id: test.id, title: { en: test.titleEn, bn: test.titleBn }, sections: [...sections, ...more] };
}
