import { mkdirSync, writeFileSync } from "node:fs";

import { WORDS } from "../content/words/index";

/* The plain list of words, for make_ipa.py. */
mkdirSync(".audio", { recursive: true });
writeFileSync(".audio/words.json", JSON.stringify([...new Set(WORDS.map((word) => word.en))]));
