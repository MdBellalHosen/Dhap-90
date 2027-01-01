import { describe, expect, it } from "vitest";

import {
  BAND_ROWS,
  bandFor,
  neededForTarget,
  overallBand,
  rawNeeded,
  readinessFor,
  trackFor,
} from "@/features/tests/bands";

describe("bands", () => {
  it("covers every mark up to 40 once", () => {
    for (const paper of ["listening", "reading_academic", "reading_general"] as const) {
      const rows = BAND_ROWS.filter((row) => row.paper === paper);
      const lowest = Math.min(...rows.map((row) => row.rawMin));
      for (let raw = lowest; raw <= 40; raw++) {
        expect(rows.filter((row) => raw >= row.rawMin && raw <= row.rawMax), `${paper} ${raw}`).toHaveLength(1);
      }
      expect(bandFor(BAND_ROWS, paper, lowest - 1)).toBeNull();
    }
  });

  it("agrees with the averages that ielts.org publishes", () => {
    expect(bandFor(BAND_ROWS, "listening", 35)).toBe(8);
    expect(bandFor(BAND_ROWS, "listening", 30)).toBe(7);
    expect(bandFor(BAND_ROWS, "listening", 23)).toBe(6);
    expect(bandFor(BAND_ROWS, "listening", 16)).toBe(5);
    expect(bandFor(BAND_ROWS, "reading_academic", 15)).toBe(5);
    expect(bandFor(BAND_ROWS, "reading_general", 35)).toBe(7);
    expect(bandFor(BAND_ROWS, "reading_general", 15)).toBe(4);
  });

  it("rounds the overall band", () => {
    expect(overallBand([6.5, 6, 6, 6])).toBe(6); // 6.125
    expect(overallBand([6.5, 6.5, 6, 6])).toBe(6.5); // 6.25
    expect(overallBand([7, 7, 6.5, 6.5])).toBe(7); // 6.75
    expect(overallBand([8.5, 8.5, 7, 7])).toBe(8); // 7.75
  });

  it("plans for a target", () => {
    expect(neededForTarget(8, 7)).toBe(8.5);
    expect(neededForTarget(8, 6)).toBeNull();
    expect(rawNeeded(BAND_ROWS, "listening", 8.5)).toBe(37);
  });

  it("places a learner and judges readiness", () => {
    expect([0, 12, 13, 20, 21, 26, 27, 30].map(trackFor)).toEqual([
      "foundation", "foundation", "builder", "builder", "advanced", "advanced", "target", "target",
    ]);
    expect([18, 19, 27.9, 28].map(readinessFor)).toEqual(["not_yet", "maybe", "maybe", "likely"]);
  });
});
