import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

import { TESTS } from "../content/index";
import { DICTATION, NUMBERS } from "../content/labs/listen";
import { SHADOWING } from "../content/labs/shadowing";
import { SOUNDS, STRESS } from "../content/labs/sounds";
import { TRAPS } from "../content/labs/traps";
import { LESSONS } from "../content/lessons/index";
import { EXAMINER_AUDIO, EXAMINER_LINES, EXAMINER_VOICE } from "../content/prompts/examiner";
import { PROMPTS } from "../content/prompts/index";
import { WORDS } from "../content/words/index";
import { soundTrials } from "../src/features/labs/trials";
import type { Clip } from "../src/features/lessons/types";
import type { WrittenWord } from "../src/features/words/types";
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

function spokenBy(audio: string, lines: { en: string; voice: string; after: number }[]): Recording {
  const names = [...new Set(lines.map((line) => line.voice))];
  const voices = Object.fromEntries(names.map((voice, i) => [String(i), voice]));
  const script: Item[] = lines.flatMap(({ en, voice, after }) => [
    { kind: "line" as const, speaker: String(names.indexOf(voice)), en },
    ...(after > 0 ? [{ kind: "pause" as const, seconds: after }] : []),
  ]);
  return { audio, hash: hashOf({ voices, script }), voices, script, clips: true };
}

let timings: Record<string, { clips?: Clip[] }> | undefined;

/** Where each piece of a recording begins and ends. */
export function clipsOf(audio: string, count: number): Clip[] {
  timings ??= JSON.parse(readFileSync("content/audio/timings.json", "utf8")) as NonNullable<typeof timings>;
  const clips = timings[audio]?.clips;
  if (clips?.length !== count) throw new Error(`${audio} has no recording. Run npm run audio:make`);
  return clips;
}

/** The file that holds the words of one day, or of one set of a deck. */
export const wordsAudio = (word: WrittenWord) => `words/${word.setId ?? `day-${String(word.dayNo).padStart(2, "0")}`}`;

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

  const spoken = [
    ...SHADOWING.map((talk) => clips(`labs/shadow-${talk.id}`, "line", [talk.voice], talk.lines.map(([en]) => en))),
    // Inside a sentence the voice says short words more clearly than alone.
    ...SOUNDS.map((set) =>
      clips(`labs/sounds-${set.id}`, "line", ["bf_emma"], set.pairs.flat().map((word) => `Say ${word} again.`)),
    ),
    ...SOUNDS.map((set) =>
      spokenBy(`labs/voices-${set.id}`, soundTrials(set.pairs).map(({ word, voice }) => ({ en: `Say ${word} again.`, voice, after: 0.4 }))),
    ),
    ...TRAPS.map((set) =>
      spokenBy(
        `labs/${set.id}`,
        set.talks.flatMap((talk) => talk.lines.map((en, i) => ({ en, voice: set.voices[i % 2]!, after: i === talk.lines.length - 1 ? 0.8 : 0 }))),
      ),
    ),
    clips("labs/stress", "word", ["bf_emma"], STRESS.map((one) => one.word)),
  ];

  const speaking = [
    clips(EXAMINER_AUDIO, "line", [EXAMINER_VOICE], Object.values(EXAMINER_LINES)),
    ...PROMPTS.flatMap(({ audio, body }) =>
      audio && body.kind !== "writing"
        ? [clips(audio, "line", [EXAMINER_VOICE], body.questions.map((question) => question.en))]
        : [],
    ),
  ];

  const words = [...Map.groupBy(WORDS, wordsAudio)].map(([audio, list]) =>
    clips(
      audio,
      "word",
      // Of the British voices this one says single words the most clearly.
      ["bf_emma"],
      // With its part of speech: the noun "record" does not sound like the verb.
      list.map((word) => `${word.en}|${word.pos}`),
    ),
  );

  return [...tests, { audio: "sound-check", hash: hashOf(soundCheck), ...soundCheck }, ...lessons, ...labs, ...spoken, ...speaking, ...words];
}
