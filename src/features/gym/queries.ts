import "server-only";

import { and, desc, eq, isNotNull } from "drizzle-orm";

import { getDb } from "@/db";
import { mistakes, questionGroups, questions, testSections } from "@/db/schema";
import { questionText } from "@/features/tests/gaps";

import type { EarItem } from "./ear";

const MOST = 8;

/** The newest wrong answers from Listening, each with the seconds in which the answer was said. */
export async function getLostMoments(userId: number): Promise<EarItem[]> {
  const rows = await getDb()
    .select({ mistake: mistakes, question: questions, group: questionGroups, section: testSections })
    .from(mistakes)
    .innerJoin(questions, eq(questions.id, mistakes.questionId))
    .innerJoin(questionGroups, eq(questionGroups.id, questions.groupId))
    .innerJoin(testSections, eq(testSections.id, questionGroups.sectionId))
    .where(and(eq(mistakes.userId, userId), eq(testSections.skill, "listening"), isNotNull(testSections.audio)))
    .orderBy(desc(mistakes.createdAt), desc(mistakes.id))
    .limit(40);

  return rows
    .flatMap(({ mistake, question, group, section }): EarItem[] => {
      const { audio, script, starts, audioSeconds } = section;
      if (!audio || !script || !starts) return [];
      const line = script.findIndex((item) => item.kind === "line" && item.en.includes(question.evidence));
      const spoken = script[line];
      const from = starts[line];
      if (spoken?.kind !== "line" || from === null || from === undefined) return [];
      const at = spoken.en.indexOf(question.evidence);
      const after = starts.slice(line + 1).find((start) => start !== null);
      // The next line can follow a long silence, so the length of this one sets a limit too.
      const longest = from + spoken.en.split(" ").length / 1.8 + 1.5;
      const options = question.options ?? group.options;
      const chosen = options?.find((option) => option.key === question.accepted[0]);
      return [
        {
          id: mistake.id,
          question: questionText({ ...group, questions: [question] } as Parameters<typeof questionText>[0], question.number),
          value: options?.find((option) => option.key === mistake.lastValue)?.text ?? mistake.lastValue,
          answer: chosen?.text || question.accepted[0]!,
          before: spoken.en.slice(0, at).trim(),
          key: question.evidence,
          after: spoken.en.slice(at + question.evidence.length).trim(),
          audio,
          from,
          to: Math.min(after ?? audioSeconds ?? longest, longest),
        },
      ];
    })
    .slice(0, MOST);
}
