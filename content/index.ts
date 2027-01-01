import type { Test } from "@/features/tests/types";

import { listeningDrills } from "./drills/listening";
import { listeningDrills2 } from "./drills/listening-2";
import { readingDrills } from "./drills/reading";
import { readingDrills2 } from "./drills/reading-2";
import { listening } from "./tests/full-1-listening";
import { reading } from "./tests/full-1-reading";
import { placement } from "./tests/placement";
import { weekly1 } from "./tests/weekly-1";
import { weekly2 } from "./tests/weekly-2";
import { weekly3 } from "./tests/weekly-3";
import { weekly5 } from "./tests/weekly-5";
import { weekly6 } from "./tests/weekly-6";
import { weekly7 } from "./tests/weekly-7";

/** Weeks 4, 8 and 12 have a full test. The others have one Writing task and one card. */
function weekly(no: number, writing: string, speaking: string, sections: Test["sections"] = [], letter?: string): Test {
  return {
    id: `weekly-${no}`,
    kind: "weekly",
    title: { en: `Weekly Test ${no}`, bn: `Weekly Test ${no}` },
    sections,
    writing: [writing],
    speaking: [speaking],
    // General Training has a letter where Academic has a chart.
    ...(letter ? { general: { writing: [letter] } } : {}),
  };
}

/** Every test in the app. All of it is original writing: see the README before adding more. */
export const TESTS: Test[] = [
  placement,
  {
    id: "full-1",
    kind: "full",
    title: { en: "Full Test 1", bn: "Full Test 1" },
    sections: [...listening, ...reading],
    writing: ["w1-new-jobs", "w2-repair"],
    speaking: ["s1-neighbours", "s1-photos", "s1-time", "s2-city-change"],
    general: { writing: ["gt1-lost-bag-train", "w2-repair"] },
  },
  weekly1,
  weekly(2, "w1-courses", "s2-first-day", weekly2, "gt1-library-hours"),
  weekly(3, "w1-water-use", "s2-market", weekly3, "gt1-restaurant-thanks"),
  weekly(5, "w2-young-crime", "s2-tree-animal", weekly5),
  weekly(6, "w2-home-language", "s2-website", weekly6),
  weekly(7, "w2-three-generations", "s2-argument", weekly7),
  weekly(9, "w2-punish-theft", "s2-experiment"),
  weekly(10, "w1-park", "s2-art-work", [], "gt1-work-experience"),
  weekly(11, "w2-museum-price", "s2-other-country"),
  ...listeningDrills,
  ...listeningDrills2,
  ...readingDrills,
  ...readingDrills2,
];
