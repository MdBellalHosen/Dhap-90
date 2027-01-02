import { readdirSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

import { parentOf, stepsBack } from "@/components/back";

const APP = join(__dirname, "../src/app/(app)");

/** Every page with the bar at the top, with an example in place of each variable part. */
function pages(folder = APP, path = ""): string[] {
  return readdirSync(folder, { withFileTypes: true }).flatMap((entry) => {
    if (entry.isDirectory()) return pages(join(folder, entry.name), `${path}/${/^\[/.test(entry.name) ? "7" : entry.name}`);
    return entry.name === "page.tsx" ? [path || "/"] : [];
  });
}

describe("one step up", () => {
  const all = new Set(pages());
  it("leads from every page to another page, and in the end to Today", () => {
    expect(all.size).toBeGreaterThan(80);
    for (const page of all) {
      let at = page;
      const seen: string[] = [];
      while (at !== "/") {
        seen.push(at);
        at = parentOf(at);
        expect(all.has(at), `${page}: ${at}`).toBe(true);
        expect(seen, page).not.toContain(at);
      }
    }
  });
  it("knows the longer ways", () => {
    expect(parentOf("/words/set/verbs-1-2")).toBe("/words");
    expect(parentOf("/mock/run/3")).toBe("/mock");
    expect(parentOf("/reading/prove/proof-1")).toBe("/reading/prove");
    expect(parentOf("/reading")).toBe("/skills");
    expect(parentOf("/attempts/12/result")).toBe("/mock");
    expect(parentOf("/settings")).toBe("/more");
  });
});

describe("steps back", () => {
  it("goes to the page before", () => {
    expect(stepsBack(["https://a.app/", "https://a.app/reading", "https://a.app/reading/same"])).toBe(1);
    expect(stepsBack(["/words/set/x-1", "/words/set/x-1?check=1"])).toBe(1);
  });
  it("passes over tests that are over, covers, and the same page again", () => {
    expect(stepsBack(["/mock", "/mock/full-5", "/attempts/12", "/mock/run/3"])).toBe(3);
    expect(stepsBack(["/mock/run/3", "/attempts/12/result", "/attempts/12/second", "/attempts/12/result"])).toBe(3);
    expect(stepsBack(["/", "/settings", "/settings#backup"])).toBe(2);
  });
  it("says when there is nothing to go back to", () => {
    expect(stepsBack(["/login", "/lessons/g-05"])).toBeNull();
    expect(stepsBack(["/lessons/g-05"])).toBeNull();
    expect(stepsBack([null, "/lessons/g-05"])).toBeNull();
    expect(stepsBack([])).toBeNull();
  });
});
