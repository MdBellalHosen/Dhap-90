import type { QuestionType } from "@/features/tests/types";
import type { Text } from "@/lib/i18n";

/* How to answer each kind of question (PRD 5.6), and how often it comes up (PRD 5.2). */

const t = (en: string, bn: string): Text => ({ en, bn });

export type Strategy = {
  types: QuestionType[];
  name: Text;
  /** Share of the 1,440 Listening and 1,440 Reading questions in 36 recent practice tests. */
  share: { listening?: number; reading?: number };
  /** Where it usually appears. */
  where: Text;
  steps: Text[];
  trap: Text;
};

export const STRATEGIES: Strategy[] = [
  {
    types: ["notes", "table", "form"],
    name: t("Notes, form and table", "Notes, form ও table"),
    share: { listening: 52, reading: 14 },
    where: t("Listening Parts 1 and 4, Reading Passage 1", "Listening Part 1 ও 4, Reading Passage 1"),
    steps: [
      t("Read the notes first. Before each gap, decide what is missing: a name, a number, a noun or an adjective.", "আগে notes পড়ুন। প্রতিটা শূন্যস্থানে কী বসবে ঠিক করুন: নাম, সংখ্যা, noun নাকি adjective।"),
      t("The answers come in order. If you miss one, leave it and listen for the next heading.", "উত্তর ক্রমে আসে। একটা মিস হলে ছেড়ে দিন, পরের শিরোনামের জন্য কান খাড়া রাখুন।"),
      t("Write exactly the word you hear or see. Then check the spelling and the s at the end.", "যে শব্দ শুনেছেন বা দেখেছেন ঠিক সেটাই লিখুন। তারপর বানান আর শেষের s মিলিয়ে নিন।"),
    ],
    trap: t("The mark is lost on spelling, on the word limit, or on a missing plural s.", "নম্বর যায় বানানে, word limit-এ, কিংবা plural-এর s বাদ পড়ায়।"),
  },
  {
    types: ["mcq"],
    name: t("Multiple choice, one answer", "Multiple choice, এক উত্তর"),
    share: { listening: 18, reading: 8 },
    where: t("Listening Parts 2 and 3, Reading Passage 3", "Listening Part 2 ও 3, Reading Passage 3"),
    steps: [
      t("Read the question before the options, and underline what it really asks: why, what first, what now.", "Option-এর আগে প্রশ্ন পড়ুন, আর আসলে কী চাইছে দাগান: কেন, প্রথমে কী, এখন কী।"),
      t("Answer it in your own words, then find the option with the same meaning.", "নিজের ভাষায় উত্তর ভাবুন, তারপর একই অর্থের option খুঁজুন।"),
      t("Cross out the other two, and know why each is wrong.", "বাকি দুটো কাটুন, আর কেন ভুল তা জানুন।"),
    ],
    trap: t("All three options are usually mentioned. Hearing a word from an option proves nothing.", "সাধারণত তিনটা option-এর কথাই শোনা যায়। Option-এর একটা শব্দ শুনলেই সেটা ঠিক নয়।"),
  },
  {
    types: ["mcq_multi"],
    name: t("Multiple choice, two answers", "Multiple choice, দুই উত্তর"),
    share: { listening: 9, reading: 3 },
    where: t("Listening Parts 2 and 3, Reading Passage 2", "Listening Part 2 ও 3, Reading Passage 2"),
    steps: [
      t("Mark what makes the five options different from each other.", "পাঁচটা option-এর পার্থক্য কোথায় দাগান।"),
      t("Put a small tick or cross beside each one as you go.", "এগোতে এগোতে প্রতিটার পাশে টিক বা ক্রস দিন।"),
      t("Each right letter earns its own mark, and the order does not matter.", "প্রতিটা ঠিক অক্ষরে আলাদা নম্বর, ক্রমের কোনো প্রভাব নেই।"),
    ],
    trap: t("Stopping after the first right answer.", "একটা ঠিক উত্তর পেয়েই থেমে যাওয়া।"),
  },
  {
    types: ["matching"],
    name: t("Matching, from a box", "মেলানো, box থেকে"),
    share: { listening: 14 },
    where: t("Listening Parts 2 and 3", "Listening Part 2 ও 3"),
    steps: [
      t("Read the box first. Think of another way to say each option.", "আগে box পড়ুন। প্রতিটা option অন্যভাবে কীভাবে বলা যায় ভাবুন।"),
      t("The numbered items are heard in order. The letters in the box are not.", "নম্বর দেওয়া বিষয়গুলো ক্রমে আসে, box-এর অক্ষরগুলো নয়।"),
      t("Wait until the speaker has finished with one item before you choose.", "একটা বিষয়ে কথা শেষ হওয়া পর্যন্ত অপেক্ষা করে তারপর বাছুন।"),
    ],
    trap: t("Choosing an option because you heard exactly the same word.", "হুবহু একই শব্দ শুনে সেটা বেছে নেওয়া।"),
  },
  {
    types: ["map"],
    name: t("Map or plan", "Map বা নকশা"),
    share: { listening: 5 },
    where: t("Listening Part 2", "Listening Part 2"),
    steps: [
      t("Find where you are standing and which way you are facing.", "কোথায় দাঁড়িয়ে আছেন আর কোন দিকে তাকিয়ে, আগে ধরুন।"),
      t("Name the places that are already on the plan, because the speaker will use them.", "নকশায় যেসব জায়গার নাম দেওয়া আছে দেখে রাখুন, বক্তা সেগুলোই বলবেন।"),
      t("Follow the speaker with your finger: past, opposite, at the end of, on the corner.", "আঙুল দিয়ে বক্তার সাথে চলুন: past, opposite, at the end of, on the corner।"),
    ],
    trap: t("Mixing up left and right when the path turns.", "পথ ঘুরলে left আর right গুলিয়ে ফেলা।"),
  },
  {
    types: ["flow_chart"],
    name: t("Flow-chart", "Flow-chart"),
    share: { listening: 2 },
    where: t("Listening Part 3", "Listening Part 3"),
    steps: [
      t("Read every step before the recording starts, and see what changes from one to the next.", "Audio শুরুর আগে সব ধাপ পড়ুন, এক ধাপ থেকে পরের ধাপে কী বদলায় দেখুন।"),
      t("Listen for the words that move you on: first, then, after that, finally.", "পরের ধাপে যাওয়ার শব্দ শুনুন: first, then, after that, finally।"),
      t("If you are lost, find the last step you are sure of and go on from there.", "হারিয়ে গেলে শেষ যে ধাপে নিশ্চিত, সেখান থেকে আবার ধরুন।"),
    ],
    trap: t("Losing one step, and with it all the steps that follow.", "এক ধাপ হারিয়ে পরের সব ধাপ হারানো।"),
  },
  {
    types: ["tfng"],
    name: t("True, False, Not Given", "True, False, Not Given"),
    share: { reading: 17 },
    where: t("Reading Passage 1", "Reading Passage 1"),
    steps: [
      t("Split the statement into parts, and check each part against the text.", "Statement-টা টুকরো করুন, প্রতিটা অংশ লেখার সাথে মেলান।"),
      t("FALSE means the text says the opposite. NOT GIVEN means the text does not say.", "FALSE মানে লেখায় উল্টো কথা আছে। NOT GIVEN মানে লেখায় কিছু বলা নেই।"),
      t("The statements follow the order of the text.", "Statement-গুলো লেখার ক্রমেই আসে।"),
    ],
    trap: t("Answering from what you know about the world instead of from the text.", "লেখা থেকে নয়, নিজের জানা থেকে উত্তর দেওয়া।"),
  },
  {
    types: ["ynng"],
    name: t("Yes, No, Not Given", "Yes, No, Not Given"),
    share: { reading: 8 },
    where: t("Reading Passage 3", "Reading Passage 3"),
    steps: [
      t("Look for the writer's opinion, not for facts: I believe, sadly, it is hard to accept.", "তথ্য নয়, লেখকের মত খুঁজুন: I believe, sadly, it is hard to accept।"),
      t("Check who is speaking. The writer often reports a view and then disagrees with it.", "কার কথা দেখুন। লেখক প্রায়ই অন্যের মত বলে পরে দ্বিমত করেন।"),
      t("Watch small words such as rarely, only and never. They can turn the meaning round.", "Rarely, only, never-এর মতো ছোট শব্দে খেয়াল রাখুন। এরা অর্থ উল্টে দেয়।"),
    ],
    trap: t("Taking another person's view for the writer's own.", "অন্যের মতকে লেখকের মত ভাবা।"),
  },
  {
    types: ["match_info"],
    name: t("Matching information", "তথ্য মেলানো"),
    share: { reading: 11 },
    where: t("Reading Passage 2", "Reading Passage 2"),
    steps: [
      t("Do the other questions on the passage first. By then you will know the paragraphs.", "আগে ওই passage-এর অন্য প্রশ্ন করুন। ততক্ষণে paragraph-গুলো চেনা হয়ে যাবে।"),
      t("Look for the kind of detail: a reason, an example, a comparison, a date.", "কোন ধরনের তথ্য চাইছে দেখুন: কারণ, উদাহরণ, তুলনা, তারিখ।"),
      t("A letter can be used twice, and some paragraphs may not be used.", "একই অক্ষর দুবার আসতে পারে, কোনো paragraph বাদও যেতে পারে।"),
    ],
    trap: t("Expecting the answers to come in order. They do not.", "উত্তর ক্রমে আসবে ভাবা। আসে না।"),
  },
  {
    types: ["headings"],
    name: t("Matching headings", "Heading মেলানো"),
    share: { reading: 6 },
    where: t("Reading Passages 2 and 3", "Reading Passage 2 ও 3"),
    steps: [
      t("Read the paragraph, not the headings. Say its main point in one line.", "Heading নয়, paragraph পড়ুন। মূল কথাটা এক লাইনে বলুন।"),
      t("Then look for the heading that says the same thing.", "তারপর একই কথা বলে এমন heading খুঁজুন।"),
      t("Use each heading once, and do the easy paragraphs first.", "প্রতিটা heading একবারই লাগে। সহজ paragraph আগে করুন।"),
    ],
    trap: t("Choosing a heading because one word in it is also in the paragraph.", "একটা শব্দ মিলতেই heading বেছে নেওয়া।"),
  },
  {
    types: ["summary"],
    name: t("Summary, words from the text", "Summary, লেখা থেকে শব্দ"),
    share: { reading: 10 },
    where: t("Reading Passage 2", "Reading Passage 2"),
    steps: [
      t("Use the title to find the right part of the passage.", "শিরোনাম দেখে passage-এর ঠিক অংশটা খুঁজুন।"),
      t("Decide which part of speech each gap needs.", "প্রতিটা শূন্যস্থানে কোন part of speech লাগবে ঠিক করুন।"),
      t("Copy the word without changing it.", "শব্দটা না বদলে হুবহু তুলুন।"),
    ],
    trap: t("Changing the form of the word. If it must change, it is the wrong word.", "শব্দের রূপ বদলে লেখা। বদলাতে হলে বুঝবেন শব্দটাই ভুল।"),
  },
  {
    types: ["summary_bank"],
    name: t("Summary, words from a list", "Summary, তালিকা থেকে শব্দ"),
    share: { reading: 6 },
    where: t("Reading Passage 3", "Reading Passage 3"),
    steps: [
      t("Use grammar first: which words in the list can stand in this gap at all?", "আগে grammar: তালিকার কোন শব্দগুলো এই শূন্যস্থানে আদৌ বসতে পারে?"),
      t("Find the sentence in the passage, and understand it.", "Passage-এ বাক্যটা খুঁজে অর্থ বুঝুন।"),
      t("Choose the word from the list with that meaning.", "তালিকা থেকে সেই অর্থের শব্দ বাছুন।"),
    ],
    trap: t("Looking for the same word. The list has synonyms, not the words of the text.", "একই শব্দ খোঁজা। তালিকায় থাকে synonym, লেখার আসল শব্দ নয়।"),
  },
  {
    types: ["features"],
    name: t("Matching people or things", "ব্যক্তি বা বিষয় মেলানো"),
    share: { reading: 7 },
    where: t("Reading Passages 2 and 3", "Reading Passage 2 ও 3"),
    steps: [
      t("Mark every name in the passage before you read the statements.", "Statement পড়ার আগে passage-এর সব নাম দাগান।"),
      t("Read around each name: the idea may come before the name or after it.", "প্রতিটা নামের আগে-পরে পড়ুন: কথাটা নামের আগেও থাকতে পারে, পরেও।"),
      t("Check whether a letter can be used more than once.", "একই অক্ষর একাধিকবার চলে কিনা দেখুন।"),
    ],
    trap: t("Forgetting that one person can be the answer twice.", "একজন দুবার উত্তর হতে পারেন, সেটা ভুলে যাওয়া।"),
  },
  {
    types: ["sentence"],
    name: t("Sentence completion", "Sentence পূরণ"),
    share: { reading: 5 },
    where: t("Reading Passage 2", "Reading Passage 2"),
    steps: [
      t("Find the place with a name, a number or another word that cannot change.", "নাম, সংখ্যা বা যে শব্দ বদলায় না, তা দিয়ে জায়গাটা খুঁজুন।"),
      t("Take the exact words from the text.", "লেখা থেকে হুবহু শব্দ নিন।"),
      t("Read the whole sentence again. It must be correct English.", "পুরো sentence আবার পড়ুন। শুদ্ধ English হতে হবে।"),
    ],
    trap: t("Writing more words than the limit allows.", "সীমার চেয়ে বেশি শব্দ লেখা।"),
  },
  {
    types: ["endings"],
    name: t("Sentence endings", "Sentence-এর শেষ অংশ"),
    share: { reading: 2 },
    where: t("Reading Passages 2 and 3", "Reading Passage 2 ও 3"),
    steps: [
      t("Understand the first half, and find it in the text.", "প্রথম অংশ বুঝে লেখায় সেটা খুঁজুন।"),
      t("Finish the sentence yourself before you look at the endings.", "শেষ অংশগুলো দেখার আগে নিজে sentence-টা শেষ করুন।"),
      t("The sentences follow the order of the text.", "Sentence-গুলো লেখার ক্রমেই আসে।"),
    ],
    trap: t("An ending that fits the grammar but not the meaning.", "যে শেষ অংশ grammar-এ মেলে, অর্থে মেলে না।"),
  },
  {
    types: ["diagram", "short_answer"],
    name: t("Diagram labels and short answers", "ছবির অংশ ও ছোট উত্তর"),
    share: { reading: 1 },
    where: t("Reading Passage 1, rarely", "Reading Passage 1, কমই আসে"),
    steps: [
      t("Read the title and the labels that are already there.", "ছবির নাম আর যা আগে থেকে লেখা আছে তা পড়ুন।"),
      t("Find the sentences that describe the object, and follow them on the picture.", "যে বাক্যগুলো জিনিসটার বর্ণনা দেয় তা খুঁজে ছবির সাথে মেলান।"),
      t("Answer with the words of the text, and nothing more.", "শুধু লেখার শব্দ দিয়ে উত্তর দিন, তার বেশি নয়।"),
    ],
    trap: t("Writing a whole sentence when one or two words are wanted.", "এক-দুই শব্দ চাইলে পুরো sentence লেখা।"),
  },
];

export function strategyFor(type: string): Strategy | undefined {
  return STRATEGIES.find((strategy) => (strategy.types as string[]).includes(type));
}
