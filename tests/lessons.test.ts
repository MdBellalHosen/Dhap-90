import { describe, expect, it } from "vitest";

import { checkLesson } from "@/features/lessons/check";
import { isPassed, markExercise } from "@/features/lessons/marking";
import { checkWords } from "@/features/words/check";
import { findWord, formsOf } from "@/features/words/forms";

import { COLLOCATIONS } from "../content/labs/collocations";
import { DICTATION, NUMBERS } from "../content/labs/listen";
import { exercises } from "../content/lessons/format";
import { LESSONS } from "../content/lessons/index";
import { WORDS } from "../content/words/index";

const fix = (right: string, value: string) => markExercise({ kind: "fix", accepted: [right] }, value).correct;

describe("marking a lesson", () => {
  it("accepts short and long forms, capitals and a missing full stop", () => {
    expect(fix("I am not late.", "I'm not late")).toBe(true);
    expect(fix("She does not know.", "she doesn't know.")).toBe(true);
    expect(fix("It is raining.", "It's raining.")).toBe(true);
    expect(fix("It has been raining.", "It's been raining.")).toBe(true);
    expect(fix("I would have come.", "I'd have come")).toBe(true);
    expect(fix("We cannot go.", "We can't go.")).toBe(true);
    expect(fix("They will not come.", "They won’t come.")).toBe(true);
  });

  it("still sees the mistake", () => {
    expect(fix("She drinks tea.", "She drink tea.")).toBe(false);
    expect(fix("He is a doctor.", "He a doctor.")).toBe(false);
    expect(fix("My father's car is red.", "My father is car is red.")).toBe(false);
  });

  it("says when a typed word is only badly spelt", () => {
    expect(markExercise({ kind: "type", accepted: ["beautiful"] }, "beautifull").reason).toBe("spelling");
    expect(markExercise({ kind: "choose", accepted: ["a"] }, "b").reason).toBe("wrong");
    expect(markExercise({ kind: "choose", accepted: ["a"] }, "").reason).toBe("blank");
  });

  it("passes at 80%", () => {
    expect([isPassed(8, 10), isPassed(7, 10), isPassed(0, 0)]).toEqual([true, false, true]);
  });
});

describe("the short form for exercises", () => {
  it("reads all four kinds", () => {
    const [choose, type, again, listen] = exercises(`
He ___ tea. | drinks / drink / drinking | s | স
He ___ (drink) tea. | =drinks;is drinking | s | স
* He drink tea. | =He drinks tea. | s | স
@My name is Rafi. >> Name: ___ | =Rafi | s | স`);
    expect(choose).toMatchObject({ no: 1, kind: "choose", accepted: ["drinks"] });
    expect([...choose!.options].sort()).toEqual(["drink", "drinking", "drinks"]);
    expect(type).toMatchObject({ kind: "type", accepted: ["drinks", "is drinking"] });
    expect(again).toMatchObject({ kind: "fix", prompt: "He drink tea." });
    expect(listen).toMatchObject({ say: "My name is Rafi.", prompt: "Name: ___" });
  });

  it("does not always put the right answer first", () => {
    const first = LESSONS.flatMap((lesson) => lesson.exercises)
      .filter((exercise) => exercise.kind === "choose" && exercise.options.length === 3)
      .map((exercise) => exercise.options.indexOf(exercise.accepted[0]!));
    for (const place of [0, 1, 2]) {
      const share = first.filter((one) => one === place).length / first.length;
      expect(share).toBeGreaterThan(0.2);
      expect(share).toBeLessThan(0.48);
    }
  });
});

describe("finding a word in a sentence", () => {
  it("knows its other forms", () => {
    expect(findWord("She studied law.", "study")).toEqual({ start: 4, end: 11 });
    expect(findWord("They stopped.", "stop")).toEqual({ start: 5, end: 12 });
    expect(findWord("He looked after us.", "look after")).toEqual({ start: 3, end: 15 });
    expect(findWord("We went home.", "go")).toEqual({ start: 3, end: 7 });
    expect(formsOf("make")).toContain("making");
  });
  it("does not find it inside another word", () => {
    expect(findWord("The party was in Parton.", "part")).toBeNull();
  });
});

describe("everything to learn", () => {
  it.each(LESSONS.map((lesson) => [lesson.id, lesson] as const))("%s has no errors", (_, lesson) => {
    expect(checkLesson(lesson).filter((problem) => problem.level === "error")).toEqual([]);
  });

  it("has twenty good words for each day", () => expect(checkWords(WORDS, 20)).toEqual([]));

  it("can make a gap in every collocation", () => {
    for (const item of COLLOCATIONS.flatMap((topic) => topic.items)) {
      expect(findWord(item.example, item.gap), item.text).not.toBeNull();
      expect(item.wrong).not.toContain(item.gap);
    }
  });

  it("has an answer and a tip for every recording in the labs", () => {
    for (const item of [...DICTATION, ...NUMBERS].flatMap((set) => set.items)) {
      expect(item.accepted.every(Boolean), item.say).toBe(true);
      expect(item.bn, item.say).not.toBe("");
    }
  });
});
