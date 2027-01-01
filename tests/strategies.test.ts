import { describe, expect, it } from "vitest";

import { STRATEGIES, strategyFor } from "@/features/practice/strategies";
import { TYPE_NAMES } from "@/features/tests/labels";

import { TESTS } from "../content/index";

describe("question types", () => {
  const types = Object.keys(TYPE_NAMES).filter((type) => type !== "language");

  it("explains every type once", () => {
    for (const type of types) expect(strategyFor(type), type).toBeDefined();
    expect(STRATEGIES.flatMap((strategy) => strategy.types)).toHaveLength(types.length);
  });

  it("has a drill for every type", () => {
    const drilled = new Set(
      TESTS.filter((test) => test.kind === "drill").flatMap((test) =>
        test.sections.flatMap((section) => section.groups.map((group) => group.type as string)),
      ),
    );
    expect(types.filter((type) => !drilled.has(type))).toEqual([]);
  });
});
