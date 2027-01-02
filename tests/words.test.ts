import { describe, expect, it } from "vitest";

import { compareWords } from "@/features/labs/compare";
import { nextPlace, taskPlace } from "@/features/plan/places";
import { CURRICULUM } from "@/features/plan/curriculum";
import { readWords, writeCsv } from "@/features/words/csv";
import { gapQuestion, hint, isRight, meaningQuestion, mixer, type QuizWord } from "@/features/words/quiz";
import { afterWord, firstReview } from "@/features/words/schedule";

import { LESSONS } from "../content/lessons/index";
import { WORDS } from "../content/words/index";

const quizWords: QuizWord[] = WORDS.map((word) => ({ ...word, ipa: "", audio: null, clip: null, source: "" }));

describe("when a word comes back", () => {
  it("waits 1, 3, 7, 14, 30 and 60 days", () => {
    let word = firstReview("2027-01-01") as { step: number; dueOn: string | null };
    const dates = [word.dueOn];
    while (word.dueOn) {
      word = afterWord(word.step, true, word.dueOn);
      dates.push(word.dueOn);
    }
    expect(dates).toEqual(["2027-01-02", "2027-01-05", "2027-01-12", "2027-01-26", "2027-02-25", "2027-04-26", null]);
  });

  it("comes back tomorrow after a mistake, and later for a word that was known", () => {
    expect(afterWord(4, false, "2027-01-01")).toEqual({ step: 2, dueOn: "2027-01-02" });
    expect(afterWord(1, false, "2027-01-01")).toEqual({ step: 0, dueOn: "2027-01-02" });
    expect(firstReview("2027-01-01", true)).toEqual({ step: 4, dueOn: "2027-01-31" });
  });
});

describe("questions about words", () => {
  it("offers four different meanings, one of them right", () => {
    // Every word against all 3,060 would take half a minute.
    for (const word of quizWords.filter((_, i) => i % 7 === 0)) {
      const question = meaningQuestion(word, quizWords, mixer(7));
      if (question.kind !== "meaning") throw new Error("wrong kind");
      expect(new Set(question.options).size).toBe(4);
      expect(question.options).toContain(word.bn);
    }
  });

  it("takes the word out of its example", () => {
    for (const word of quizWords) {
      const question = gapQuestion(word);
      if (question.kind !== "gap") throw new Error("wrong kind");
      expect(question.before + question.accepted[0] + question.after).toBe(word.example);
      expect(isRight(question, ` ${word.en.toUpperCase()} `)).toBe(true);
      expect(isRight(question, "?")).toBe(false);
    }
  });

  it("never offers a second right answer", () => {
    const find = (en: string) => quizWords.find((word) => word.en === en)!;
    const question = meaningQuestion(find("arrive"), [find("reach"), find("train"), find("ticket"), find("walk"), find("cook")], mixer(1));
    expect(question.kind === "meaning" && question.options.filter((one) => one.includes("পৌঁছানো"))).toHaveLength(1);
  });

  it("shows the first letters in a gap", () => {
    expect([hint("give up"), hint("self-employed"), hint("a")]).toEqual(["g___ u_", "s___-e_______", "a_"]);
  });

  it("asks by meaning alone when there is no example", () => {
    const own = { ...quizWords[0]!, example: "" };
    expect(gapQuestion(own)).toMatchObject({ before: "", after: "", accepted: [own.en] });
  });
});

describe("words in a CSV file", () => {
  it("reads quotes, semicolons and a first line with names", () => {
    expect(readWords('word;bangla;example\nhouse;বাড়ি;"Big; old house"\n;কিছু না;\n')).toEqual({
      words: [{ en: "house", bn: "বাড়ি", pos: "phr", meaning: "", example: "Big; old house", exampleBn: "" }],
      skipped: [3],
    });
  });

  it("reads plain lines and names of word kinds", () => {
    const { words } = readWords('run,দৌড়ানো,Verb\r\n"give up",হাল ছাড়া\r\n');
    expect(words.map((word) => [word.en, word.pos])).toEqual([["run", "v"], ["give up", "phr"]]);
  });

  it("gives back what it wrote, and no formulas", () => {
    const text = writeCsv([["word", "bangla"], ["a, b", 'এক "দুই"'], ["=1+1", "x"]]);
    expect(text).toContain("'=1+1");
    expect(readWords(text).words.map((word) => [word.en, word.bn])).toEqual([["a, b", 'এক "দুই"']]);
  });
});

describe("dictation", () => {
  const states = (said: string, written: string) =>
    compareWords(said, written).pieces.filter((piece) => piece.state !== "right").map((piece) => [piece.text, piece.state]);

  it("does not mind capitals, commas or digits", () => {
    expect(compareWords("Well, it opens at nine.", "well it opens at 9")).toMatchObject({ right: 5, total: 5 });
  });

  it("shows what was missed, added or misspelt", () => {
    expect(states("She has a beautiful old house.", "she has beautifull house now")).toEqual([
      ["a", "missing"],
      ["beautiful", "spelling"],
      ["old", "missing"],
      ["now", "extra"],
    ]);
    expect(compareWords("One two three.", "")).toMatchObject({ right: 0, total: 3 });
  });
});

describe("links from the plan", () => {
  const lessons = LESSONS.map(({ id, dayNo, slot }) => ({ id, dayNo, slot }));
  const day = (no: number) => CURRICULUM[no - 1]!;

  it("opens the lesson of the day, and then the next task", () => {
    expect(taskPlace(day(1), day(1).tasks[0]!, lessons)?.href).toBe("/lessons/g-01");
    expect(nextPlace({ ...day(1), tasksDone: ["grammar", "main"] }, "grammar", lessons).href).toBe("/lessons/d01-second");
    expect(nextPlace({ ...day(1), tasksDone: [] }, "mistakes", lessons).href).toBe("/plan/1");
  });

  it("has a place for every Listening and Reading task, and every test", () => {
    for (const one of CURRICULUM) {
      for (const task of one.tasks) {
        if (["writing", "speaking"].includes(task.skill)) continue;
        if (task.skill === "grammar" && !lessons.some((lesson) => lesson.dayNo === one.dayNo && lesson.slot === "grammar")) continue;
        expect(taskPlace(one, task, lessons), `Day ${one.dayNo}: ${task.title.en}`).not.toBeNull();
      }
    }
    const types = new Set(
      CURRICULUM.flatMap((one) => one.tasks.map((task) => taskPlace(one, task, lessons)?.href)).filter((href) => href?.startsWith("/practice/")),
    );
    expect([...types].sort()).toMatchInlineSnapshot(`
      [
        "/practice/diagram",
        "/practice/endings",
        "/practice/features",
        "/practice/flow_chart",
        "/practice/headings",
        "/practice/map",
        "/practice/match_info",
        "/practice/matching",
        "/practice/mcq",
        "/practice/mcq_multi",
        "/practice/notes",
        "/practice/sentence",
        "/practice/summary",
        "/practice/tfng",
        "/practice/ynng",
      ]
    `);
  });
});
