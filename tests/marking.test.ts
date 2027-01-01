import { describe, expect, it } from "vitest";

import { canonical, countWords, markChoice, markGroup, markWritten, variants } from "@/features/tests/marking";

const ok = (value: string, ...accepted: string[]) => markWritten(value, accepted).correct;
const why = (value: string, ...accepted: string[]) => markWritten(value, accepted).reason;

describe("written answers", () => {
  it("ignores capital letters, spaces and a final full stop", () => {
    expect(ok("  HOTEL ", "hotel")).toBe(true);
    expect(ok("whetley.", "Whetley")).toBe(true);
    expect(ok("main   pipe", "main pipe")).toBe(true);
  });

  it("accepts the usual ways to write a number", () => {
    for (const value of ["84", "eighty-four", "Eighty four", "£84"]) expect(ok(value, "84")).toBe(true);
    expect(ok("one thousand three hundred", "1300")).toBe(false);
    expect(ok("1,300", "1300")).toBe(true);
    expect(ok("a hundred and five", "105")).toBe(false);
    expect(ok("one hundred and five", "105")).toBe(true);
    expect(ok("three hundred", "300")).toBe(true);
    expect(ok("48", "84")).toBe(false);
  });

  it("ignores the grouping of a phone number, but not its digits", () => {
    for (const value of ["077419226", "077 419 226", "077-419-226"]) expect(ok(value, "077419226"), value).toBe(true);
    expect(ok("077419262", "077419226")).toBe(false);
  });

  it("accepts a time with a dot or a colon", () => {
    expect(ok("9:10", "9.10")).toBe(true);
    expect(ok("10.15", "10:15")).toBe(true);
    expect(ok("10.50", "10.15")).toBe(false);
  });

  it("accepts the usual ways to write a date", () => {
    const accepted = ["16 March", "March 16", "16/3"];
    for (const value of ["16 March", "16th March", "March 16th", "sixteenth March", "16 Mar", "16/3"]) {
      expect(ok(value, ...accepted), value).toBe(true);
    }
    expect(ok("9 March", ...accepted)).toBe(false);
    expect(ok("March", ...accepted)).toBe(false);
  });

  it("accepts British and American spelling, and units in full or short", () => {
    expect(ok("color", "colour")).toBe(true);
    expect(ok("theatre", "theater")).toBe(true);
    expect(ok("5km", "5 kilometres")).toBe(true);
    expect(ok("5 kilometers", "5 km")).toBe(true);
  });

  it("does not mistake one word for another", () => {
    // "sun" must not be read as a short form of Sunday
    expect(ok("sun", "Sunday")).toBe(false);
    expect(ok("four", "for")).toBe(false);
  });

  it("treats words in brackets as optional", () => {
    expect(variants("(the) station")).toEqual(["the station", "station"]);
    expect(ok("station", "(the) station")).toBe(true);
    expect(ok("the station", "(the) station")).toBe(true);
    expect(ok("gate key", "(gate) key")).toBe(true);
  });

  it("says why an answer is wrong", () => {
    expect(why("", "library")).toBe("blank");
    expect(why("   ", "library")).toBe("blank");
    expect(why("libary", "library")).toBe("spelling");
    expect(why("adress", "address")).toBe("spelling");
    expect(why("machine", "machines")).toBe("plural");
    expect(why("libraries", "library")).toBe("plural");
    expect(why("the library", "library")).toBe("too_long");
    expect(why("steel cables", "cables")).toBe("too_long");
    expect(why("post office", "library")).toBe("wrong");
    expect(why("72", "84")).toBe("wrong");
  });

  it("does not call a different short word a spelling mistake", () => {
    expect(why("sea", "sun")).toBe("wrong");
    expect(why("sand", "salt")).toBe("wrong");
    expect(why("inn", "ink")).toBe("wrong");
    expect(why("ikn", "ink")).toBe("spelling");
  });

  it("joins hyphens and spaces, but counts a hyphenated word as one", () => {
    expect(ok("x ray", "x-ray")).toBe(true);
    expect(countWords("state-of-the-art camera")).toEqual({ words: 2, numbers: 0 });
    expect(countWords("16th March")).toEqual({ words: 1, numbers: 1 });
  });

  it("leaves Bangla and symbols harmless", () => {
    expect(ok("লাইব্রেরি", "library")).toBe(false);
    expect(ok("<script>", "library")).toBe(false);
    expect(canonical("...")).toBe("");
  });
});

describe("chosen answers", () => {
  it("compares the letter only", () => {
    expect(markChoice("b", ["B"]).correct).toBe(true);
    expect(markChoice("not given", ["NOT GIVEN"]).correct).toBe(true);
    expect(markChoice("A, B", ["A"]).correct).toBe(false);
    expect(markChoice("", ["A"]).reason).toBe("blank");
  });

  const two = {
    type: "mcq_multi" as const,
    questions: [
      { number: 25, accepted: ["B"] },
      { number: 26, accepted: ["D"] },
    ],
  };
  const score = (a: string, b: string) =>
    [...markGroup(two, { 25: a, 26: b }).values()].filter((mark) => mark.correct).length;

  it("gives one mark for each right letter, in any order", () => {
    expect(score("B", "D")).toBe(2);
    expect(score("D", "B")).toBe(2);
    expect(score("A", "B")).toBe(1);
    expect(score("A", "C")).toBe(0);
  });

  it("does not pay twice for the same letter", () => {
    expect(score("B", "B")).toBe(1);
  });

  it("puts a wrong letter beside the right one that was missed", () => {
    const marks = markGroup(two, { 25: "A", 26: "B" });
    expect(marks.get(25)).toEqual({ value: "B", correct: true, reason: null });
    expect(marks.get(26)).toEqual({ value: "A", correct: false, reason: "wrong" });
  });
});
