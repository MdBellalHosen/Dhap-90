import { DECKS, setId } from "@/features/words/decks";
import { PARTS_OF_SPEECH, type PartOfSpeech, type WrittenWord } from "@/features/words/types";

import { dayOfLesson } from "../lessons/format";
import { DECK_TEXTS } from "./decks";
import { WEEK_01 } from "./week-01";
import { WEEK_02 } from "./week-02";
import { WEEK_03 } from "./week-03";
import { WEEK_04 } from "./week-04";
import { WEEK_05 } from "./week-05";
import { WEEK_06 } from "./week-06";
import { WEEK_07 } from "./week-07";
import { WEEK_08 } from "./week-08";
import { WEEK_09 } from "./week-09";
import { WEEK_10 } from "./week-10";
import { WEEK_11 } from "./week-11";
import { WEEK_12 } from "./week-12";

/** "look after", v is "look-after-v": stable, because reviews are kept against it. */
export function wordId(en: string, pos: string): string {
  return `${en.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${pos}`;
}

/** Splits "# 1" and the lines under it, and gives each line its place. */
function parse(text: string, place: (section: number) => Pick<WrittenWord, "dayNo" | "setId">): WrittenWord[] {
  const words: WrittenWord[] = [];
  let section = 0;
  for (const line of text.trim().split("\n")) {
    if (line.startsWith("# ")) {
      section = Number(line.slice(2));
      continue;
    }
    const parts = line.split("|").map((part) => part.trim());
    const [en, pos, bn, meaning, example, exampleBn, goesWith] = parts as [string, string, string, string, string, string, string];
    if (parts.length !== 7) throw new Error(`A word needs seven parts: ${line}`);
    if (!PARTS_OF_SPEECH.includes(pos as PartOfSpeech)) throw new Error(`"${pos}" is no part of speech: ${line}`);
    words.push({
      id: wordId(en, pos),
      en,
      pos: pos as PartOfSpeech,
      bn,
      meaning,
      example,
      exampleBn,
      goesWith,
      ...place(section),
    });
  }
  return words;
}

const WEEKS = [
  WEEK_01,
  WEEK_02,
  WEEK_03,
  WEEK_04,
  WEEK_05,
  WEEK_06,
  WEEK_07,
  WEEK_08,
  WEEK_09,
  WEEK_10,
  WEEK_11,
  WEEK_12,
];

/** Twenty words for each lesson day. */
export const DAY_WORDS: WrittenWord[] = WEEKS.flatMap((text, i) =>
  parse(text, (lesson) => ({ dayNo: dayOfLesson(i * 6 + lesson), setId: null })),
);

/** Sixty words for each deck, twenty for each set: "people-1", "people-2", "people-3". */
export const DECK_WORDS: WrittenWord[] = DECKS.flatMap((deck) =>
  parse(DECK_TEXTS[deck.id] ?? "", (set) => ({ dayNo: null, setId: setId(deck.id, set) })),
);

export const WORDS: WrittenWord[] = [...DAY_WORDS, ...DECK_WORDS];
