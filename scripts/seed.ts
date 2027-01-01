import "./env";

import { sql } from "drizzle-orm";

import { connect } from "../src/db/connect";
import { lessons, modules } from "../src/db/schema";
import { CURRICULUM, MODULES } from "../src/features/plan/curriculum";
import { seedLearning } from "./seed-learning";
import { seedPrompts } from "./seed-prompts";
import { seedTests } from "./seed-tests";

/* Safe to run again: it refreshes the plan, the tests, the lessons and the words, and never touches progress. */

const { db, pool } = connect();
try {
  const added = await db.transaction(async (tx) => {
    await tx
      .insert(modules)
      .values(
        MODULES.map((m) => ({
          no: m.no,
          titleEn: m.title.en,
          titleBn: m.title.bn,
          exitEn: m.exit.en,
          exitBn: m.exit.bn,
        })),
      )
      .onConflictDoUpdate({
        target: modules.no,
        set: {
          titleEn: sql`excluded.title_en`,
          titleBn: sql`excluded.title_bn`,
          exitEn: sql`excluded.exit_en`,
          exitBn: sql`excluded.exit_bn`,
        },
      });

    await tx
      .insert(lessons)
      .values(
        CURRICULUM.map((day) => ({
          dayNo: day.dayNo,
          kind: day.kind,
          week: day.week,
          moduleNo: day.moduleNo,
          level: day.level,
          titleEn: day.title.en,
          titleBn: day.title.bn,
          tasks: day.tasks,
        })),
      )
      .onConflictDoUpdate({
        target: lessons.dayNo,
        set: {
          kind: sql`excluded.kind`,
          week: sql`excluded.week`,
          moduleNo: sql`excluded.module_no`,
          level: sql`excluded.level`,
          titleEn: sql`excluded.title_en`,
          titleBn: sql`excluded.title_bn`,
          tasks: sql`excluded.tasks`,
        },
      });
    return [await seedTests(tx), await seedPrompts(tx), await seedLearning(tx)].join(", ");
  });
  console.log(`Added ${MODULES.length} modules and ${CURRICULUM.length} days, and ${added}.`);
} finally {
  await pool.end();
}
