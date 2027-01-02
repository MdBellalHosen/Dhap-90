export const PARTS_OF_SPEECH = ["n", "v", "adj", "adv", "prep", "conj", "phr"] as const;
export type PartOfSpeech = (typeof PARTS_OF_SPEECH)[number];

export const POS_NAMES: Record<PartOfSpeech, string> = {
  n: "noun",
  v: "verb",
  adj: "adjective",
  adv: "adverb",
  prep: "preposition",
  conj: "conjunction",
  phr: "phrase",
};

/** Own words may come without a part of speech. They are kept as "phr", and nothing is shown. */
export function posName(word: { en: string; pos: PartOfSpeech }): string {
  return word.pos === "phr" && !word.en.includes(" ") ? "" : POS_NAMES[word.pos];
}

/** "noun", "Noun" and "n" are all the same in a file. */
export function readPos(text: string): PartOfSpeech {
  const asked = text.trim().toLowerCase().replace(/\.$/, "");
  return PARTS_OF_SPEECH.find((pos) => pos === asked || POS_NAMES[pos] === asked) ?? "phr";
}

/** A word as it is written in content/words. */
export type WrittenWord = {
  id: string;
  en: string;
  pos: PartOfSpeech;
  bn: string;
  meaning: string;
  example: string;
  exampleBn: string;
  goesWith: string;
  /** One of the two is always there: the plan day, or the set of a deck. */
  dayNo: number | null;
  setId: string | null;
};
