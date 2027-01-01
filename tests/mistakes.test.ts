import { describe, expect, it } from "vitest";

import { afterReview, firstDue } from "@/features/mistakes/schedule";

describe("the Error Log", () => {
  it("waits 2, 7, then 21 days, and is then fixed", () => {
    expect(firstDue("2027-01-30")).toBe("2027-02-01");
    expect(afterReview(0, true, "2027-02-01")).toEqual({ step: 1, dueOn: "2027-02-08", fixed: false });
    expect(afterReview(1, true, "2027-02-08")).toEqual({ step: 2, dueOn: "2027-03-01", fixed: false });
    expect(afterReview(2, true, "2027-03-01").fixed).toBe(true);
  });

  it("starts again after a wrong answer", () => {
    expect(afterReview(2, false, "2027-03-01")).toEqual({ step: 0, dueOn: "2027-03-03", fixed: false });
  });
});
