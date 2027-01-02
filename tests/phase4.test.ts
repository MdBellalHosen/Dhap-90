import { describe, expect, it } from "vitest";

import { PARAPHRASE } from "@content/labs/paraphrase";
import { BANGLA } from "@content/labs/bangla";
import { IDEAS } from "@content/labs/ideas";
import { SHADOWING } from "@content/labs/shadowing";
import { SOUNDS, STRESS } from "@content/labs/sounds";
import { TESTS } from "@content/index";
import { LESSONS } from "@content/lessons/index";
import { PROMPTS } from "@content/prompts/index";

import { voiceIn } from "@/components/use-recorder";
import { lessonShape, testShape, toLesson, toTest } from "@/features/chat/author-shapes";
import { checkOverview } from "@/features/labs/overview";
import { checkLesson } from "@/features/lessons/check";
import { markExercise } from "@/features/lessons/marking";
import { CURRICULUM } from "@/features/plan/curriculum";
import { taskPlace } from "@/features/plan/places";
import { checkPrompt } from "@/features/prompts/check";
import { ticksFor } from "@/features/prompts/charts";
import { describeChart } from "@/features/prompts/describe";
import { isWholeInterview, questionText, stepsFor } from "@/features/prompts/steps";
import { TOPICS } from "@/features/prompts/types";
import { compareTexts, placesOf } from "@/features/scoring/marks";
import { checkTest } from "@/features/tests/check";
import { lastOf, mockBand, nextPaper } from "@/features/tests/mock";
import { writingSeconds } from "@/features/tests/timing";

const prompt = (id: string) => PROMPTS.find((one) => one.id === id)!;

describe("the plan and what is in the app", () => {
  it("has all four papers for every test day from Day 14 on", () => {
    const full = { "full-1": 28, "full-2": 56, "full-3": 84, "full-4": 90 } as Record<string, number>;
    // Full Tests 5 to 8 are extra: no day of the plan asks for them.
    const complete = TESTS.filter((test) => !/^full-[5-8]$/.test(test.id)).filter((test) => {
      const count = (skill: string) =>
        test.sections.filter((one) => one.skill === skill).flatMap((one) => one.groups.flatMap((group) => group.questions)).length;
      const [listening, reading] = test.kind === "full" ? [40, 40] : [20, 13];
      return count("listening") === listening && count("reading") === reading && test.writing?.length && test.speaking?.length;
    })
      .filter((test) => test.kind !== "short")
      .map((test) => full[test.id] ?? Number(test.id.replace("weekly-", "")) * 7);
    expect(complete.sort((a, b) => a - b)).toEqual([14, 21, 28, 35, 42, 49, 56, 63, 70, 77, 84, 90]);
  });

  it("leads every task of every study day to a page", () => {
    for (const day of CURRICULUM) {
      for (const task of day.tasks) {
        expect(taskPlace(day, task, LESSONS), `Day ${day.dayNo}, ${task.key}`).not.toBeNull();
      }
    }
  });

  it("has a lesson for Writing and Speaking up to week 10", () => {
    const without = CURRICULUM.filter((day) => day.kind === "lesson" && day.dayNo > 7 && day.dayNo <= 70)
      .flatMap((day) => day.tasks.filter((task) => task.skill === "writing" || task.skill === "speaking").map((task) => ({ day, task })))
      .filter(({ day, task }) => !LESSONS.some((one) => one.dayNo === day.dayNo && one.slot === task.key));
    expect(without.map(({ day, task }) => `${day.dayNo} ${task.key}`)).toEqual([]);
  });
});

describe("an interview", () => {
  const list = [prompt("s1-home"), prompt("s1-meals"), prompt("s2-teacher")];
  it("asks the parts in order and counts through", () => {
    const steps = stepsFor(list, null);
    expect(steps.map((step) => step.part)).toEqual([1, 1, 1, 1, 1, 1, 1, 1, 2, 3, 3, 3, 3, 3]);
    expect(steps.map((step) => step.no)).toEqual(steps.map((_, i) => i + 1));
    expect(isWholeInterview(steps)).toBe(true);
    expect(questionText(steps[8]!)).toContain("You should say: who the teacher was;");
  });
  it("can be only a talk", () => {
    const steps = stepsFor([prompt("s2-teacher")], [2]);
    expect(steps).toHaveLength(1);
    expect(steps[0]!.most).toBe(120);
    expect(isWholeInterview(steps)).toBe(false);
  });
  it("gives 60 minutes to both writing tasks", () => {
    expect(writingSeconds("test", [1, 2])).toBe(3600);
    expect(writingSeconds("practice", [2])).toBeNull();
  });
});

describe("a full test", () => {
  const full = { test: { id: "full-1", writingGeneral: [], sections: [] }, exam: "academic" as const };
  const sitting = (paper: "listening" | "reading" | "writing" | "speaking", band: number | null, more = {}) => ({
    testId: "full-1",
    paper,
    mode: "test" as const,
    parts: null,
    band,
    ...more,
  });
  it("has an overall band only when all four papers have one", () => {
    const three = [sitting("writing", 7), sitting("reading", 8.5), sitting("listening", 8.5)];
    expect(mockBand(three, full)).toBeNull();
    expect(nextPaper(three, full)).toBe("speaking");
    expect(mockBand([sitting("speaking", 7), ...three], full)).toBe(8);
    expect(mockBand([sitting("speaking", null), ...three], full)).toBeNull();
  });
  it("takes the newest try, and no practice or single part", () => {
    const list = [sitting("speaking", 9, { mode: "practice" }), sitting("speaking", 5, { parts: [2] }), sitting("speaking", 7), sitting("speaking", 6)];
    expect(lastOf(list, full, "speaking")?.band).toBe(7);
  });
});

describe("marks in a text", () => {
  it("finds the place of a correction once, and never two on top of each other", () => {
    const text = "He go home. He go out.";
    expect(placesOf(text, [{ wrong: "he go" }, { wrong: "He go" }, { wrong: "go home" }, { wrong: "missing" }])).toEqual([
      { start: 0, end: 5, no: 1 },
      { start: 12, end: 17, no: 2 },
    ]);
  });
  it("shows what changed between two versions", () => {
    const pieces = compareTexts("The cat sat here.", "The black cat sat there.");
    expect(pieces.filter((piece) => piece.kind !== "gone").map((piece) => piece.text).join("")).toBe("The black cat sat there.");
    expect(pieces.filter((piece) => piece.kind !== "new").map((piece) => piece.text).join("")).toBe("The cat sat here.");
  });
});

describe("silences", () => {
  const talk = (seconds: number) => Array.from({ length: seconds * 20 }, (_, i) => (i % 3 === 0 ? 0.2 : 0.3));
  const quiet = (seconds: number) => Array.from({ length: seconds * 20 }, () => 0.002);
  it("counts only long ones, and not those before or after the speech", () => {
    expect(voiceIn([...quiet(2), ...talk(3), ...quiet(1.5), ...talk(2), ...quiet(0.5), ...talk(2), ...quiet(3)], 20).pauses).toBe(1);
  });
  it("counts nothing when nobody speaks", () => {
    expect(voiceIn(quiet(10), 20).pauses).toBe(0);
    expect(voiceIn([], 20).pauses).toBe(0);
  });
});

describe("Chart Lab", () => {
  const ok = (text: string) => checkOverview(text).map((check) => check.ok);
  it("accepts a clean overview", () => {
    expect(ok("Overall, driving remained the most common choice, while trains and bicycles became more popular between 2005 and 2025.")).toEqual([true, true, true, true, true]);
  });
  it("sees exact numbers and reasons", () => {
    expect(ok("Overall, cars fell to 35% because people like cycling more.")).toEqual([true, false, true, false, true]);
  });
  it("gives every chart a sensible axis", () => {
    expect(ticksFor(52)).toEqual([0, 10, 20, 30, 40, 50, 60]);
    expect(ticksFor(104)).toEqual([0, 20, 40, 60, 80, 100, 120]);
    for (const top of [1, 7, 38, 260, 999]) expect(ticksFor(top).at(-1)).toBeGreaterThanOrEqual(top);
  });
  it("describes every picture in words", () => {
    for (const { body } of PROMPTS) {
      if (body.kind === "writing") for (const figure of body.figures) expect(describeChart(figure).length).toBeGreaterThan(60);
    }
    expect(describeChart({ kind: "map", title: "T", plans: [{ name: "Now", items: [{ label: "School", tone: "building", at: [5, 5, 10, 8] }] }] })).toContain("School (building, northwest)");
  });
});

describe("the practice sets", () => {
  it("has writing and speaking tasks without mistakes", () => {
    expect(PROMPTS.flatMap(checkPrompt).filter((problem) => problem.level === "error")).toEqual([]);
  });
  it("marks its own right answers as right", () => {
    for (const exercise of PARAPHRASE.flatMap((set) => set.exercises)) {
      for (const answer of exercise.accepted) expect(markExercise(exercise, answer).correct, exercise.prompt).toBe(true);
    }
    for (const item of BANGLA.flatMap((set) => set.items)) {
      for (const answer of item.accepted) expect(markExercise({ kind: "fix", accepted: item.accepted }, answer).correct).toBe(true);
    }
  });
  it("has whole pairs, talks and ideas", () => {
    for (const set of SOUNDS) expect(new Set(set.pairs.flat()).size).toBe(set.pairs.length * 2);
    for (const word of STRESS) expect(word.parts.join(""), word.word).toBe(word.word);
    for (const talk of SHADOWING) expect(talk.lines).toHaveLength(6);
    for (const idea of IDEAS) {
      expect(TOPICS[idea.topic]).toBeDefined();
      expect([idea.yes.length, idea.no.length, idea.words.length]).toEqual([2, 2, 6]);
    }
  });
});

describe("material written in the chat", () => {
  const why = { why_en: "Because.", why_bn: "কারণ।" };
  const passage = ["The river is long and slow, and boats have used it for many centuries.", "In winter the ice stops them, so the villages wait for spring to come back."];
  const made = testShape.parse({
    title: "A slow river",
    paragraphs: [...passage, "Today most goods travel by road, but a few boats still carry sand and stones."].map((en) => ({ en, bn: "নদীটা লম্বা আর ধীর, বহু শতাব্দী ধরে নৌকা চলে এখানে।" })),
    headings: [],
    extra_headings: [],
    statements: [{ text: "Boats are new on the river.", answer: "FALSE", evidence: "boats have used it for many centuries", ...why }],
    gaps: [{ sentence: "Boats cannot move because of the ___.", answer: "ice", evidence: "In winter the ice stops them", ...why }],
    choices: [{ question: "What do boats carry now?", options: ["fish", "people", "sand and stones", "wood"], answer: 3, evidence: "a few boats still carry sand and stones", ...why }],
  });
  it("becomes a test with its own numbers", () => {
    const test = toTest("own-1", made);
    expect(checkTest(test).filter((problem) => problem.level === "error")).toEqual([]);
    expect(test.sections[0]!.groups.map((group) => group.type)).toEqual(["tfng", "mcq", "sentence"]);
    expect(test.sections[0]!.groups.flatMap((group) => group.questions.map((question) => question.number))).toEqual([1, 2, 3]);
    expect(test.sections[0]!.groups[1]!.questions[0]!.accepted).toEqual(["C"]);
  });
  it("is refused when the evidence is not in the passage", () => {
    const wrong = { ...made, statements: [{ ...made.statements[0]!, evidence: "boats came last year" }] };
    expect(checkTest(toTest("own-1", wrong)).some((problem) => problem.level === "error")).toBe(true);
  });
  it("becomes a lesson that passes the same checks as the others", () => {
    const lesson = toLesson(
      "own-2",
      lessonShape.parse({
        title_en: "Used to",
        title_bn: "Used to-র ব্যবহার",
        ...why,
        points: [],
        exercises: [
          { kind: "choose", question: "I ___ play.", choices: ["use to", "used to"], answers: ["used to"], ...why },
          { kind: "fix", question: "He use to run.", choices: [], answers: ["He used to run."], ...why },
          { kind: "type", question: "She ___ (live) here.", choices: [], answers: ["used to live"], ...why },
        ],
      }),
    );
    expect(checkLesson(lesson).filter((problem) => problem.level === "error")).toEqual([]);
  });
});
