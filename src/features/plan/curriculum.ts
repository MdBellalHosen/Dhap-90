import type { Text } from "@/lib/i18n";

import type { PlanDay, PlanTask, Skill } from "./types";

/* The 90-day schedule from PRD.md, section 6.2. */

type Main = "listening" | "reading" | "writing" | "speaking";
type Row = [grammar: Text, main: Main, mainTopic: Text, second: Main, secondTopic: Text];
type Week = { level: string; topic: Text; rows: Row[] };

const t = (en: string, bn: string): Text => ({ en, bn });
const L = "listening";
const R = "reading";
const W = "writing";
const S = "speaking";

export const MODULES: { no: number; title: Text; exit: Text }[] = [
  {
    no: 0,
    title: t("Meet IELTS", "IELTS চেনা"),
    exit: t("Score 8 out of 10 in the quiz", "১০ প্রশ্নের quiz-এ ৮টা ঠিক"),
  },
  {
    no: 1,
    title: t("Foundation", "ভিত্তি"),
    exit: t(
      "Average 80% in grammar quizzes, and 6 out of 10 in Listening Part 1",
      "Grammar quiz-এ গড়ে ৮০%, আর Listening Part 1-এ ১০টায় ৬টা",
    ),
  },
  {
    no: 2,
    title: t("Bridge", "সেতু"),
    exit: t(
      "16 or more in both Listening and Reading in Full Mock 1",
      "Full Mock 1-এ Listening ও Reading দুটোতেই ১৬ বা বেশি",
    ),
  },
  {
    no: 3,
    title: t("IELTS core", "IELTS মূল অংশ"),
    exit: t(
      "23 or more in both Listening and Reading in Full Mock 2",
      "Full Mock 2-এ Listening ও Reading দুটোতেই ২৩ বা বেশি",
    ),
  },
  {
    no: 4,
    title: t("Advanced", "Advanced"),
    exit: t("75% or more in the weekly tests", "সাপ্তাহিক test-এ ৭৫% বা বেশি"),
  },
  {
    no: 5,
    title: t("Exam ready", "পরীক্ষার প্রস্তুতি"),
    exit: t(
      "35 or more in both Listening and Reading",
      "Listening ও Reading দুটোতেই ৩৫ বা বেশি",
    ),
  },
];

const WEEKS: Week[] = [
  {
    level: "A1",
    topic: t("Home, family and daily life", "বাড়ি, পরিবার, দৈনন্দিন জীবন"),
    rows: [
      [t("Sentence order: subject, verb, object", "Sentence-এর ক্রম: বাংলায় verb শেষে, English-এ মাঝে"), L, t("Names, numbers and spelling", "নাম, নম্বর ও বানান শুনে লেখা"), R, t("Short notices", "ছোট notice পড়া")],
      [t("be: am, is, are", "be: am, is, are"), R, t("Finding simple facts", "সহজ তথ্য খোঁজা"), S, t("Introducing yourself", "নিজের পরিচয় দেওয়া")],
      [t("Pronouns and possessives", "Pronoun ও possessive"), W, t("Short, correct sentences", "শুদ্ধ ছোট sentence"), L, t("Dates and times", "তারিখ ও সময়")],
      [t("Singular and plural nouns", "Singular ও plural"), S, t("Part 1: home and family", "Part 1: বাড়ি ও পরিবার"), W, t("A paragraph of five sentences", "পাঁচ sentence-এর একটা paragraph")],
      [t("a, an, the: the basics", "a, an, the: প্রাথমিক নিয়ম"), L, t("Easy notes completion", "সহজ notes-এর শূন্যস্থান পূরণ"), R, t("Finding the main idea", "মূল কথা ধরা")],
      [t("Present simple", "Present simple"), W, t("The topic sentence", "Topic sentence: paragraph-এর প্রথম কথা"), S, t("Your daily routine", "আপনার দৈনিক রুটিন")],
    ],
  },
  {
    level: "A1-A2",
    topic: t("Education and work", "পড়াশোনা ও কাজ"),
    rows: [
      [t("Present continuous or present simple", "Present continuous, নাকি present simple"), L, t("Part 1 notes and forms, word limits", "Part 1-এর notes ও form, শব্দের সীমা"), R, t("Skimming: reading fast for the gist", "Skimming: দ্রুত পড়ে মূল কথা বোঝা")],
      [t("Questions and negatives with do and does", "do, does দিয়ে প্রশ্ন ও না-বোধক"), R, t("Notes completion", "Notes-এর শূন্যস্থান পূরণ"), S, t("Part 1: study and work", "Part 1: পড়াশোনা ও কাজ")],
      [t("Prepositions of time and place", "সময় ও জায়গার preposition"), W, t("Point, reason, example", "কথা, কারণ, উদাহরণ"), L, t("Directions and places", "দিক ও জায়গা")],
      [t("there is, there are, have, has", "there is, there are, have, has"), S, t("Making answers longer", "উত্তর বড় করা"), W, t("Describing a picture or a place", "ছবি বা জায়গার বর্ণনা")],
      [t("can, must, should", "can, must, should"), L, t("Easy map labelling", "সহজ map-এ জায়গা চেনা"), R, t("Scanning: finding one detail", "Scanning: একটা তথ্য খুঁজে বের করা")],
      [t("Past simple", "Past simple"), W, t("Describing a simple table", "সহজ table-এর বর্ণনা"), S, t("Something that happened to you", "অতীতের একটা ঘটনা")],
    ],
  },
  {
    level: "A2",
    topic: t("Food and health", "খাবার ও স্বাস্থ্য"),
    rows: [
      [t("Past continuous", "Past continuous"), L, t("Notes completion", "Notes-এর শূন্যস্থান পূরণ"), R, t("Meeting True, False, Not Given", "True, False, Not Given-এর পরিচয়")],
      [t("Future: will and going to", "ভবিষ্যৎ: will ও going to"), R, t("True, False, Not Given", "True, False, Not Given"), S, t("Part 1: food and health", "Part 1: খাবার ও স্বাস্থ্য")],
      [t("Countable, uncountable and quantifiers", "গোনা যায়, যায় না: much, many, few, little"), W, t("Task 1: bar chart and the overview", "Task 1: bar chart ও overview"), L, t("Quantities and numbers", "পরিমাণ ও সংখ্যা")],
      [t("Comparatives and superlatives", "তুলনা: comparative ও superlative"), S, t("Part 2: your first one-minute talk", "Part 2: প্রথম ১ মিনিটের talk"), W, t("Sentences that compare", "তুলনার sentence")],
      [t("Adverbs and where they go", "Adverb ও তার জায়গা"), L, t("Multiple choice, one answer", "Multiple choice, একটা উত্তর"), R, t("Sentence completion", "Sentence পূরণ")],
      [t("because, so, although", "because, so, although"), W, t("Task 2: the four-paragraph essay", "Task 2: চার paragraph-এর essay"), S, t("Part 2: health", "Part 2: স্বাস্থ্য")],
    ],
  },
  {
    level: "A2-B1",
    topic: t("Transport and cities", "যানবাহন ও শহর"),
    rows: [
      [t("Present perfect", "Present perfect"), L, t("Table completion", "Table পূরণ"), R, t("Meeting matching headings", "Matching headings-এর পরিচয়")],
      [t("Present perfect or past simple", "Present perfect, নাকি past simple"), R, t("Matching headings", "Matching headings"), S, t("Part 2: an experience of yours", "Part 2: নিজের একটা অভিজ্ঞতা")],
      [t("Gerunds and infinitives", "Gerund ও infinitive"), W, t("Task 1: line graph", "Task 1: line graph"), L, t("Part 2: one person talking", "Part 2: একজনের কথা")],
      [t("Subject-verb agreement", "Subject ও verb-এর মিল"), S, t("Part 2: the full two minutes", "Part 2: পুরো ২ মিনিট"), W, t("Task 2: introduction and thesis", "Task 2: শুরু ও নিজের মত")],
      [t("Punctuation, fragments and run-ons", "যতিচিহ্ন, ভাঙা ও জোড়া লেগে যাওয়া sentence"), L, t("Parts 1 and 2, timed", "Part 1 ও 2, সময় ধরে"), R, t("Summary completion", "Summary পূরণ")],
      [t("Articles in full, and when to use none", "Article-এর পুরো নিয়ম, কখন কিছুই লাগে না"), W, t("Task 2: agree or disagree", "Task 2: একমত নাকি দ্বিমত"), S, t("Part 1, timed", "Part 1, সময় ধরে")],
    ],
  },
  {
    level: "B1",
    topic: t("Environment", "পরিবেশ"),
    rows: [
      [t("Past perfect", "Past perfect"), L, t("Part 3: matching", "Part 3: matching"), R, t("Meeting Yes, No, Not Given", "Yes, No, Not Given-এর পরিচয়")],
      [t("Present perfect continuous, tense review", "Present perfect continuous, সব tense ঝালাই"), R, t("Yes, No, Not Given", "Yes, No, Not Given"), S, t("Part 3: opinion and reason", "Part 3: মত ও কারণ")],
      [t("Zero and first conditional", "Zero ও first conditional"), W, t("Task 2: two questions, why and what to do", "Task 2: দুই প্রশ্ন, কেন ও কী করা যায়"), L, t("Flow-chart completion", "Flow-chart পূরণ")],
      [t("Second conditional", "Second conditional"), S, t("Part 3: imagined situations", "Part 3: কাল্পনিক পরিস্থিতি"), W, t("Task 2: body paragraphs", "Task 2: মাঝের paragraph")],
      [t("Passive: present and past", "Passive: present ও past"), L, t("Part 3: multiple choice", "Part 3: multiple choice"), R, t("Diagram labels", "ছবির অংশের নাম")],
      [t("Passive: process, perfect and modal", "Passive: process, perfect ও modal"), W, t("Task 1: process diagram", "Task 1: process-এর ছবি"), S, t("Parts 2 and 3: the environment", "Part 2 ও 3: পরিবেশ")],
    ],
  },
  {
    level: "B1",
    topic: t("Technology and media", "প্রযুক্তি ও গণমাধ্যম"),
    rows: [
      [t("Defining relative clauses", "Relative clause: কোনটা তা বোঝাতে"), L, t("Sentence completion", "Sentence পূরণ"), R, t("Meeting matching information", "Matching information-এর পরিচয়")],
      [t("Non-defining relative clauses", "Relative clause: বাড়তি তথ্য দিতে"), R, t("Matching information", "Matching information"), S, t("Part 2: describing an object", "Part 2: একটা জিনিসের বর্ণনা")],
      [t("Modals of probability and advice", "সম্ভাবনা ও পরামর্শের modal"), W, t("Task 1: maps and plans", "Task 1: map ও plan"), L, t("Part 3: what each speaker thinks", "Part 3: কে কী মনে করে")],
      [t("Reported speech and reporting verbs", "অন্যের কথা জানানো"), S, t("Saying the question in your own words", "প্রশ্নটা নিজের ভাষায় বলা"), W, t("Task 2: discuss both views, planning", "Task 2: দুই পক্ষের মত, পরিকল্পনা")],
      [t("Linking words", "কথা জোড়ার শব্দ"), L, t("Part 4: notes completion", "Part 4: notes-এর শূন্যস্থান পূরণ"), R, t("Matching features", "Matching features")],
      [t("Indirect questions and question tags", "ঘুরিয়ে প্রশ্ন ও question tag"), W, t("Task 2: discuss both views, full essay", "Task 2: দুই পক্ষের মত, পুরো essay"), S, t("Part 3: technology", "Part 3: প্রযুক্তি")],
    ],
  },
  {
    level: "B2",
    topic: t("Society, crime and government", "সমাজ, অপরাধ ও সরকার"),
    rows: [
      [t("Third conditional", "Third conditional"), L, t("Part 4: notes completion", "Part 4: notes-এর শূন্যস্থান পূরণ"), R, t("Multiple choice", "Multiple choice")],
      [t("Mixed conditionals, unless, provided", "দুই সময়ের conditional, unless, provided"), R, t("Spotting distractors", "ভুল পথে নেওয়া option চেনা"), S, t("Part 2: a decision you made", "Part 2: অতীতের একটা সিদ্ধান্ত")],
      [t("Noun clauses: that, what, whether", "Sentence-এর ভেতরে sentence: that, what, whether"), W, t("Task 2: advantages and disadvantages", "Task 2: সুবিধা ও অসুবিধা"), L, t("Synonyms and distractors", "সমার্থক শব্দ ও ফাঁদ")],
      [t("Contrast: despite, whereas", "বৈপরীত্য: despite, whereas"), S, t("Part 3: comparing two sides", "Part 3: দুই পক্ষের তুলনা"), W, t("Task 1: pie chart", "Task 1: pie chart")],
      [t("Purpose and result clauses", "উদ্দেশ্য ও ফলের clause"), L, t("Multiple choice, several answers", "Multiple choice, একাধিক উত্তর"), R, t("Matching sentence endings", "Sentence-এর শেষ অংশ মেলানো")],
      [t("Dependent prepositions", "নির্দিষ্ট শব্দের সাথে নির্দিষ্ট preposition"), W, t("Task 2: positive or negative development", "Task 2: ভালো পরিবর্তন, নাকি খারাপ"), S, t("Part 3: crime and law", "Part 3: অপরাধ ও আইন")],
    ],
  },
  {
    level: "B2",
    topic: t("Economy and business", "অর্থনীতি ও ব্যবসা"),
    rows: [
      [t("Grammar for trends and data", "ওঠা-নামা ও তথ্যের grammar"), L, t("Part 4 at a faster pace", "Part 4, দ্রুত গতিতে"), R, t("Passage 1 in 18 minutes", "Passage 1, ১৮ মিনিটে")],
      [t("Advanced comparison", "উন্নত তুলনা"), R, t("Passage 2, timed", "Passage 2, সময় ধরে"), S, t("Part 2 with comparisons", "Part 2, তুলনা সহ")],
      [t("Complex noun phrases", "লম্বা noun phrase"), W, t("Task 1: two charts together", "Task 1: একসাথে দুটো chart"), L, t("Data inside a talk", "কথার ভেতরের তথ্য")],
      [t("Nominalisation: verbs into nouns", "Nominalisation: verb থেকে noun"), S, t("Less common words, used naturally", "কম প্রচলিত শব্দ, স্বাভাবিকভাবে"), W, t("Task 2: developing an idea", "Task 2: একটা যুক্তি বড় করা")],
      [t("Hedging: may, tends to, is likely to", "সাবধানে বলা: may, tends to, is likely to"), L, t("All 40 questions", "পুরো ৪০টা প্রশ্ন"), R, t("Passage 3", "Passage 3")],
      [t("Parallel structure", "একই ধাঁচের গঠন"), W, t("Tasks 1 and 2 in 60 minutes", "Task 1 ও 2, ৬০ মিনিটে"), S, t("A full 11 to 14 minute test", "পুরো ১১-১৪ মিনিটের test")],
    ],
  },
  {
    level: "B2-C1",
    topic: t("Science and research", "বিজ্ঞান ও গবেষণা"),
    rows: [
      [t("Reduced relative clauses", "সংক্ষিপ্ত relative clause"), L, t("Your weakest question type", "যে ধরনে সবচেয়ে দুর্বল"), R, t("Inference: what is meant, not said", "না বলা কথা বোঝা")],
      [t("Participle clauses", "-ing আর participle দিয়ে কথা জোড়া"), R, t("A full test in 60 minutes", "পুরো test, ৬০ মিনিটে"), S, t("Speaking with fewer pauses", "কম থেমে বলা")],
      [t("Phrasal verbs", "Phrasal verb: ছোট শব্দে নতুন অর্থ"), W, t("Raise one of your essays by a band", "নিজের একটা essay এক band ওপরে তোলা"), L, t("Different accents", "নানা রকম accent")],
      [t("Causative: have something done", "অন্যকে দিয়ে করানো: have something done"), S, t("Part 3: deeper answers", "Part 3: গভীর উত্তর"), W, t("Task 1: a sharper overview", "Task 1: আরও ভালো overview")],
      [t("wish, if only, would rather", "wish, if only, would rather"), L, t("Marks lost to spelling and plurals", "বানান ও plural-এ হারানো mark"), R, t("Your weakest question type", "যে ধরনে সবচেয়ে দুর্বল")],
      [t("Reference and substitution", "আগের কথার বদলে this, such, one"), W, t("Task 2: timed, then rewritten", "Task 2: সময় ধরে, তারপর নতুন করে"), S, t("Part 2: telling a story", "Part 2: গল্প বলা")],
    ],
  },
  {
    level: "C1",
    topic: t("Culture, history and the arts", "সংস্কৃতি, ইতিহাস ও শিল্প"),
    rows: [
      [t("Inversion", "Inversion: জোর দিতে ক্রম বদল"), L, t("A full test with the 2-minute check", "পুরো test, শেষে ২ মিনিট দেখে নেওয়া"), R, t("Speed and accuracy", "গতি ও নির্ভুলতা")],
      [t("Cleft sentences", "Cleft sentence: আসল কথায় আলো ফেলা"), R, t("A full test in 60 minutes", "পুরো test, ৬০ মিনিটে"), S, t("Stress and intonation", "জোর ও সুর")],
      [t("Fronting and emphasis", "সামনে এনে জোর দেওয়া"), W, t("Task 1 in 20 minutes", "Task 1, ২০ মিনিটে"), L, t("Hard Parts 3 and 4", "কঠিন Part 3 ও 4")],
      [t("Ellipsis: leaving words out", "Ellipsis: শব্দ বাদ দিয়ে বলা"), S, t("A cue card you have never seen", "অচেনা cue card"), W, t("Task 2 in 40 minutes", "Task 2, ৪০ মিনিটে")],
      [t("The subjunctive and formal structures", "Subjunctive ও formal গঠন"), L, t("Your weakest question type", "যে ধরনে সবচেয়ে দুর্বল"), R, t("Recognising paraphrase", "অন্যভাবে বলা কথা চেনা")],
      [t("The impersonal passive", "It is believed that ধরনের passive"), W, t("A formal essay", "Formal ভাষায় essay"), S, t("Part 3: abstract topics", "Part 3: বিমূর্ত বিষয়")],
    ],
  },
  {
    level: "C1-C2",
    topic: t("Globalisation, language and space", "বিশ্বায়ন, ভাষা ও মহাকাশ"),
    rows: [
      [t("Controlling register", "কোথায় কতটা formal"), L, t("A full test", "পুরো test"), R, t("Passages 2 and 3 in 40 minutes", "Passage 2 ও 3, ৪০ মিনিটে")],
      [t("Cohesion without too many connectors", "বেশি connector ছাড়াই কথা জোড়া"), R, t("A full test in 60 minutes", "পুরো test, ৬০ মিনিটে"), S, t("A full test, then read your transcript", "পুরো test, তারপর নিজের কথা পড়ে দেখা")],
      [t("Sentence variety", "নানা রকম sentence"), W, t("Both tasks in 60 minutes", "দুই task, ৬০ মিনিটে"), L, t("Shadowing a Part 4 talk", "Part 4 শুনে সাথে সাথে বলা")],
      [t("Advanced use of articles", "Article-এর উন্নত ব্যবহার"), S, t("Your weakest criterion", "সবচেয়ে দুর্বল দিক"), W, t("Rewriting an old essay", "পুরোনো essay নতুন করে")],
      [t("Noun and preposition patterns", "Noun-এর সাথে preposition"), L, t("Your weakest question type", "যে ধরনে সবচেয়ে দুর্বল"), R, t("Your weakest question type", "যে ধরনে সবচেয়ে দুর্বল")],
      [t("Semicolon, colon and dash", "Semicolon, colon ও dash"), W, t("Task 2 on an unfamiliar topic", "Task 2, অচেনা বিষয়ে"), S, t("An unfamiliar cue card", "অচেনা cue card")],
    ],
  },
  {
    level: "C1-C2",
    topic: t("Review of every topic", "সব topic আবার"),
    rows: [
      [t("Editing: tenses", "নিজের লেখা ঠিক করা: tense"), L, t("A full test", "পুরো test"), R, t("Redo your past mistakes", "আগের ভুলগুলো আবার করা")],
      [t("Editing: articles and prepositions", "নিজের লেখা ঠিক করা: article ও preposition"), R, t("A full test in 60 minutes", "পুরো test, ৬০ মিনিটে"), S, t("A full test", "পুরো test")],
      [t("Editing: agreement and plurals", "নিজের লেখা ঠিক করা: verb-এর মিল ও plural"), W, t("Both tasks in 60 minutes", "দুই task, ৬০ মিনিটে"), L, t("Redo your past mistakes", "আগের ভুলগুলো আবার করা")],
      [t("Editing: sentence structure", "নিজের লেখা ঠিক করা: sentence-এর গঠন"), S, t("Compare yourself with Day 1", "Day 1-এর নিজের সাথে তুলনা"), W, t("Task 1: every type once", "Task 1: সব ধরন একবার করে")],
      [t("Editing: word choice", "নিজের লেখা ঠিক করা: শব্দ বাছাই"), L, t("Part 4", "Part 4"), R, t("Passage 3", "Passage 3")],
      [t("A whole essay without errors", "ভুল ছাড়া একটা পুরো essay"), W, t("Your last full Task 2", "শেষ পূর্ণ Task 2"), S, t("Part 3", "Part 3")],
    ],
  },
];

const FULL_MOCK_WEEKS: Record<number, number> = { 4: 1, 8: 2, 12: 3 };

function moduleForWeek(week: number): number {
  if (week <= 2) return 1;
  if (week <= 4) return 2;
  if (week <= 8) return 3;
  if (week <= 11) return 4;
  return 5;
}

function task(
  key: string,
  skill: Skill,
  title: Text,
  minutes: number,
  shortMinutes = minutes,
  required = true,
): PlanTask {
  return { key, skill, title, minutes, shortMinutes, required };
}

/** Academic describes pictures in Task 1, General Training writes letters. By day and place in the day. */
const LETTER_DAYS: Record<string, Text> = {
  "13-main": t("Task 1: what a letter looks like", "Task 1: চিঠি কেমন হয়"),
  "17-main": t("Task 1: covering the three points", "Task 1: তিনটা কথাই বলা"),
  "24-main": t("Task 1: a formal complaint", "Task 1: formal অভিযোগের চিঠি"),
  "34-main": t("Task 1: asking an office for something", "Task 1: অফিসের কাছে কিছু চাওয়া"),
  "38-main": t("Task 1: a semi-formal letter", "Task 1: semi-formal চিঠি"),
  "46-second": t("Task 1: a letter to a friend", "Task 1: বন্ধুকে চিঠি"),
  "52-main": t("Task 1: one message, three tones", "Task 1: এক কথা, তিন রকম সুর"),
  "60-second": t("Task 1: first and last lines", "Task 1: শুরু আর শেষের লাইন"),
  "66-main": t("Task 1: a letter in 20 minutes", "Task 1: ২০ মিনিটে চিঠি"),
  "81-second": t("Task 1: each kind of letter once", "Task 1: প্রতিটা ধরনের চিঠি একবার"),
};

function lessonTasks([grammar, main, mainTopic, second, secondTopic]: Row, topic: Text, dayNo: number) {
  const tasks = [
    task("grammar", "grammar", grammar, 30, 15),
    task("main", main, mainTopic, 60, 35),
    task("second", second, secondTopic, 40, 15, false),
    task("words", "words", t(`20 new words: ${topic.en}`, `নতুন ২০টা শব্দ: ${topic.bn}`), 20, 10),
    task("mistakes", "mistakes", t("Write down today's mistakes", "আজকের ভুলগুলো লিখে রাখা"), 10, 5, false),
  ].map((one) => {
    const general = LETTER_DAYS[`${dayNo}-${one.key}`];
    return general ? { ...one, general } : one;
  });
  // There is nothing to look back at on the first day.
  return dayNo === 1
    ? tasks
    : [task("review", "review", t("Old words and old mistakes", "পুরোনো শব্দ ও পুরোনো ভুল"), 20, 10, false), ...tasks];
}

const WEEKLY_TEST_TASKS = [
  task("listening", L, t("20 questions, played once", "২০টা প্রশ্ন, audio একবার"), 15),
  task("reading", R, t("One passage, 13 questions", "একটা passage, ১৩টা প্রশ্ন"), 20),
  task("writing", W, t("One task", "একটা task"), 35),
  task("speaking", S, t("Part 2: a two-minute talk", "Part 2: ২ মিনিটের talk"), 5),
];

const FULL_MOCK_TASKS = [
  task("listening", L, t("40 questions, then 2 minutes to check", "৪০টা প্রশ্ন, তারপর ২ মিনিট দেখে নেওয়া"), 32),
  task("reading", R, t("3 passages, 40 questions", "৩টা passage, ৪০টা প্রশ্ন"), 60),
  task("writing", W, t("Task 1 and Task 2", "Task 1 ও Task 2"), 60),
  task("speaking", S, t("Parts 1, 2 and 3", "Part 1, 2 ও 3"), 14),
];

const FINAL_DAYS: { kind: "review" | "final_mock"; title: Text; tasks: PlanTask[] }[] = [
  {
    kind: "review",
    title: t("Learn from Mock 3", "Mock 3 থেকে শেখা"),
    tasks: [task("mistakes", "mistakes", t("Go through every mistake in Mock 3", "Mock 3-এর প্রতিটা ভুল দেখা"), 120, 60)],
  },
  {
    kind: "review",
    title: t("Weak spots: Listening and Reading", "দুর্বল জায়গা: Listening ও Reading"),
    tasks: [
      task("listening", L, t("Your two weakest question types", "সবচেয়ে দুর্বল দুই ধরনের প্রশ্ন"), 60, 30),
      task("reading", R, t("Your two weakest question types", "সবচেয়ে দুর্বল দুই ধরনের প্রশ্ন"), 60, 30),
    ],
  },
  {
    kind: "review",
    title: t("Weak spots: Writing", "দুর্বল জায়গা: Writing"),
    tasks: [task("writing", W, t("Your weakest criterion, in both tasks", "সবচেয়ে দুর্বল দিক, দুই task-এই"), 120, 60)],
  },
  {
    kind: "review",
    title: t("Weak spots: Speaking", "দুর্বল জায়গা: Speaking"),
    tasks: [task("speaking", S, t("Your weakest criterion, in all three parts", "সবচেয়ে দুর্বল দিক, তিন part-এই"), 90, 45)],
  },
  {
    kind: "review",
    title: t("A light day", "হালকা একটা দিন"),
    tasks: [
      task("review", "review", t("A calm look at words and notes", "শব্দ ও notes-এ ধীরে চোখ বোলানো"), 45, 30),
      task("checklist", "review", t("Exam-day checklist: ID, time, route", "পরীক্ষার দিনের তালিকা: পরিচয়পত্র, সময়, রাস্তা"), 15),
    ],
  },
  {
    kind: "final_mock",
    title: t("Final mock", "শেষ mock"),
    tasks: FULL_MOCK_TASKS,
  },
];

export const LAST_DAY = 90;

export const CURRICULUM: PlanDay[] = [
  ...WEEKS.flatMap((week, index): PlanDay[] => {
    const weekNo = index + 1;
    const firstDay = index * 7 + 1;
    const mock = FULL_MOCK_WEEKS[weekNo];
    const shared = { week: weekNo, moduleNo: moduleForWeek(weekNo), level: week.level };
    return [
      ...week.rows.map(
        (row, i): PlanDay => ({
          ...shared,
          dayNo: firstDay + i,
          kind: "lesson",
          title: week.topic,
          tasks: lessonTasks(row, week.topic, firstDay + i),
        }),
      ),
      {
        ...shared,
        dayNo: firstDay + 6,
        kind: mock ? "full_mock" : "weekly_test",
        title: mock
          ? t(`Full Mock ${mock}`, `Full Mock ${mock}`)
          : t(`Weekly Test ${weekNo}`, `সাপ্তাহিক Test ${weekNo}`),
        tasks: mock ? FULL_MOCK_TASKS : WEEKLY_TEST_TASKS,
      },
    ];
  }),
  ...FINAL_DAYS.map(
    (day, i): PlanDay => ({ ...day, dayNo: 85 + i, week: 13, moduleNo: 5, level: "C1-C2" }),
  ),
];
