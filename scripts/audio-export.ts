import { createHash } from "node:crypto";
import { mkdirSync, writeFileSync } from "node:fs";

import { TESTS } from "../content/index";
import { scriptHash, spokenScript } from "./script-hash";

/* Writes every listening script to .audio/scripts.json for make_audio.py. */

const jobs = TESTS.flatMap((test) =>
  test.sections.flatMap((section) =>
    section.skill === "listening"
      ? [{ audio: section.audio, hash: scriptHash(section), ...spokenScript(section) }]
      : [],
  ),
);

// Played before a listening test, to set the volume.
const soundCheck = {
  voices: {},
  script: [
    {
      kind: "narrator",
      en: "This is a sound check. Change the volume until you can hear this voice clearly and comfortably. When you are ready, start the test.",
    },
  ],
};
jobs.push({
  audio: "sound-check",
  hash: createHash("sha256").update(JSON.stringify(soundCheck)).digest("hex").slice(0, 16),
  ...soundCheck,
} as (typeof jobs)[number]);

mkdirSync(".audio", { recursive: true });
writeFileSync(".audio/scripts.json", JSON.stringify(jobs, null, 1));
console.log(`${jobs.length} scripts ready.`);
