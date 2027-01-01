import { mkdirSync, writeFileSync } from "node:fs";

import { WORDS } from "../content/words/index";

/* The plain list of words, for make_ipa.py. */
mkdirSync(".audio", { recursive: true });
writeFileSync(".audio/words.json", JSON.stringify(WORDS.map((word) => [word.id, `${word.en}|${word.pos}`])));
