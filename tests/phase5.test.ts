import { GUIDE, OFFICIAL } from "@content/guide/exam-day";
import { RESOURCES } from "@content/guide/resources";
import { TESTS } from "@content/index";
import { COLLOCATIONS } from "@content/labs/collocations";
import { LETTER_SETS, PHRASES, TONES } from "@content/labs/letters";
import { PARAPHRASE } from "@content/labs/paraphrase";
import { TYPING } from "@content/labs/typing";
import { LESSONS } from "@content/lessons";
import { PROMPTS } from "@content/prompts";
import { describe, expect, it } from "vitest";

import { backupAge, backupName, isBackup, summaryOf } from "@/features/backup/file";
import { challengeOf, type Pool, daysOfWeek } from "@/features/challenge/challenge";
import { compareTyped, plainSigns, wordsPerMinute } from "@/features/labs/typing";
import { markExercise } from "@/features/lessons/marking";
import { CURRICULUM } from "@/features/plan/curriculum";
import { taskPlace } from "@/features/plan/places";
import { questionOf } from "@/features/prompts/types";
import { writingInstructions } from "@/features/scoring/instructions";
import { limitWriting } from "@/features/scoring/rules";
import type { Criterion } from "@/features/scoring/types";
import { isShown, lastOf, mockBand, nextPaper, versionOf } from "@/features/tests/mock";
import { testRows } from "@/features/tests/rows";
import { addDays } from "@/lib/dates";

describe("General Training", () => {
  const listening = { skill: "listening", exam: null };
  const reading = { skill: "reading", exam: null };
  const general = { skill: "reading", exam: "general" as const };
  const both = { id: "full-1", writingGeneral: ["gt1-x"], sections: [listening, reading, general] };
  const old = { id: "weekly-5", writingGeneral: [], sections: [listening, reading] };

  it("is used for Reading and Writing where a test has it, and never for the other two papers", () => {
    expect(["listening", "reading", "writing", "speaking"].map((paper) => versionOf(both, paper, "general"))).toEqual([
      "academic",
      "general",
      "general",
      "academic",
    ]);
    expect(versionOf(both, "reading", "academic")).toBe("academic");
    expect(versionOf(old, "reading", "general")).toBe("academic");
  });
  it("shows each learner one version of a Reading paper", () => {
    expect(both.sections.filter((one) => isShown(both, one, "general"))).toEqual([listening, general]);
    expect(both.sections.filter((one) => isShown(both, one, "academic"))).toEqual([listening, reading]);
    expect(old.sections.filter((one) => isShown(old, one, "general"))).toEqual([listening, reading]);
  });
  it("keeps the results of the two versions apart", () => {
    const sitting = (paper: "listening" | "reading" | "writing" | "speaking", band: number, exam: "academic" | "general" = "academic") => ({
      testId: "full-1",
      paper,
      mode: "test" as const,
      parts: null,
      band,
      exam,
    });
    const done = [sitting("listening", 7), sitting("reading", 8), sitting("writing", 6), sitting("speaking", 7)];
    expect(mockBand(done, { test: both, exam: "academic" })).toBe(7);
    expect(mockBand(done, { test: both, exam: "general" })).toBeNull();
    expect(nextPaper(done, { test: both, exam: "general" })).toBe("reading");
    expect(lastOf([sitting("reading", 5, "general"), ...done], { test: both, exam: "general" }, "reading")?.band).toBe(5);
  });
  it("gives the questions of both versions their own ids", () => {
    const ids = testRows(
      TESTS.filter((test) => test.general?.sections).map((test) => ({ ...test, sections: test.sections.filter((one) => one.skill === "reading") })),
    ).questionRows.map((row) => row.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(ids).toContain("full-2/general-28");
  });
  it("has a version of every full test in the plan", () => {
    const full = TESTS.filter((test) => test.kind === "full" && test.general?.sections?.length);
    expect(full.map((test) => test.id)).toEqual(["full-1", "full-2", "full-3", "full-4"]);
    for (const test of full) {
      expect(test.general?.sections?.flatMap((one) => one.groups.flatMap((group) => group.questions.map((q) => q.number)))).toEqual(
        Array.from({ length: 40 }, (_, i) => i + 1),
      );
      const [task1, task2] = test.general!.writing!;
      expect(task1).toMatch(/^gt1-/);
      expect(task2).toBe(test.writing![1]);
    }
  });
  it("has a lesson or a page for every letter in the plan", () => {
    const days = CURRICULUM.flatMap((day) => day.tasks.filter((task) => task.general).map((task) => ({ day, task })));
    expect(days).toHaveLength(10);
    for (const { day, task } of days) {
      const lesson = LESSONS.find((one) => one.exam === "general" && one.dayNo === day.dayNo && one.slot === task.key);
      if (day.dayNo === 81) expect(taskPlace(day, task, [])?.href).toBe("/writing");
      else expect(lesson?.title, `Day ${day.dayNo}`).toEqual(task.general);
    }
  });
  it("shows the three points of a letter as part of the question", () => {
    const letter = PROMPTS.find((one) => one.id === "gt1-hotel-noise")!;
    if (letter.body.kind !== "writing") throw new Error("Not a writing task");
    const question = questionOf(letter.body);
    for (const point of letter.body.letter!.points) expect(question).toContain(point);
  });
});

describe("the score of a letter", () => {
  const criteria: Criterion[] = (["task", "coherence", "lexical", "grammar"] as const).map((key) => ({
    key,
    band: 7,
    evidence: [],
    why: { en: "", bn: "" },
    next: { en: "", bn: "" },
  }));
  const facts = { part: 1 as const, words: 170, onTopic: "yes" as const, overview: "not_needed" as const };
  const task = (points: ("covered" | "thin" | "missing")[], more = {}) => limitWriting(criteria, { ...facts, points, ...more }).criteria.map((one) => one.band);

  it("depends on the three points and not on an overview", () => {
    expect(task(["covered", "covered", "covered"])).toEqual([7, 7, 7, 7]);
    expect(task(["covered", "thin", "covered"])).toEqual([5, 7, 7, 7]);
    expect(task(["missing", "thin", "covered"])).toEqual([4, 7, 7, 7]);
  });
  it("never lifts a lower limit", () => {
    expect(task(["missing", "covered", "covered"], { onTopic: "no" })).toEqual([2, 2, 2, 2]);
    expect(task(["missing", "missing", "missing"], { words: 12 })).toEqual([1, 1, 1, 1]);
  });
  it("asks the AI about tone, and not about a chart", () => {
    const text = writingInstructions(1, true);
    expect(text).toMatch(/tone/i);
    expect(text).not.toMatch(/"overview"/);
    expect(writingInstructions(1)).toMatch(/"overview"/);
  });
});

describe("typing", () => {
  it("counts right and wrong letters as far as the learner has come", () => {
    expect(compareTyped("the cat", "the")).toEqual({ right: 3, wrong: 0, done: false });
    expect(compareTyped("the cat", "tha cat")).toEqual({ right: 6, wrong: 1, done: true });
  });
  it("counts five right letters as a word", () => {
    expect(wordsPerMinute(100, 60)).toBe(20);
    expect(wordsPerMinute(100, 30)).toBe(40);
    expect(wordsPerMinute(10, 0)).toBe(120);
  });
  it("takes curly quotes for straight ones", () => {
    expect(plainSigns("It’s “right” – now")).toBe("It's \"right\" - now");
  });
  it("has texts that can be typed on any keyboard", () => {
    for (const { text } of TYPING) expect(text).toMatch(/^[ -~]+$/);
  });
});

describe("the daily challenge", () => {
  const lessons = LESSONS.filter((lesson) => lesson.kind === "grammar");
  const pool: Pool = {
    grammar: lessons.flatMap((lesson) => lesson.exercises),
    slips: lessons.flatMap((lesson) => lesson.slips),
    collocations: COLLOCATIONS.flatMap((topic) => topic.items),
    paraphrase: PARAPHRASE,
  };
  it("has the same five questions all day, and others the next day", () => {
    const today = challengeOf("2027-01-02", pool);
    expect(today.map((one) => one.no)).toEqual([1, 2, 3, 4, 5]);
    expect(challengeOf("2027-01-02", pool)).toEqual(today);
    expect(challengeOf("2027-01-03", pool).map((one) => one.prompt)).not.toEqual(today.map((one) => one.prompt));
  });
  it("never needs a recording, and always has a right answer", () => {
    for (let i = 0; i < 200; i++) {
      for (const one of challengeOf(addDays("2027-01-01", i), pool)) {
        expect(one.say).toBeUndefined();
        expect(markExercise(one, one.accepted[0]!).correct).toBe(true);
      }
    }
  });
  it("does not repeat itself soon", () => {
    const seen = Array.from({ length: 30 }, (_, i) => challengeOf(addDays("2027-01-01", i), pool)[0]!.prompt);
    expect(new Set(seen).size).toBeGreaterThan(25);
  });
  it("counts the days of the last seven, and a day off costs one day only", () => {
    const days = ["2027-01-01", "2026-12-31", "2026-12-30", "2026-12-26", "2026-12-25"];
    expect(daysOfWeek(days, "2027-01-01")).toBe(4);
    expect(daysOfWeek(days, "2027-01-03")).toBe(3);
    expect(daysOfWeek([...days, "2027-01-01"], "2027-01-01")).toBe(4);
    expect(daysOfWeek([], "2027-01-03")).toBe(0);
  });
});

describe("a backup", () => {
  const file = {
    app: "dhap-90",
    format: 1,
    made: "2027-01-02T01:00:00.000Z",
    tables: {
      planDays: [{ completedAt: "2027-01-01T00:00:00Z" }, { completedAt: null }],
      attempts: [{ submittedAt: null }, { submittedAt: "2027-01-01T00:00:00Z" }],
      submissions: [{}],
    },
  };
  it("is recognised, and nothing else is", () => {
    expect(isBackup(file)).toBe(true);
    expect(isBackup(null)).toBe(false);
    expect(isBackup({ ...file, app: "other" })).toBe(false);
    expect(isBackup({ ...file, made: "yesterday" })).toBe(false);
    expect(isBackup({ ...file, tables: { words: "all" } })).toBe(false);
    expect(isBackup({ ...file, tables: { words: [1] } })).toBe(false);
  });
  it("says what is in it", () => {
    if (!isBackup(file)) throw new Error("Not a backup");
    expect(summaryOf(file)).toEqual({ made: file.made, days: 1, tests: 1, essays: 1, words: 0 });
    expect(backupName("2027-01-02")).toBe("dhap-90-backup-2027-01-02.json");
  });
  it("is asked for once a month", () => {
    expect(backupAge(undefined, undefined, "2027-01-02")).toBeNull();
    expect(backupAge(undefined, "2026-12-20", "2027-01-02")).toBeNull();
    expect(backupAge(undefined, "2026-12-01", "2027-01-02")).toBe(32);
    expect(backupAge("2026-12-20", "2026-09-01", "2027-01-02")).toBeNull();
    expect(backupAge("2026-12-03", "2026-09-01", "2027-01-02")).toBe(30);
  });
});

describe("letters, guide and links", () => {
  const bangla = /[\u0980-\u09ff]/;
  it("marks its own answers as right", () => {
    for (const set of LETTER_SETS) {
      for (const one of set.exercises) {
        for (const answer of one.accepted) expect(markExercise(one, answer).correct, one.prompt).toBe(true);
        expect(one.explain.bn, one.prompt).toMatch(bangla);
      }
    }
  });
  it("has three tones, and every phrase in all of them", () => {
    expect(TONES.map((tone) => tone.form)).toEqual(["formal", "semi_formal", "personal"]);
    for (const group of PHRASES) for (const line of group.lines) expect(new Set(line).size).toBe(3);
  });
  it("has an id of its own for every line of the exam-day list", () => {
    const ids = GUIDE.flatMap((step) => step.items.map((item) => `${step.id}/${item.id}`));
    expect(new Set(ids).size).toBe(ids.length);
    for (const step of GUIDE) for (const item of step.items) expect(item.text.bn).toMatch(bangla);
  });
  it("only links to secure pages", () => {
    for (const link of [...OFFICIAL, ...RESOURCES.flatMap((group) => group.links)]) expect(link.href).toMatch(/^https:\/\//);
  });
  it("leads the checklist of Day 89 to the exam-day page", () => {
    const day = CURRICULUM.find((one) => one.tasks.some((task) => task.key === "checklist"))!;
    expect(taskPlace(day, day.tasks.find((task) => task.key === "checklist")!, [])?.href).toBe("/exam-day");
  });
});
