import { wordsOf } from "@/features/scoring/rules";
import type { Text } from "@/lib/i18n";

const SENTENCE = /[.!?]+(?:\s|$)/g;
/** Years and the number of stages are fine. Exact figures belong in the paragraphs below. */
const FIGURE = /\d+(?:[.,]\d+)?\s*(?:%|per ?cent|million|thousand|tonnes|litres|grams)|\b\d{1,3}(?:[.,]\d+)+\b/i;

/** What a program can see in an overview. Whether it is true, only a reader can say. */
export function checkOverview(text: string): { ok: boolean; text: Text }[] {
  const words = wordsOf(text).length;
  const sentences = (text.trim().match(SENTENCE) ?? []).length || 1;
  return [
    {
      ok: /^\s*(overall|in general|it is clear|it can be seen|in summary|generally)\b/i.test(text),
      text: { en: "It begins with Overall, so the examiner finds it at once.", bn: "Overall দিয়ে শুরু, তাই examiner সাথে সাথে খুঁজে পান।" },
    },
    {
      ok: !FIGURE.test(text),
      text: { en: "It has no exact numbers.", bn: "এতে নির্দিষ্ট সংখ্যা নেই।" },
    },
    {
      ok: sentences <= 3 && words <= 70,
      text: { en: "It is short: one to three sentences.", bn: "ছোট: এক থেকে তিন sentence।" },
    },
    {
      ok: !/\b(because|since people|due to|i think|in my opinion|should)\b/i.test(text),
      text: { en: "It gives no reasons or opinions that the picture does not show.", bn: "ছবিতে নেই এমন কারণ বা মত এতে নেই।" },
    },
    {
      ok: /\b(while|whereas|but|although|compared|than|most|least|largest|highest|lowest|main|biggest|smallest|more|fewer|less|stages?|steps?|replaced|became|changed)\b/i.test(text),
      text: { en: "It compares, or names the biggest change.", bn: "তুলনা আছে, বা সবচেয়ে বড় পরিবর্তনের কথা আছে।" },
    },
  ];
}
