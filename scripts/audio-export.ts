import { mkdirSync, writeFileSync } from "node:fs";

import { allRecordings } from "./recordings";

/* Writes everything that has to be spoken to .audio/scripts.json for make_audio.py. */

const jobs = allRecordings();
mkdirSync(".audio", { recursive: true });
writeFileSync(".audio/scripts.json", JSON.stringify(jobs, null, 1));
console.log(`${jobs.length} scripts ready.`);
