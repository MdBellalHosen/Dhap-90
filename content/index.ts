import type { Test } from "@/features/tests/types";

import { listeningDrills } from "./drills/listening";
import { listeningDrills2 } from "./drills/listening-2";
import { listeningDrills3 } from "./drills/listening-3";
import { readingDrills } from "./drills/reading";
import { readingDrills2 } from "./drills/reading-2";
import { readingDrills3 } from "./drills/reading-3";
import { general1 } from "./tests/full-1-general";
import { listening } from "./tests/full-1-listening";
import { reading } from "./tests/full-1-reading";
import { listening2 } from "./tests/full-2-listening";
import { general2, reading2 } from "./tests/full-2-reading";
import { listening3 } from "./tests/full-3-listening";
import { general3, reading3 } from "./tests/full-3-reading";
import { listening4 } from "./tests/full-4-listening";
import { general4, reading4 } from "./tests/full-4-reading";
import { listening5 } from "./tests/full-5-listening";
import { reading5 } from "./tests/full-5-reading";
import { listening6 } from "./tests/full-6-listening";
import { reading6 } from "./tests/full-6-reading";
import { listening7 } from "./tests/full-7-listening";
import { reading7 } from "./tests/full-7-reading";
import { listening8 } from "./tests/full-8-listening";
import { reading8 } from "./tests/full-8-reading";
import { placement } from "./tests/placement";
import { express, mini } from "./tests/short";
import { weekly1 } from "./tests/weekly-1";
import { weekly2 } from "./tests/weekly-2";
import { weekly3 } from "./tests/weekly-3";
import { weekly5 } from "./tests/weekly-5";
import { weekly6 } from "./tests/weekly-6";
import { weekly7 } from "./tests/weekly-7";
import { weekly9 } from "./tests/weekly-9";
import { weekly10 } from "./tests/weekly-10";
import { weekly11 } from "./tests/weekly-11";

/** Weeks 4, 8 and 12 have a full test. The others have one Writing task and one card. */
function weekly(no: number, writing: string, speaking: string, sections: Test["sections"] = [], letter?: string): Test {
  return {
    id: `weekly-${no}`,
    kind: "weekly",
    title: { en: `Weekly Test ${no}`, bn: `সাপ্তাহিক Test ${no}` },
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
    general: { sections: general1, writing: ["gt1-lost-bag-train", "w2-repair"] },
  },
  {
    id: "full-2",
    kind: "full",
    title: { en: "Full Test 2", bn: "Full Test 2" },
    sections: [...listening2, ...reading2],
    writing: ["w1-museums", "w2-tall-city"],
    speaking: ["s1-work", "s1-weather", "s1-music", "s2-sport"],
    general: { sections: general2, writing: ["gt1-street-trees", "w2-tall-city"] },
  },
  {
    id: "full-3",
    kind: "full",
    title: { en: "Full Test 3", bn: "Full Test 3" },
    sections: [...listening3, ...reading3],
    writing: ["w1-land", "w2-pocket-money"],
    speaking: ["s1-phones", "s1-friends", "s1-shopping", "s2-crowd-event"],
    general: { sections: general3, writing: ["gt1-gym-friend", "w2-pocket-money"] },
  },
  {
    id: "full-4",
    kind: "full",
    title: { en: "Full Test 4", bn: "Full Test 4" },
    sections: [...listening4, ...reading4],
    writing: ["w1-solar-water", "w2-phone-translators"],
    speaking: ["s1-buses", "s1-reading", "s1-sleep", "s2-old-building"],
    general: { sections: general4, writing: ["gt1-airline-delay", "w2-phone-translators"] },
  },
  {
    id: "full-5",
    kind: "full",
    title: { en: "Full Test 5", bn: "Full Test 5" },
    sections: [...listening5, ...reading5],
    writing: ["w1-energy-home", "w2-experts-decide"],
    speaking: ["s1-maps", "s1-patience", "s1-stories", "s2-mind-change"],
    general: { writing: ["gt1-course-refund", "w2-experts-decide"] },
  },
  {
    id: "full-6",
    kind: "full",
    title: { en: "Full Test 6", bn: "Full Test 6" },
    sections: [...listening6, ...reading6],
    writing: ["w1-island-maps", "w2-old-buildings"],
    speaking: ["s1-bags", "s1-mornings", "s1-museums-visit", "s2-quiet-place"],
    general: { writing: ["gt1-colleague-cover", "w2-old-buildings"] },
  },
  {
    id: "full-7",
    kind: "full",
    title: { en: "Full Test 7", bn: "Full Test 7" },
    sections: [...listening7, ...reading7],
    writing: ["w1-bottle-cycle", "w2-volunteer-compulsory"],
    speaking: ["s1-noise-quiet", "s1-gifts-giving", "s1-handmade", "s2-work-with-others"],
    general: { writing: ["gt1-old-friend-news", "w2-volunteer-compulsory"] },
  },
  {
    id: "full-8",
    kind: "full",
    title: { en: "Full Test 8", bn: "Full Test 8" },
    sections: [...listening8, ...reading8],
    writing: ["w1-remote-work", "w2-screens-alone"],
    speaking: ["s1-trees-plants", "s1-small-shops", "s1-learning-new", "s2-old-object"],
    general: { writing: ["gt1-road-safety", "w2-screens-alone"] },
  },
  weekly1,
  weekly(2, "w1-courses", "s2-first-day", weekly2, "gt1-library-hours"),
  weekly(3, "w1-water-use", "s2-market", weekly3, "gt1-restaurant-thanks"),
  weekly(5, "w2-young-crime", "s2-tree-animal", weekly5),
  weekly(6, "w2-home-language", "s2-website", weekly6),
  weekly(7, "w2-three-generations", "s2-argument", weekly7),
  weekly(9, "w2-punish-theft", "s2-experiment", weekly9),
  weekly(10, "w1-park", "s2-art-work", weekly10, "gt1-work-experience"),
  weekly(11, "w2-museum-price", "s2-other-country", weekly11),
  express,
  mini,
  ...listeningDrills,
  ...listeningDrills2,
  ...readingDrills,
  ...readingDrills2,
  ...listeningDrills3,
  ...readingDrills3,
];
