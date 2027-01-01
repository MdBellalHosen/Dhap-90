import { describe, expect, it } from "vitest";

import { checkTest } from "@/features/tests/check";
import { questionText } from "@/features/tests/gaps";
import type { Test } from "@/features/tests/types";

import { TESTS } from "../content/index";

describe("the tests in content/", () => {
  it.each(TESTS.map((test) => [test.id, test] as const))("%s has no errors", (_, test) => {
    expect(checkTest(test).filter((problem) => problem.level === "error")).toEqual([]);
  });

  it("can show every question on its own", () => {
    for (const test of TESTS) {
      for (const group of test.sections.flatMap((section) => section.groups)) {
        for (const question of group.questions) {
          const text = questionText(group, question.number);
          expect(text, `${test.id} ${question.number}`).not.toBe("");
          expect(text, `${test.id} ${question.number}`).not.toMatch(/\{\d+\}/);
        }
      }
    }
  });
});

describe("checkTest", () => {
  const small: Test = {
    id: "small",
    kind: "drill",
    title: { en: "Small", bn: "ছোট" },
    sections: [
      {
        skill: "reading",
        partNo: 1,
        title: "Small",
        passage: [{ en: "The old bridge was painted green in May.", bn: "পুরোনো সেতুটা মে মাসে সবুজ রং করা হয়।" }],
        groups: [
          {
            type: "sentence",
            instruction: { en: "Complete the sentence.", bn: "Sentence-টা পূরণ করুন।" },
            limit: { words: 1 },
            layout: { kind: "text", paragraphs: ["The bridge is {1}."] },
            questions: [
              { number: 1, accepted: ["green"], evidence: "painted green", explain: { en: "Green.", bn: "সবুজ।" } },
            ],
          },
        ],
      },
    ],
  };
  const broken = (change: (test: Test) => void) => {
    const copy = structuredClone(small);
    change(copy);
    return checkTest(copy).map((problem) => problem.text);
  };

  it("passes a good test", () => expect(checkTest(small)).toEqual([]));

  it("finds what is missing or wrong", () => {
    const first = (test: Test) => test.sections[0]!.groups[0]!.questions[0]!;
    expect(broken((t) => (first(t).evidence = "painted blue"))).toContain("The evidence is not in the source");
    expect(broken((t) => (first(t).accepted = []))).toContain("No right answer");
    expect(broken((t) => (first(t).accepted = ["bright green"])).join()).toMatch(/longer than the limit/);
    expect(broken((t) => (first(t).explain.bn = ""))).toContain("The explanation has no Bangla");
    expect(broken((t) => (first(t).number = 2)).join()).toMatch(/gaps are 1 but the questions are 2/);
  });
});
