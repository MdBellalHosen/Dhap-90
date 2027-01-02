import type { Text } from "@/lib/i18n";

/* Which lesson belongs to which level. The levels follow the usual order of teaching, not an official list. */

export const LEVEL_IDS = ["A1", "A2", "B1", "B2", "C1", "C2"] as const;
export type LevelId = (typeof LEVEL_IDS)[number];

export type Level = { id: LevelId; name: Text; about: Text; lessons: string[] };

const g = (...numbers: number[]) => numbers.map((no) => `g-${String(no).padStart(2, "0")}`);
const x = (...numbers: number[]) => numbers.map((no) => `gx-${String(no).padStart(2, "0")}`);

export const LEVELS: Level[] = [
  {
    id: "A1",
    name: { en: "First sentences", bn: "প্রথম sentence" },
    about: { en: "Without these no sentence stands.", bn: "এগুলো ছাড়া কোনো sentence দাঁড়ায় না।" },
    lessons: [...g(1, 2, 3, 4, 5, 6, 7, 8, 9, 10), ...x(1, 2)],
  },
  {
    id: "A2",
    name: { en: "Everyday English", bn: "রোজকার ইংরেজি" },
    about: { en: "Past, future, comparing, and the small words.", bn: "অতীত, ভবিষ্যৎ, তুলনা আর ছোট শব্দগুলো।" },
    lessons: [...g(11, 12, 13, 14, 15, 16, 17, 18, 19, 21), ...x(3, 4, 5)],
  },
  {
    id: "B1",
    name: { en: "Clear and connected", bn: "পরিষ্কার আর জোড়া লাগানো" },
    about: { en: "Enough range for band 6, if the mistakes are few.", bn: "ভুল কম হলে band 6-এর জন্য যথেষ্ট।" },
    lessons: [...g(20, 22, 23, 24, 25, 26, 27, 28, 29, 31, 32, 33, 34, 35, 36, 41, 42), ...x(6, 7, 8, 9, 10)],
  },
  {
    id: "B2",
    name: { en: "Range for band 7", bn: "Band 7-এর বিস্তার" },
    about: { en: "Several kinds of complex sentence, most of them right.", bn: "নানা ধরনের জটিল sentence, বেশির ভাগই ঠিক।" },
    lessons: [...g(30, 37, 38, 39, 40, 43, 44, 45, 47, 48, 49, 50, 51, 52, 53, 54, 60), ...x(11, 12, 13, 14, 15, 16, 17, 18)],
  },
  {
    id: "C1",
    name: { en: "Control for band 8", bn: "Band 8-এর নিয়ন্ত্রণ" },
    about: { en: "Used freely, and without a mistake that repeats.", bn: "সহজে ব্যবহার, আর একই ভুল বারবার নয়।" },
    lessons: [...g(46, 55, 56, 57, 58, 59, 61, 62, 64, 65, 66), ...x(19, 20, 21, 22, 23)],
  },
  {
    id: "C2",
    name: { en: "The last steps", bn: "শেষ ধাপ" },
    about: { en: "Style, and hunting down your own mistakes.", bn: "ভঙ্গি, আর নিজের ভুল খুঁজে বের করা।" },
    lessons: [...g(63, 67, 68, 69, 70, 71, 72), ...x(24)],
  },
];

export const levelOf = (lesson: string): Level | undefined => LEVELS.find((level) => level.lessons.includes(lesson));

/** At this share of right answers a level counts as known. */
export const LEVEL_PASS = 0.7;
export const PER_LEVEL = 8;

/**
 * The mistakes that come back most often, with the lessons that cure them. The order follows a study of
 * college exam scripts from Dhaka (Khanom, 2014).
 */
export const TOP_MISTAKES: { name: Text; wrong: string; right: string; lessons: string[] }[] = [
  { name: { en: "Tense", bn: "Tense" }, wrong: "Yesterday I go to Sylhet.", right: "Yesterday I went to Sylhet.", lessons: ["g-12", "g-20", "g-67"] },
  { name: { en: "Plurals", bn: "বহুবচন" }, wrong: "Many student came.", right: "Many students came.", lessons: ["g-04", "g-15", "g-69"] },
  { name: { en: "Prepositions", bn: "Preposition" }, wrong: "He is good in English.", right: "He is good at English.", lessons: ["g-09", "g-42", "g-65"] },
  { name: { en: "Questions", bn: "প্রশ্ন বানানো" }, wrong: "Where you live?", right: "Where do you live?", lessons: ["g-08", "g-36"] },
  { name: { en: "Articles", bn: "Article" }, wrong: "She is teacher.", right: "She is a teacher.", lessons: ["g-05", "g-24", "g-64"] },
  { name: { en: "The wrong form of a word", bn: "শব্দের ভুল রূপ" }, wrong: "The develop is fast.", right: "The development is fast.", lessons: ["gx-06", "gx-07", "g-71"] },
  { name: { en: "Subject and verb", bn: "Subject আর verb" }, wrong: "My brother work in a bank.", right: "My brother works in a bank.", lessons: ["g-06", "g-22"] },
  { name: { en: "A missing or extra be", bn: "be বাদ পড়া বা বেশি হওয়া" }, wrong: "I am agree. He very tired.", right: "I agree. He is very tired.", lessons: ["g-02", "g-07"] },
  { name: { en: "Reported speech", bn: "অন্যের কথা বলা" }, wrong: "He said me that he is ill.", right: "He told me that he was ill.", lessons: ["g-34", "gx-04"] },
  { name: { en: "Half sentences", bn: "অর্ধেক sentence" }, wrong: "Because it is cheap.", right: "People buy it because it is cheap.", lessons: ["g-23", "g-18", "g-70"] },
];
