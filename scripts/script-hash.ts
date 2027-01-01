import { createHash } from "node:crypto";

import type { ListeningSection } from "../src/features/tests/types";

/** Only what is heard. A change to a translation must not ask for a new recording. */
export function spokenScript(section: ListeningSection) {
  const voices = Object.fromEntries(Object.entries(section.speakers).map(([key, speaker]) => [key, speaker.voice]));
  const script = section.script.map((item) =>
    item.kind === "line" ? { kind: item.kind, speaker: item.speaker, en: item.en } : item,
  );
  return { voices, script };
}

export function scriptHash(section: ListeningSection): string {
  return createHash("sha256").update(JSON.stringify(spokenScript(section))).digest("hex").slice(0, 16);
}
