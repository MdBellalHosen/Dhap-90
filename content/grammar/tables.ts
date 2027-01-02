import type { Text } from "@/lib/i18n";

import { t } from "../helpers";

/* Things to look up, not to learn by heart: the page can be printed. */

export type Tense = { name: string; form: string; use: Text; example: [en: string, bn: string]; signs: string; lesson: string };

export const TENSES: { time: Text; tenses: Tense[] }[] = [
  {
    time: t("Present", "বর্তমান"),
    tenses: [
      { name: "Present simple", form: "work, works", use: t("Habits and facts. Also charts without a date.", "অভ্যাস আর সত্য। তারিখ ছাড়া chart-ও।"), example: ["She works in a bank.", "সে bank-এ চাকরি করে।"], signs: "every day, usually, often", lesson: "g-06" },
      { name: "Present continuous", form: "am, is, are + working", use: t("Now, or for a short time.", "এখন, বা অল্প কিছুদিনের জন্য।"), example: ["She is working from home this week.", "এই সপ্তাহে সে ঘর থেকে কাজ করছে।"], signs: "now, at the moment, this week", lesson: "g-07" },
      { name: "Present perfect", form: "have, has + worked", use: t("Past, but it matters now, or no time is named.", "অতীত, কিন্তু এখনও প্রাসঙ্গিক, বা সময় বলা নেই।"), example: ["She has worked in three countries.", "সে তিনটা দেশে কাজ করেছে।"], signs: "ever, never, already, yet, since, for", lesson: "g-19" },
      { name: "Present perfect continuous", form: "have, has been + working", use: t("Began in the past and is still going on. How long matters.", "আগে শুরু, এখনও চলছে। কতদিন সেটাই আসল।"), example: ["She has been working here since 2020.", "2020 থেকে সে এখানে কাজ করছে।"], signs: "for, since, all day, lately", lesson: "g-26" },
    ],
  },
  {
    time: t("Past", "অতীত"),
    tenses: [
      { name: "Past simple", form: "worked, went", use: t("Finished, at a known time. Charts with past years.", "শেষ হয়ে গেছে, সময় জানা। অতীত সালের chart।"), example: ["She worked there in 2019.", "2019 সালে সে সেখানে কাজ করত।"], signs: "yesterday, in 2019, ago, last year", lesson: "g-12" },
      { name: "Past continuous", form: "was, were + working", use: t("In the middle of it when something else happened.", "কাজটা চলছিল, তখন আরেকটা ঘটল।"), example: ["She was working when I called.", "আমি ফোন করার সময় সে কাজ করছিল।"], signs: "when, while, at nine", lesson: "g-13" },
      { name: "Past perfect", form: "had + worked", use: t("Before another past event.", "অতীতের আরেক ঘটনার আগে।"), example: ["She had left before I came.", "আমি আসার আগে সে চলে গিয়েছিল।"], signs: "before, after, by the time", lesson: "g-25" },
      { name: "Past perfect continuous", form: "had been + working", use: t("For some time before another past event.", "অতীতের আরেক ঘটনার আগে কিছুক্ষণ ধরে।"), example: ["She had been working for hours when I came.", "আমি আসার আগে সে কয়েক ঘণ্টা ধরে কাজ করছিল।"], signs: "for, since, until then", lesson: "gx-11" },
    ],
  },
  {
    time: t("Future", "ভবিষ্যৎ"),
    tenses: [
      { name: "will, going to", form: "will work, is going to work", use: t("Will: a guess or a decision now. Going to: already planned.", "Will: অনুমান, বা এখনই নেওয়া সিদ্ধান্ত। Going to: আগেই ঠিক করা।"), example: ["Prices will rise. I am going to apply.", "দাম বাড়বে। আমি আবেদন করব।"], signs: "tomorrow, next year, soon", lesson: "g-14" },
      { name: "Future continuous", form: "will be + working", use: t("In the middle of it at a time in the future.", "ভবিষ্যতের একটা সময়ে কাজটা চলতে থাকবে।"), example: ["At nine I will be working.", "নয়টায় আমি কাজ করতে থাকব।"], signs: "this time tomorrow, at nine", lesson: "gx-10" },
      { name: "Future perfect", form: "will have + worked", use: t("Finished before a time in the future. Forecasts in Task 1.", "ভবিষ্যতের একটা সময়ের আগেই শেষ। Task 1-এর পূর্বাভাস।"), example: ["By 2040 the number will have doubled.", "2040 সালের মধ্যে সংখ্যাটা দ্বিগুণ হয়ে যাবে।"], signs: "by 2040, by then", lesson: "gx-12" },
      { name: "Future perfect continuous", form: "will have been + working", use: t("How long it will have gone on by then. Rare.", "তখন পর্যন্ত কতদিন হবে। কম আসে।"), example: ["In May I will have been working here for ten years.", "মে মাসে এখানে আমার দশ বছর হবে।"], signs: "by, for", lesson: "gx-12" },
    ],
  },
];

/** What follows the word, by kind. */
export const PREPOSITIONS: { title: Text; rows: [phrase: string, bn: string][] }[] = [
  {
    title: t("Verb and preposition", "Verb আর preposition"),
    rows: [
      ["depend on", "নির্ভর করা"], ["consist of", "গঠিত হওয়া"], ["result in", "ফল হওয়া"], ["result from", "কারণে হওয়া"], ["apply for", "আবেদন করা"], ["belong to", "কারও হওয়া"],
      ["concentrate on", "মনোযোগ দেওয়া"], ["contribute to", "অবদান রাখা"], ["deal with", "সামলানো"], ["insist on", "জোর দেওয়া"], ["participate in", "অংশ নেওয়া"], ["prevent from", "বাধা দেওয়া"],
      ["provide with", "জোগান দেওয়া"], ["rely on", "ভরসা করা"], ["suffer from", "ভোগা"], ["benefit from", "উপকার পাওয়া"],
    ],
  },
  {
    title: t("Adjective and preposition", "Adjective আর preposition"),
    rows: [
      ["good at", "ভালো পারা"], ["interested in", "আগ্রহী"], ["responsible for", "দায়ী"], ["aware of", "সচেতন"], ["different from", "আলাদা"], ["similar to", "মতো"],
      ["famous for", "বিখ্যাত"], ["capable of", "সক্ষম"], ["harmful to", "ক্ষতিকর"], ["keen on", "আগ্রহী"], ["suitable for", "উপযোগী"], ["dependent on", "নির্ভরশীল"],
    ],
  },
  {
    title: t("Noun and preposition", "Noun আর preposition"),
    rows: [
      ["an increase in", "বৃদ্ধি (কিসের)"], ["an increase of 5%", "৫% বৃদ্ধি"], ["a solution to", "সমাধান"], ["the reason for", "কারণ"], ["an effect on", "প্রভাব"], ["a demand for", "চাহিদা"],
      ["a lack of", "অভাব"], ["access to", "পাওয়ার সুযোগ"], ["an advantage of", "সুবিধা"], ["the difference between", "পার্থক্য"], ["a need for", "প্রয়োজন"], ["damage to", "ক্ষতি"],
    ],
  },
];

export const LINKERS: { use: Text; speech: string; essay: string }[] = [
  { use: t("Add", "যোগ করা"), speech: "and, also, on top of that", essay: "in addition, moreover, furthermore" },
  { use: t("Contrast", "বিপরীত"), speech: "but, though, still", essay: "however, whereas, despite, nevertheless" },
  { use: t("Cause", "কারণ"), speech: "because, since, that's why", essay: "because of, due to, as a result of" },
  { use: t("Result", "ফল"), speech: "so, and then", essay: "therefore, consequently, as a result" },
  { use: t("Example", "উদাহরণ"), speech: "like, for example, say", essay: "such as, for instance, including" },
  { use: t("Condition", "শর্ত"), speech: "if, unless, as long as", essay: "provided that, otherwise" },
  { use: t("Order", "ক্রম"), speech: "first, then, after that", essay: "firstly, subsequently, finally" },
  { use: t("End", "শেষ"), speech: "so, all in all", essay: "in conclusion, overall" },
];

/** Four questions in this order decide every article. */
export const ARTICLES: { ask: Text; then: string; example: string }[] = [
  { ask: t("Is it a name, or a thing in general that you cannot count, or many things in general?", "নাম? নাকি সাধারণভাবে বলা, গোনা যায় না এমন জিনিস? নাকি সাধারণভাবে বহুবচন?"), then: "nothing", example: "Dhaka, water, children" },
  { ask: t("Do we both know which one, or is there only one?", "কোনটা তা দুজনেই জানি? নাকি একটাই আছে?"), then: "the", example: "the sun, the door, the best film" },
  { ask: t("Is it one thing, and new, and does it begin with a vowel sound?", "একটা, প্রথমবার বলছি, আর শুরু স্বরধ্বনি দিয়ে?"), then: "an", example: "an hour, an umbrella" },
  { ask: t("Is it one thing, and new?", "একটা, আর প্রথমবার বলছি?"), then: "a", example: "a book, a university" },
];
