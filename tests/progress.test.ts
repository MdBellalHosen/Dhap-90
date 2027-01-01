import { describe, expect, it } from "vitest";

import { addHighlight, emptyProgress, type Highlight, newest, pieces } from "@/features/tests/player/progress";

const mark = (start: number, end: number, note = "", paragraph = 0): Highlight => ({
  section: "s",
  paragraph,
  start,
  end,
  note,
});

describe("highlights", () => {
  it("joins the ones that touch, and keeps both notes", () => {
    const list = addHighlight([mark(0, 5, "one"), mark(20, 25)], mark(4, 10, "two"));
    expect(list).toEqual([mark(0, 10, "one\ntwo"), mark(20, 25)]);
    expect(addHighlight(list, mark(8, 22))).toEqual([mark(0, 25, "one\ntwo")]);
  });

  it("keeps paragraphs apart", () => {
    expect(addHighlight([mark(0, 5)], mark(0, 5, "", 1))).toHaveLength(2);
  });

  it("cuts the text without losing a letter", () => {
    const text = "The old bridge";
    const cut = pieces(text, [mark(4, 7), mark(12, 99)]);
    expect(cut.map((piece) => piece.text)).toEqual(["The ", "old", " brid", "ge"]);
    expect(cut.map((piece) => piece.text).join("")).toBe(text);
  });
});

describe("saved answers", () => {
  const server = (revision: number, answer: string) => ({ revision, responses: { 1: answer }, partSeconds: {} });

  it("uses the newer copy", () => {
    const local = { ...emptyProgress(server(5, "local")), flags: [3] };
    expect(newest(server(4, "server"), local).responses[1]).toBe("local");
    expect(newest(server(6, "server"), local)).toMatchObject({ revision: 6, responses: { 1: "server" }, flags: [3] });
    expect(newest(server(6, "server"), null).responses[1]).toBe("server");
  });
});
