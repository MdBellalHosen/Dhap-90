import type { questionGroups, questions, testSections } from "@/db/schema";

import type { Test } from "./types";

type Timings = Record<string, { seconds: number; starts: (number | null)[] }>;

/** Tests as rows for the database. Used by the seed, and for tests made in the chat. */
export function testRows(tests: Test[], timings: Timings = {}) {
  const sectionRows: (typeof testSections.$inferInsert)[] = [];
  const groupRows: (typeof questionGroups.$inferInsert)[] = [];
  const questionRows: (typeof questions.$inferInsert)[] = [];

  for (const test of tests) {
    for (const [i, section] of test.sections.entries()) {
      const sectionId = `${test.id}/${section.skill}-${section.partNo}`;
      const listening = section.skill === "listening" ? section : null;
      const timing = listening ? timings[listening.audio] : undefined;
      if (listening && !timing) throw new Error(`${listening.audio} has no recording. Run npm run audio:make`);
      sectionRows.push({
        id: sectionId,
        testId: test.id,
        position: i,
        skill: section.skill,
        partNo: section.partNo,
        title: section.title,
        passage: section.skill === "reading" ? section.passage : null,
        audio: listening?.audio ?? null,
        audioSeconds: timing?.seconds ?? null,
        speakers: listening
          ? Object.fromEntries(Object.entries(listening.speakers).map(([key, speaker]) => [key, speaker.name]))
          : null,
        script: listening?.script ?? null,
        starts: timing?.starts ?? null,
      });
      for (const [j, group] of section.groups.entries()) {
        const groupId = `${sectionId}/${j + 1}`;
        groupRows.push({
          id: groupId,
          sectionId,
          position: j,
          type: group.type,
          instruction: group.instruction,
          wordLimit: group.limit ?? null,
          title: group.title ?? null,
          layout: group.layout,
          options: group.options ?? null,
        });
        for (const question of group.questions) {
          questionRows.push({
            id: `${test.id}/${section.skill}-${question.number}`,
            groupId,
            number: question.number,
            prompt: question.prompt ?? null,
            options: question.options ?? null,
            accepted: question.accepted,
            evidence: question.evidence,
            explain: question.explain,
          });
        }
      }
    }
  }
  return { sectionRows, groupRows, questionRows };
}
