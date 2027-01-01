import { createHash } from "node:crypto";

import { TESTS } from "../content/index";
import { DICTATION, NUMBERS } from "../content/labs/listen";
import { LESSONS } from "../content/lessons/index";
import { WORDS } from "../content/words/index";
import { scriptHash, spokenScript } from "./script-hash";

/* Every recording the app needs, and a mark that changes when its words change. */

type Item =
  | { kind: "line"; speaker: string; en: string }
  | { kind: "narrator" | "word"; en: string; speaker?: string }
  | { kind: "pause"; seconds: number };

export type Recording = {
  /** File in public/audio, without .mp3 */
  audio: string;
  hash: string;
  voices: Record<string, string>;
  script: Item[];
  /** Separate pieces, played one at a time. */
  clips?: true;
};

const hashOf = (data: unknown) => createHash("sha256").update(JSON.stringify(data)).digest("hex").slice(0, 16);

/** Many short pieces in one file, with a silence between them. */
function clips(audio: string, kind: "line" | "word", voices: string[], lines: string[]): Recording {
  const script: Item[] = lines.flatMap((en, i) => [
    { kind, speaker: String(i % voices.length), en },
    { kind: "pause" as const, seconds: 0.4 },
  ]);
  const named = Object.fromEntries(voices.map((voice, i) => [String(i), voice]));
  return { audio, hash: hashOf({ voices: named, script }), voices: named, script, clips: true };
}

/** The file that holds the words of one day. */
export const wordsAudio = (dayNo: number) => `words/day-${String(dayNo).padStart(2, "0")}`;

export function allRecordings(): Recording[] {
  const tests = TESTS.flatMap((test) =>
    test.sections.flatMap((section): Recording[] =>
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
        kind: "narrator" as const,
        en: "This is a sound check. Change the volume until you can hear this voice clearly and comfortably. When you are ready, start the test.",
      },
    ],
  };

  const lessons = LESSONS.flatMap((lesson) =>
    lesson.audio
      ? [
          clips(
            lesson.audio,
            "line",
            ["bf_emma", "bm_fable"],
            lesson.exercises.flatMap((exercise) => (exercise.say ? [exercise.say] : [])),
          ),
        ]
      : [],
  );

  const labs = [...DICTATION, ...NUMBERS].map((set) =>
    clips(
      `labs/${set.id}`,
      "line",
      [set.voice],
      set.items.map((item) => item.say),
    ),
  );

  const days = [...new Set(WORDS.map((word) => word.dayNo))];
  const words = days.map((dayNo) =>
    clips(
      wordsAudio(dayNo),
      "word",
      // Of the British voices this one says single words the most clearly.
      ["bf_emma"],
      // With its part of speech: the noun "record" does not sound like the verb.
      WORDS.filter((word) => word.dayNo === dayNo).map((word) => `${word.en}|${word.pos}`),
    ),
  );

  return [...tests, { audio: "sound-check", hash: hashOf(soundCheck), ...soundCheck }, ...lessons, ...labs, ...words];
}
