import type { Text } from "@/lib/i18n";

/** Which part of the exam a deck helps first. */
export type DeckFor = "listening" | "reading" | "writing" | "speaking";

export type Deck = { id: string; level: string; helps: DeckFor[]; name: Text };

export const SETS = [1, 2, 3] as const;

/**
 * Sixty words each, in three sets of twenty, outside the 90 days: nobody has to learn them on a certain day.
 * They stand in the order in which they are worth learning. The words are in content/words.
 */
export const DECKS: Deck[] = [
  { id: "people", level: "A2-B1", helps: ["speaking", "listening"], name: { en: "People and feelings", bn: "মানুষ আর অনুভূতি" } },
  { id: "home", level: "A2-B1", helps: ["listening", "speaking"], name: { en: "House and housework", bn: "বাড়ি আর ঘরের কাজ" } },
  { id: "places", level: "A2-B1", helps: ["listening"], name: { en: "Places, maps and directions", bn: "জায়গা, map আর দিক" } },
  { id: "measures", level: "B1", helps: ["listening", "writing"], name: { en: "Numbers, sizes and times", bn: "সংখ্যা, মাপ আর সময়" } },
  { id: "services", level: "B1", helps: ["listening"], name: { en: "Booking, paying, complaining", bn: "Booking, টাকা দেওয়া, অভিযোগ" } },
  { id: "body", level: "B1", helps: ["listening", "reading"], name: { en: "Body, food and health", bn: "শরীর, খাবার আর স্বাস্থ্য" } },
  { id: "campus", level: "B1-B2", helps: ["listening"], name: { en: "University and study", bn: "বিশ্ববিদ্যালয় আর পড়াশোনা" } },
  { id: "weather", level: "B1-B2", helps: ["reading", "listening"], name: { en: "Weather, animals and plants", bn: "আবহাওয়া, প্রাণী আর গাছ" } },
  { id: "linkers", level: "B1-B2", helps: ["writing", "listening"], name: { en: "Linking words and signposts", bn: "জোড়া লাগানোর আর পথ দেখানোর শব্দ" } },
  { id: "adverbs", level: "B1-B2", helps: ["reading", "writing"], name: { en: "How much, how often, how sure", bn: "কতটা, কত ঘন ঘন, কত নিশ্চিত" } },
  { id: "phrasal", level: "B1-B2", helps: ["listening", "speaking"], name: { en: "Phrasal verbs", bn: "Phrasal verb" } },
  { id: "verbs-1", level: "B2", helps: ["reading", "writing"], name: { en: "Academic verbs 1", bn: "Academic ক্রিয়া ১" } },
  { id: "nouns-1", level: "B2", helps: ["reading", "writing"], name: { en: "Academic nouns 1", bn: "Academic বিশেষ্য ১" } },
  { id: "adjectives-1", level: "B2", helps: ["reading", "writing"], name: { en: "Academic adjectives 1", bn: "Academic বিশেষণ ১" } },
  { id: "task-one", level: "B2", helps: ["writing"], name: { en: "Charts, processes and maps", bn: "Chart, process আর map" } },
  { id: "business", level: "B2", helps: ["listening", "writing"], name: { en: "Work and business", bn: "চাকরি আর ব্যবসা" } },
  { id: "society", level: "B2", helps: ["writing", "reading"], name: { en: "Law, news and society", bn: "আইন, খবর আর সমাজ" } },
  { id: "planet", level: "B2", helps: ["reading", "writing"], name: { en: "The planet and its energy", bn: "পৃথিবী আর তার শক্তি" } },
  { id: "life", level: "B2", helps: ["reading"], name: { en: "Living things", bn: "জীবজগৎ" } },
  { id: "past", level: "B2", helps: ["reading"], name: { en: "History and archaeology", bn: "ইতিহাস আর প্রত্নতত্ত্ব" } },
  { id: "mind", level: "B2", helps: ["reading", "speaking"], name: { en: "Mind, language and learning", bn: "মন, ভাষা আর শেখা" } },
  { id: "materials", level: "B2", helps: ["reading", "writing"], name: { en: "Materials and machines", bn: "উপকরণ আর যন্ত্র" } },
  { id: "natural", level: "B2-C1", helps: ["speaking"], name: { en: "Natural phrases for Speaking", bn: "Speaking-এর স্বাভাবিক phrase" } },
  { id: "exact", level: "B2-C1", helps: ["speaking", "writing"], name: { en: "One exact word instead of very", bn: "Very-র বদলে একটা ঠিক শব্দ" } },
  { id: "verbs-2", level: "C1", helps: ["reading", "writing"], name: { en: "Academic verbs 2", bn: "Academic ক্রিয়া ২" } },
  { id: "nouns-2", level: "C1", helps: ["reading", "writing"], name: { en: "Academic nouns 2", bn: "Academic বিশেষ্য ২" } },
  { id: "adjectives-2", level: "C1", helps: ["reading", "writing"], name: { en: "Academic adjectives 2", bn: "Academic বিশেষণ ২" } },
];

export const setId = (deck: string, set: number) => `${deck}-${set}`;

/** "verbs-1-2" is the second set of the deck "verbs-1". */
export function readSet(id: string): { deck: Deck; set: number } | null {
  const at = id.lastIndexOf("-");
  const deck = DECKS.find((one) => one.id === id.slice(0, at));
  const set = SETS.find((one) => String(one) === id.slice(at + 1));
  return deck && set ? { deck, set } : null;
}
