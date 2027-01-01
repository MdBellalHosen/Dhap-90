import type { Text } from "@/lib/i18n";

import { gapNumbers, layoutTexts } from "./gaps";
import { canonical, countWords, isWritten, markGroup, variants } from "./marking";
import type { QuestionGroup, Test, TestSection } from "./types";

/* Finds mistakes in the tests before a learner does. */

export type Problem = { level: "error" | "warning"; where: string; text: string };

/** Question types each part of a full test usually has (PRD 5.7). */
const BLUEPRINT: Record<string, { questions: number; usual: QuestionGroup["type"][] }> = {
  "listening 1": { questions: 10, usual: ["notes", "table", "form"] },
  "listening 2": { questions: 10, usual: ["mcq", "matching", "map", "mcq_multi"] },
  "listening 3": { questions: 10, usual: ["mcq", "matching", "mcq_multi", "flow_chart"] },
  "listening 4": { questions: 10, usual: ["notes", "sentence", "table", "summary"] },
  "reading 1": { questions: 13, usual: ["tfng", "notes", "table", "flow_chart", "sentence", "diagram", "short_answer"] },
  "reading 2": {
    questions: 13,
    usual: ["match_info", "headings", "summary", "mcq_multi", "features", "sentence", "endings"],
  },
  "general reading 1": { questions: 14, usual: ["match_info", "tfng", "short_answer", "headings", "features"] },
  "general reading 2": { questions: 13, usual: ["sentence", "notes", "table", "flow_chart", "summary", "tfng", "headings"] },
  "general reading 3": {
    questions: 13,
    usual: ["match_info", "headings", "summary", "mcq_multi", "mcq", "features", "sentence", "endings", "summary_bank"],
  },
  "reading 3": { questions: 14, usual: ["mcq", "ynng", "summary_bank", "endings", "match_info", "features", "headings"] },
};

const TFNG = ["TRUE", "FALSE", "NOT GIVEN"];
const YNNG = ["YES", "NO", "NOT GIVEN"];

export function wordCount(section: TestSection): number {
  if (section.skill !== "reading") return 0;
  return section.passage.reduce((sum, paragraph) => sum + paragraph.en.split(/\s+/).filter(Boolean).length, 0);
}

/** The separate pieces of text an answer may come from: paragraphs or spoken lines. */
export function sourceTexts(section: TestSection): string[] {
  if (section.skill === "reading") return section.passage.map((paragraph) => paragraph.en);
  if (section.skill === "listening") return section.script.flatMap((item) => (item.kind === "line" ? [item.en] : []));
  return [];
}

export function checkTest(test: Test): Problem[] {
  const problems: Problem[] = [];
  const report = (level: Problem["level"], where: string, text: string) =>
    problems.push({ level, where: `${test.id}, ${where}`, text });

  const both = (where: string, name: string, text: Text) => {
    if (!text.en.trim()) report("error", where, `${name} has no English`);
    if (!/[\u0980-\u09ff]/.test(text.bn) && text.bn !== text.en) report("error", where, `${name} has no Bangla`);
    if (!text.bn.trim()) report("error", where, `${name} has no Bangla`);
  };

  both("title", "The title", test.title);

  const numbersBySkill = new Map<string, number[]>();
  const general = test.general?.sections ?? [];
  for (const [index, section] of [...test.sections, ...general].entries()) {
    const version = index < test.sections.length ? section.skill : "general reading";
    const part = `${version} ${section.partNo}`;
    const sources = sourceTexts(section);
    const spoken = sources.map(canonical);

    if (section.skill === "reading") {
      for (const [i, paragraph] of section.passage.entries()) {
        both(`${part}, paragraph ${paragraph.label ?? i + 1}`, "The paragraph", paragraph);
      }
    }
    if (section.skill === "listening") {
      for (const [i, item] of section.script.entries()) {
        if (item.kind !== "line") continue;
        both(`${part}, line ${i}`, "The line", item);
        if (!(item.speaker in section.speakers)) report("error", `${part}, line ${i}`, `No speaker "${item.speaker}"`);
      }
    }

    for (const group of section.groups) {
      const where = `${part}, ${group.type}`;
      both(where, "The instruction", group.instruction);
      const numbers = group.questions.map((question) => question.number);
      const key = test.kind === "placement" ? "all" : version;
      numbersBySkill.set(key, [...(numbersBySkill.get(key) ?? []), ...numbers]);

      const gaps = gapNumbers(group.layout);
      if (group.layout.kind !== "list" && String(gaps) !== String(numbers)) {
        report("error", where, `The gaps are ${gaps.join(", ")} but the questions are ${numbers.join(", ")}`);
      }
      if (/\{\D/.test(layoutTexts(group.layout).join(" "))) report("error", where, "A gap is not a number");

      for (const question of group.questions) {
        const at = `${part}, question ${question.number}`;
        both(at, "The explanation", question.explain);
        if (group.type === "mcq_multi" ? !group.title : group.layout.kind === "list" && !question.prompt) {
          report("error", at, "No question text");
        }
        if (question.accepted.length === 0) report("error", at, "No right answer");

        // The right answers must pass the marking they will be judged by.
        for (const answer of question.accepted.flatMap(variants)) {
          const mark = markGroup(group, { [question.number]: answer }).get(question.number);
          if (!mark?.correct) report("error", at, `"${answer}" is listed as right but is marked wrong`);
        }

        if (isWritten(group.type)) {
          if (!group.limit) report("error", at, "No word limit");
          for (const answer of question.accepted.flatMap(variants)) {
            const count = countWords(answer);
            if (group.limit && (count.words > group.limit.words || (count.numbers > 0 && !group.limit.number && count.words > 0))) {
              // Dates such as "16 March" are one word and one number.
              report("error", at, `"${answer}" is longer than the limit`);
            }
          }
          const heard = question.accepted
            .flatMap(variants)
            .map(canonical)
            .some((answer) => spoken.some((text) => ` ${text} `.includes(` ${answer} `)));
          if (!heard) report("warning", at, `"${question.accepted[0]}" is not written that way in the source. Check it by hand`);
        } else {
          const choices =
            group.type === "tfng"
              ? TFNG
              : group.type === "ynng"
                ? YNNG
                : (question.options ?? group.options ?? []).map((option) => option.key);
          if (choices.length === 0) report("error", at, "No choices");
          for (const answer of question.accepted) {
            if (!choices.includes(answer)) report("error", at, `"${answer}" is not one of the choices`);
          }
        }

        if (section.skill !== "language") {
          const found = sources.filter((text) => text.includes(question.evidence)).length;
          if (!question.evidence || found === 0) report("error", at, "The evidence is not in the source");
          if (question.evidence && found > 1) report("error", at, "The evidence is in the source more than once");
        }
      }
    }

    if (test.kind === "full") {
      const plan = BLUEPRINT[part];
      const count = section.groups.reduce((sum, group) => sum + group.questions.length, 0);
      if (!plan) report("error", part, "There is no such part");
      else {
        if (count !== plan.questions) report("error", part, `${count} questions, expected ${plan.questions}`);
        for (const group of section.groups) {
          if (!plan.usual.includes(group.type)) report("warning", part, `${group.type} is unusual here`);
        }
      }
    }
  }

  for (const [skill, numbers] of numbersBySkill) {
    const expected = numbers.map((_, i) => i + 1);
    if (String(numbers) !== String(expected)) report("error", skill, `The numbers are not in order: ${numbers.join(" ")}`);
    if (test.kind === "full" && numbers.length !== 40) report("error", skill, `${numbers.length} questions, expected 40`);
  }

  if (test.kind === "full") {
    const words = test.sections.reduce((sum, section) => sum + wordCount(section), 0);
    if (words < 2150 || words > 2750) report("error", "reading", `${words} words, expected 2,150 to 2,750`);
    const shorter = general.reduce((sum, section) => sum + wordCount(section), 0);
    if (general.length > 0 && (shorter < 1700 || shorter > 2500)) {
      report("error", "general reading", `${shorter} words, expected 1,700 to 2,500`);
    }
  }
  return problems;
}
