import type { Test } from "@/features/tests/types";

import { listeningDrills } from "./drills/listening";
import { listeningDrills2 } from "./drills/listening-2";
import { readingDrills } from "./drills/reading";
import { readingDrills2 } from "./drills/reading-2";
import { listening } from "./tests/full-1-listening";
import { reading } from "./tests/full-1-reading";
import { placement } from "./tests/placement";
import { weekly1 } from "./tests/weekly-1";

/** Every test in the app. All of it is original writing: see the README before adding more. */
export const TESTS: Test[] = [
  placement,
  {
    id: "full-1",
    kind: "full",
    title: { en: "Full Test 1", bn: "Full Test 1" },
    sections: [...listening, ...reading],
  },
  weekly1,
  ...listeningDrills,
  ...listeningDrills2,
  ...readingDrills,
  ...readingDrills2,
];
