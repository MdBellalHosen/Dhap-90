import { describe, expect, it } from "vitest";

import { studyTotals } from "@/features/plan/totals";
import type { PlanTask } from "@/features/plan/types";
import type { Reason } from "@/features/tests/marking";
import { byType, nextSteps } from "@/features/tests/result/items";
import type { QuestionType } from "@/features/tests/types";

const item = (type: QuestionType, reason: Reason | null = null) => ({ type, correct: reason === null, reason });
const many = (n: number, type: QuestionType, reason: Reason | null = null) => Array.from({ length: n }, () => item(type, reason));

describe("the result page", () => {
  it("puts the weakest question type first", () => {
    const scores = byType([...many(4, "tfng"), ...many(3, "headings", "wrong"), item("headings")]);
    expect(scores.map((score) => [score.type, score.right, score.total])).toEqual([
      ["headings", 1, 4],
      ["tfng", 4, 4],
    ]);
  });

  it("gives at most three steps, careless marks first", () => {
    const steps = nextSteps(
      [...many(3, "notes", "spelling"), ...many(4, "mcq", "blank"), ...many(4, "headings", "wrong"), ...many(9, "tfng")],
      "reading",
      "2027-01-01",
    );
    expect(steps).toHaveLength(3);
    expect(steps[0]!.text.en).toMatch(/3 marks/);
    expect(steps[1]!.text.en).toMatch(/4 were/);
    expect(steps[2]!.href).toBe("/mistakes");
  });

  it("has nothing to add to a perfect paper", () => {
    expect(nextSteps(many(40, "notes"), "listening", "2027-01-01")).toEqual([]);
  });
});

describe("study totals", () => {
  const task: PlanTask = {
    key: "reading",
    skill: "reading",
    title: { en: "Read", bn: "পড়া" },
    minutes: 60,
    shortMinutes: 30,
    required: true,
  };
  const day = (date: string, done: boolean) => ({ date, done, tasks: [task], tasksDone: done ? ["reading"] : [] });
  const plan = [day("2027-01-01", true), day("2027-01-02", false), day("2027-01-03", true), day("2027-01-04", false), day("2027-01-05", false)];

  it("counts the finished days, and those of the last seven", () => {
    expect(studyTotals(plan, "2027-01-04", false)).toEqual({ days: 2, week: 2, minutes: 120 });
    expect(studyTotals(plan, "2027-01-05", true)).toEqual({ days: 2, week: 2, minutes: 60 });
    expect(studyTotals([], "2027-01-05", true)).toEqual({ days: 0, week: 0, minutes: 0 });
  });
});
