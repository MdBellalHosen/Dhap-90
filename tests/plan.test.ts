import { describe, expect, it } from "vitest";

import { CURRICULUM, LAST_DAY, MODULES } from "@/features/plan/curriculum";
import {
  canCatchUp,
  isDayDone,
  moveRemaining,
  type Progress,
  situationOn,
} from "@/features/plan/schedule";
import type { PlanTask } from "@/features/plan/types";
import { addDays, daysBetween, isDateString, todayIn } from "@/lib/dates";

describe("curriculum", () => {
  const lessons = CURRICULUM.filter((day) => day.kind === "lesson");

  it("has 90 days: 72 lessons, 12 tests and 6 last days", () => {
    expect(CURRICULUM.map((day) => day.dayNo)).toEqual(Array.from({ length: LAST_DAY }, (_, i) => i + 1));
    expect(lessons).toHaveLength(72);
    const tests = CURRICULUM.filter((day) => day.kind === "weekly_test" || day.kind === "full_mock");
    expect(tests.map((day) => day.dayNo)).toEqual(Array.from({ length: 12 }, (_, i) => (i + 1) * 7));
    expect(CURRICULUM.filter((day) => day.kind === "full_mock").map((day) => day.dayNo)).toEqual([28, 56, 84]);
    expect(CURRICULUM.at(-1)?.kind).toBe("final_mock");
  });

  it("teaches a different grammar topic in every lesson", () => {
    const topics = lessons.map((day) => day.tasks.find((task) => task.key === "grammar")?.title.en);
    expect(new Set(topics).size).toBe(72);
  });

  it("keeps task keys unique within a day, because progress is stored by key", () => {
    for (const day of CURRICULUM) {
      expect(new Set(day.tasks.map((task) => task.key)).size).toBe(day.tasks.length);
    }
  });

  it("adds up to 3 hours on a full day and 90 minutes on a short one", () => {
    for (const day of lessons.slice(1)) {
      expect(day.tasks.reduce((sum, task) => sum + task.minutes, 0)).toBe(180);
      expect(day.tasks.reduce((sum, task) => sum + task.shortMinutes, 0)).toBe(90);
    }
  });

  it("has every text in both languages", () => {
    const texts = [
      ...MODULES.flatMap((module) => [module.title, module.exit]),
      ...CURRICULUM.flatMap((day) => [day.title, ...day.tasks.map((task) => task.title)]),
    ];
    for (const text of texts) {
      expect(text.en.trim()).not.toBe("");
      expect(text.en).not.toMatch(/[\u0980-\u09ff]/);
      expect(text.bn.trim()).not.toBe("");
    }
  });
});

describe("moving through the plan", () => {
  const plan = (done: number[], start = "2027-01-01", length = 5): Progress[] =>
    Array.from({ length }, (_, i) => ({ dayNo: i + 1, date: addDays(start, i), done: done.includes(i + 1) }));

  it("finishes a day when the required tasks are ticked", () => {
    const task = (key: string, required: boolean): PlanTask => ({
      key,
      required,
      skill: "grammar",
      title: { en: key, bn: key },
      minutes: 10,
      shortMinutes: 5,
    });
    const tasks = [task("a", true), task("b", false), task("c", true)];
    expect(isDayDone(tasks, ["a", "b"])).toBe(false);
    expect(isDayDone(tasks, ["a", "c"])).toBe(true);
  });

  it("shows today's day", () => {
    expect(situationOn(plan([1]), "2027-01-02")).toEqual({ kind: "today", today: [2] });
  });

  it("notices missed days, and offers two at once only for one missed day", () => {
    const one = situationOn(plan([1]), "2027-01-03");
    expect(one).toEqual({ kind: "missed", missed: [2], today: [3] });
    expect(canCatchUp(one)).toBe(true);

    const two = situationOn(plan([1]), "2027-01-04");
    expect(two).toEqual({ kind: "missed", missed: [2, 3], today: [4] });
    expect(canCatchUp(two)).toBe(false);
  });

  it("still notices missed days after the last date has passed", () => {
    expect(situationOn(plan([1, 2, 3, 4]), "2027-02-01")).toEqual({ kind: "missed", missed: [5], today: [] });
  });

  it("waits before the plan starts and during a break", () => {
    expect(situationOn(plan([]), "2026-12-30")).toEqual({ kind: "waiting", next: 1, date: "2027-01-01" });
  });

  it("knows when everything is finished", () => {
    expect(situationOn(plan([1, 2, 3, 4, 5]), "2027-01-06")).toEqual({ kind: "finished" });
  });

  it("moves unfinished days in order, leaving finished ones alone", () => {
    const moves = moveRemaining(plan([1, 3]), "2027-01-10");
    expect(moves).toEqual([
      { dayNo: 2, date: "2027-01-10" },
      { dayNo: 4, date: "2027-01-11" },
      { dayNo: 5, date: "2027-01-12" },
    ]);
  });
});

describe("dates", () => {
  it("starts a new day at midnight in Dhaka", () => {
    expect(todayIn("Asia/Dhaka", new Date("2027-01-01T17:59:00Z"))).toBe("2027-01-01");
    expect(todayIn("Asia/Dhaka", new Date("2027-01-01T18:00:00Z"))).toBe("2027-01-02");
  });

  it("counts across months and leap years", () => {
    expect(addDays("2028-02-28", 1)).toBe("2028-02-29");
    expect(daysBetween("2027-01-01", "2027-03-31")).toBe(89);
  });

  it("refuses dates that do not exist", () => {
    expect(isDateString("2027-02-29")).toBe(false);
    expect(isDateString("2027-2-9")).toBe(false);
    expect(isDateString("2028-02-29")).toBe(true);
  });
});
