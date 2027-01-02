import { STRATEGIES } from "@/features/practice/strategies";
import type { Text } from "@/lib/i18n";

/* Where in the app each weakness is worked on. The AI chooses from this list and cannot invent a page. */

export type Place = { href: string; name: Text; /** For the AI: what it trains. */ trains: string };

const p = (href: string, en: string, bn: string, trains: string): Place => ({ href, name: { en, bn }, trains });

export const PLACES: Record<string, Place> = {
  ...Object.fromEntries(
    STRATEGIES.map((strategy) => [
      `drill_${strategy.types[0]}`,
      {
        href: `/practice/${strategy.types[0]}`,
        name: { en: `Drill: ${strategy.name.en}`, bn: `Drill: ${strategy.name.bn}` },
        trains: `question type "${strategy.name.en}"`,
      },
    ]),
  ),
  prove: p("/reading/prove", "Prove it", "প্রমাণ দিন", "True/False/Not Given, finding the sentence that proves it"),
  find: p("/reading/find", "Find it", "খুঁজে বের করুন", "scanning: finding the right place quickly in Reading"),
  five_reads: p("/reading/five", "Five reads", "পাঁচবার পড়া", "reading speed, unfinished passages"),
  same_meaning: p("/reading/same", "Same meaning", "একই অর্থ", "recognising paraphrase in Reading"),
  long_sentences: p("/reading/unpack", "Long sentences", "লম্বা sentence", "understanding long sentences in Reading"),
  traps: p("/listening/traps", "Which one stayed?", "কোনটা টিকল?", "Listening answers that are first said and then corrected"),
  small_words: p("/listening/small", "Small words", "ছোট শব্দ", "hearing weak words in fast speech"),
  ear: p("/listening/ear", "Your lost moments", "আপনার হারানো মুহূর্ত", "hearing again the exact seconds where Listening marks were lost"),
  dictation: p("/dictation", "Dictation", "Dictation", "spelling, names and numbers in Listening"),
  essay: p("/writing", "Write again, better", "আবার লিখুন, আরও ভালো করে", "task response and planning of essays and Task 1"),
  paraphrase: p("/paraphrase", "Paraphrasing", "Paraphrasing", "saying the same with other words in Writing"),
  collocations: p("/collocations", "Words that go together", "যে শব্দ একসাথে চলে", "word choice and natural word partners"),
  slips: p("/common-mistakes", "Slip Hunter", "Slip Hunter", "grammar slips in one's own sentences: articles, tenses, agreement"),
  grammar: p("/grammar", "Grammar", "Grammar", "grammar lessons from A1 to C2 and the level check"),
  laps: p("/speaking/laps", "Three laps", "তিন চক্কর", "fluency: fewer and shorter stops in speech"),
  quick: p("/speaking/quick", "Quick answers", "ঝটপট উত্তর", "short or late answers in Speaking Part 1"),
  describe: p("/speaking/describe", "Say it without the word", "শব্দটা না বলে বোঝান", "going on when a word is missing in speech"),
  talk: p("/talk", "Talk with the examiner", "Examiner-এর সাথে কথা", "longer answers and follow-up questions in Speaking Part 3"),
  sounds: p("/pronunciation", "Pronunciation Lab", "Pronunciation Lab", "sounds and word stress that are hard to understand"),
  mistakes: p("/mistakes", "Mistakes", "ভুলের খাতা", "going over the wrong answers of this test"),
  words: p("/words", "Words", "শব্দ", "vocabulary in general"),
};

/** The place for one kind of question. Notes, forms and tables are one kind with three layouts. */
export function placeOfType(type: string): { key: string; name: Text } | null {
  const strategy = STRATEGIES.find((one) => (one.types as string[]).includes(type));
  return strategy ? { key: `drill_${strategy.types[0]}`, name: strategy.name } : null;
}
