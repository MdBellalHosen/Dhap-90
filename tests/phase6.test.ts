import { TESTS } from "@content/index";
import { describe, expect, it } from "vitest";

import { findingOf, FINDINGS, SAYS, works } from "@/features/ai/findings";
import { PROBE_SOUND } from "@/features/ai/probe-sound";
import { checkState, countChecked } from "@/features/checking/state";
import { STRATEGIES } from "@/features/practice/strategies";
import { layoutTexts } from "@/features/tests/gaps";
import { rangeOf } from "@/features/tests/player/range";

describe("the test of the AI keys", () => {
  it("knows what the services say about a wrong key", () => {
    expect(findingOf(400, '{"error":{"message":"API key not valid. Please pass a valid API key.","status":"INVALID_ARGUMENT"}}')).toBe("key");
    expect(findingOf(401, '{"error":{"code":"invalid_api_key"}}')).toBe("key");
    expect(findingOf(403, '{"error":{"status":"PERMISSION_DENIED"}}')).toBe("key");
  });

  it("tells the other reasons apart", () => {
    expect(findingOf(200, "")).toBeNull();
    expect(findingOf(400, "User location is not supported for the API use.")).toBe("place");
    expect(findingOf(400, "The model `x` has been decommissioned")).toBe("model");
    expect(findingOf(404, "models/x is not found for API version v1beta")).toBe("model");
    expect(findingOf(404, "No endpoints found matching your data policy")).toBe("privacy");
    expect(findingOf(402, "Insufficient credits")).toBe("money");
    expect(findingOf(429, "quota")).toBe("limit");
    expect(findingOf(503, "overloaded")).toBe("down");
    expect(findingOf(0, "")).toBe("down");
    expect(findingOf(400, 'Unknown name "responseFormat"')).toBe("other");
  });

  it("says something useful in both languages", () => {
    for (const finding of FINDINGS) {
      expect(SAYS[finding].en).not.toBe("");
      expect(SAYS[finding].bn).toMatch(/[\u0980-\u09ff]/);
    }
    expect(FINDINGS.filter(works)).toEqual(["ok", "plain"]);
  });

  it("has a real recording to send", () => {
    const sound = Buffer.from(PROBE_SOUND, "base64");
    expect(sound.length).toBeGreaterThan(5_000);
    expect(sound.subarray(0, 3).toString() === "ID3" || sound[0] === 0xff).toBe(true);
  });
});

describe("checked tests", () => {
  const check = { by: "Rahim", on: "2027-01-02", code: "a" };

  it("count only while the test stays as it was", () => {
    expect(checkState(undefined, "a")).toBe("none");
    expect(checkState(check, "a")).toBe("checked");
    expect(checkState(check, "b")).toBe("old");
    expect(checkState(check, undefined)).toBe("old");
    const codes = new Map([["one", "a"], ["two", "b"], ["three", "a"]]);
    expect(countChecked({ one: check, two: check }, codes, ["one", "two", "three"])).toBe(1);
    expect(countChecked(undefined, codes, ["one"])).toBe(0);
  });

  it("names the questions of a group", () => {
    expect([rangeOf([7]), rangeOf([7, 8]), rangeOf([7, 8, 9])]).toEqual(["Question 7", "Questions 7 and 8", "Questions 7 to 9"]);
  });
});

describe("the drills", () => {
  const drills = TESTS.filter((test) => test.kind === "drill");
  const typesOf = (test: (typeof drills)[number]) => test.sections.flatMap((section) => section.groups.map((group) => group.type));

  it("are at least two for every page of a question type", () => {
    for (const strategy of STRATEGIES) {
      const found = drills.filter((drill) => typesOf(drill).some((type) => strategy.types.includes(type)));
      expect(found.length, strategy.name.en).toBeGreaterThanOrEqual(2);
    }
  });

  it("never have a gap in the first cell of a row, which is the name of the row", () => {
    for (const test of TESTS) {
      for (const { layout } of [...test.sections, ...(test.general?.sections ?? [])].flatMap((section) => section.groups)) {
        if (layout.kind === "table") expect(layout.rows.filter((row) => row[0]!.includes("{")), test.id).toEqual([]);
        expect(layoutTexts(layout).every((text) => text.trim() !== "" || layout.kind === "table")).toBe(true);
      }
    }
  });

  it("do not give the answer away by the order of the letters", () => {
    for (const drill of drills) {
      for (const group of drill.sections.flatMap((section) => section.groups)) {
        if (group.questions.length < 4 || group.type === "mcq_multi") continue;
        const answers = group.questions.map((question) => question.accepted[0]);
        expect(new Set(answers).size, `${drill.id} ${group.type}`).toBeGreaterThan(1);
      }
    }
  });
});
