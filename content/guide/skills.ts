import type { SkillGuide } from "@/features/guide/types";

import { t } from "../helpers";

/*
 * The rules of Reading, Listening and Speaking, and the way to get better at each.
 * What has research behind it is marked "study". The rest is common teaching practice.
 */

export const READING: SkillGuide = {
  rules: [
    {
      name: t("Before you read", "পড়ার আগে"),
      rules: [
        { title: t("Questions first, text second", "আগে প্রশ্ন, পরে লেখা"), text: t("Read the title and the questions of one group. Underline names, numbers and the words that cannot change, such as “before 1900” or “only women”.", "শিরোনাম আর এক group-এর প্রশ্নগুলো পড়ুন। নাম, সংখ্যা আর যে কথা বদলায় না (যেমন “before 1900”, “only women”) তার নিচে দাগ দিন।") },
        { title: t("Two minutes for the map", "দুই মিনিটে পুরো ছবি"), text: t("Read the first sentence of each paragraph and nothing more. Now you know what stands where.", "প্রতি paragraph-এর শুধু প্রথম sentence পড়ুন। এখন জানেন কোথায় কী আছে।") },
        { title: t("20 minutes for each passage, and the clock wins", "প্রতি passage-এ ২০ মিনিট, ঘড়িই শেষ কথা"), text: t("After 90 seconds on one question, write your best guess, mark it, and go on. An empty answer is always wrong, a guess is not.", "এক প্রশ্নে ৯০ সেকেন্ডের বেশি নয়: সবচেয়ে ভালো আন্দাজ লিখে দাগ দিয়ে এগিয়ে যান। খালি উত্তর সবসময় ভুল, আন্দাজ নয়।") },
      ],
    },
    {
      name: t("While you read", "পড়ার সময়"),
      rules: [
        {
          title: t("Search fast, then read slowly", "দ্রুত খুঁজুন, তারপর ধীরে পড়ুন"),
          text: t("Strong readers run their eyes to the right place, and then read two or three sentences there twice. Weak readers read everything once at the same speed.", "ভালো পাঠক চোখ চালিয়ে ঠিক জায়গায় যান, তারপর সেখানকার দু-তিন sentence দুবার পড়েন। দুর্বল পাঠক সব একই গতিতে একবার পড়েন।"),
          study: true,
        },
        {
          title: t("Look for the meaning, not for the word", "শব্দ নয়, অর্থ খুঁজুন"),
          text: t("The text almost never uses the words of the question. Where you see the same word, be careful: it is often the trap.", "প্রশ্নের শব্দ লেখায় প্রায় থাকে না। একই শব্দ দেখলে সাবধান: প্রায়ই সেটা ফাঁদ।"),
          dont: "Question: “a lack of money”. You look for “money”.",
          do: "You look for anything that means it: could not afford, short of funds, too expensive.",
        },
        { title: t("Know which answers stand in order", "কোন উত্তর ক্রমে থাকে জানুন"), text: t("True/False, sentences, summary and multiple choice follow the text. Headings, matching information and people do not.", "True/False, sentence, summary আর multiple choice লেখার ক্রমেই চলে। Heading, matching information আর মানুষের নাম চলে না।") },
        {
          title: t("FALSE needs an opposite, NOT GIVEN needs silence", "FALSE মানে উল্টো কথা, NOT GIVEN মানে নীরবতা"),
          text: t("Ask: can I point at the words that say the opposite? If yes, FALSE. If the text never decides it, NOT GIVEN. Your own knowledge does not count.", "নিজেকে জিজ্ঞেস করুন: উল্টো কথাটা আঙুল দিয়ে দেখাতে পারি? পারলে FALSE। লেখা কিছুই না বললে NOT GIVEN। নিজের জ্ঞান চলবে না।"),
          dont: "“The fee is paid by members.” Statement: “Members complain about the fee.” FALSE",
          do: "NOT GIVEN. The text says that they pay, and nothing about complaints.",
        },
        { title: t("Small words decide", "ছোট শব্দেই ফল"), text: t("All, only, most, always, may, until, except, hardly. Underline them in the statement and look for their twin in the text.", "All, only, most, always, may, until, except, hardly। Statement-এ এগুলোর নিচে দাগ দিন, লেখায় এদের জোড়া খুঁজুন।") },
        { title: t("A hard word is often explained at once", "কঠিন শব্দের মানে পাশেই থাকে"), text: t("Look right after it for a comma, a dash, a bracket, “or”, “that is”, “such as”. If there is nothing, go on without it.", "ঠিক পরে দেখুন comma, dash, bracket, “or”, “that is”, “such as” আছে কি না। না থাকলে ছাড়াই এগিয়ে যান।") },
      ],
    },
    {
      name: t("When you write the answer", "উত্তর লেখার সময়"),
      rules: [
        { title: t("Copy, do not improve", "হুবহু তুলুন, বদলাবেন না"), text: t("Gap answers are words from the text, with the same spelling and the same -s. Then read the whole sentence: it must be good English.", "Gap-এর উত্তর লেখারই শব্দ, একই বানান, একই -s। তারপর পুরো sentence পড়ুন: ঠিক English হতে হবে।") },
        { title: t("Count the words", "শব্দ গুনুন"), text: t("NO MORE THAN TWO WORDS means one or two. Three is wrong, even if the right word is among them.", "NO MORE THAN TWO WORDS মানে এক বা দুই। তিনটা লিখলে ভুল, ঠিক শব্দটা থাকলেও।") },
        { title: t("The last three minutes are for blanks", "শেষ তিন মিনিট খালি ঘরের জন্য"), text: t("There is no extra time at the end. Fill every gap, check plurals, and change an answer only if you have found a reason in the text.", "শেষে বাড়তি সময় নেই। সব ঘর ভরুন, বহুবচন দেখুন, আর লেখায় কারণ না পেলে উত্তর বদলাবেন না।") },
      ],
    },
  ],
  steps: [
    {
      from: t("Band 5 and below", "Band 5 বা নিচে"),
      block: t("Too many unknown words, and questions left empty.", "অনেক অচেনা শব্দ, আর খালি উত্তর।"),
      work: [
        { href: "/words", name: t("Words, every day", "রোজ শব্দ"), minutes: 20 },
        { href: "/speed-reading", name: t("One easy text", "সহজ একটা লেখা"), minutes: 10 },
        { href: "/practice/tfng", name: t("How True/False works", "True/False কীভাবে চলে"), minutes: 15 },
      ],
      sign: t("You understand an A2 text in one reading, and no answer stays empty.", "A2 লেখা একবারে বোঝেন, আর কোনো উত্তর খালি থাকে না।"),
    },
    {
      from: t("Band 5.5 to 6.5", "Band 5.5 থেকে 6.5"),
      block: t("You read everything slowly, then run out of time. You trust words that look the same.", "সব ধীরে পড়ে শেষে সময় থাকে না। একই রকম দেখতে শব্দে ভরসা করেন।"),
      work: [
        { href: "/reading/find", name: t("Find it: search without reading", "খুঁজে বের করা: না পড়ে খোঁজা"), minutes: 5 },
        { href: "/reading/same", name: t("Same meaning", "একই অর্থ"), minutes: 5 },
        { href: "/reading/five", name: t("Five reads", "পাঁচবার পড়া"), minutes: 15 },
      ],
      sign: t("You find a name in under 10 seconds, and finish all three passages.", "১০ সেকেন্ডের কমে নাম খুঁজে পান, আর তিন passage-ই শেষ হয়।"),
    },
    {
      from: t("Band 7 to 7.5", "Band 7 থেকে 7.5"),
      block: t("5 to 10 mistakes, each for another reason: one small word, one guess, one spelling.", "৫ থেকে ১০টা ভুল, প্রতিটার কারণ আলাদা: একটা ছোট শব্দ, একটা আন্দাজ, একটা বানান।"),
      work: [
        { href: "/reading/prove", name: t("Prove it", "প্রমাণ দিন"), minutes: 6 },
        { href: "/reading/unpack", name: t("Long sentences", "লম্বা sentence"), minutes: 6 },
        { href: "/mistakes", name: t("Your own mistakes", "নিজের ভুলগুলো"), minutes: 10 },
      ],
      sign: t("You can show the sentence behind every answer. Five mistakes or fewer in two tests running.", "প্রতিটা উত্তরের পেছনের sentence দেখাতে পারেন। পরপর দুই test-এ পাঁচটা বা কম ভুল।"),
    },
    {
      from: t("Band 8 and above", "Band 8 বা ওপরে"),
      block: t("One to four mistakes: carelessness, or one hard question.", "এক থেকে চারটা ভুল: অসাবধানতা, বা একটা কঠিন প্রশ্ন।"),
      work: [
        { href: "/mock", name: t("A full mock each week", "সপ্তাহে একটা পুরো mock"), minutes: 165 },
        { href: "/lessons#advanced", name: t("The band 8 lessons", "Band 8-এর lesson"), minutes: 20 },
      ],
      sign: t("35 or more three times in a row.", "পরপর তিনবার ৩৫ বা বেশি।"),
    },
  ],
  week: [
    t("Two texts, five reads each", "দুটো লেখা, প্রতিটা পাঁচবার"),
    t("Three passages of 20 minutes, each followed by your mistakes", "২০ মিনিটের তিনটা passage, প্রতিটার পরে নিজের ভুল"),
    t("15 minutes a day of something easy that you enjoy, in English: news, stories, football", "রোজ ১৫ মিনিট সহজ আর পছন্দের কিছু, English-এ: খবর, গল্প, ফুটবল"),
  ],
};

export const LISTENING: SkillGuide = {
  rules: [
    {
      name: t("Before it plays", "বাজার আগে"),
      rules: [
        { title: t("Say what each gap needs", "প্রতিটা ফাঁকে কী লাগবে বলুন"), text: t("A number, a name, a place, a thing, one or many? If you know what is coming, you hear it.", "সংখ্যা, নাম, জায়গা, জিনিস, একটা না অনেক? কী আসছে জানা থাকলে কানে ধরা পড়ে।"), dont: "“Bring a ____”: you wait for any word.", do: "After “a” comes one thing you can count, and carry." },
        { title: t("Look ahead, always two questions", "সবসময় দুই প্রশ্ন সামনে"), text: t("While you write one answer, your eyes are on the next two. If you miss one, let it go at once.", "একটা লেখার সময় চোখ থাকবে পরের দুটোয়। একটা ছুটে গেলে সঙ্গে সঙ্গে ছেড়ে দিন।") },
        { title: t("Think of other words", "অন্য শব্দ ভাবুন"), text: t("The question says “free of charge”. The speaker will say “you don't pay anything”.", "প্রশ্নে “free of charge”। বক্তা বলবেন “you don't pay anything”।") },
      ],
    },
    {
      name: t("While it plays", "বাজার সময়"),
      rules: [
        { title: t("The first answer is often taken back", "প্রথম উত্তর প্রায়ই ফিরিয়ে নেওয়া হয়"), text: t("Listen for: actually, no, wait, sorry, but, I'm afraid, used to, unless. The last thing they agree on is the answer.", "এগুলো শুনুন: actually, no, wait, sorry, but, I'm afraid, used to, unless। শেষে যেটায় একমত হন সেটাই উত্তর।"), dont: "“Shall we say Tuesday?” You write Tuesday.", do: "“...oh, I can't on Tuesday. Thursday?” “Fine.” You write Thursday." },
        { title: t("Follow the signposts", "পথচিহ্ন ধরে চলুন"), text: t("Now, moving on, the second reason, finally: a new question is starting.", "Now, moving on, the second reason, finally: মানে নতুন প্রশ্ন শুরু।") },
        { title: t("Write short, write at once", "ছোট করে, সঙ্গে সঙ্গে লিখুন"), text: t("It plays once. Three letters now are better than the whole word too late.", "একবারই বাজে। দেরিতে পুরো শব্দের চেয়ে এখনই তিন অক্ষর ভালো।") },
        { title: t("On a map, start where the speaker stands", "Map-এ বক্তা যেখানে দাঁড়িয়ে সেখান থেকে শুরু"), text: t("Find “you are here” first. After every turn, left and right change.", "আগে “you are here” খুঁজুন। প্রতিবার ঘুরলে left আর right বদলে যায়।") },
        { title: t("In multiple choice, cross out", "Multiple choice-এ কাটুন"), text: t("You will hear something about every option. Cross out what is refused, and keep what is left.", "সব option নিয়েই কিছু না কিছু শুনবেন। যেটা বাতিল হয় সেটা কাটুন, যা থাকে সেটাই উত্তর।") },
      ],
    },
    {
      name: t("After it plays", "বাজার পরে"),
      rules: [
        { title: t("Two minutes to check, not to invent", "দুই মিনিট দেখার জন্য, বানানোর জন্য নয়"), text: t("On the computer you get two minutes at the end. Check plural -s, spelling and the word limit, and fill every gap.", "Computer-এ শেষে দুই মিনিট পাবেন। বহুবচনের -s, বানান আর শব্দসীমা দেখুন, সব ঘর ভরুন।") },
        { title: t("Find out why, not only what", "শুধু কী নয়, কেন ভুল হলো জানুন"), text: t("Hear the moment again. If you catch every word now, your ear is fine and the meaning was the problem. If not, train the ear.", "সেই মুহূর্তটা আবার শুনুন। সব শব্দ ধরা পড়লে কান ঠিক আছে, সমস্যা অর্থে। না পড়লে কানের কাজ করুন।") },
      ],
    },
  ],
  steps: [
    {
      from: t("Band 5 and below", "Band 5 বা নিচে"),
      block: t("Words that you know on paper disappear when they are spoken.", "কাগজে চেনা শব্দ কথায় হারিয়ে যায়।"),
      work: [
        { href: "/dictation", name: t("Dictation, easy sets", "Dictation, সহজ set"), minutes: 10 },
        { href: "/listening/small", name: t("Small words", "ছোট শব্দ"), minutes: 8 },
        { href: "/words", name: t("Words, with their sound", "শব্দ, উচ্চারণসহ"), minutes: 20 },
      ],
      sign: t("80 per cent in an A2 dictation, and names and numbers are right.", "A2 dictation-এ ৮০%, আর নাম-সংখ্যা ঠিক।"),
    },
    {
      from: t("Band 5.5 to 6.5", "Band 5.5 থেকে 6.5"),
      block: t("You write the first answer you hear, and lose your place.", "প্রথম যা শোনেন সেটাই লেখেন, আর জায়গা হারান।"),
      work: [
        { href: "/listening/traps", name: t("Which one stayed?", "কোনটা টিকল?"), minutes: 7 },
        { href: "/listening/small", name: t("Small words, harder sets", "ছোট শব্দ, কঠিন set"), minutes: 8 },
        { href: "/practice/notes", name: t("Notes and forms", "Note আর form"), minutes: 15 },
      ],
      sign: t("20 of 24 in two trap sets, and no more than one gap missed in a part.", "দুই trap set-এ ২৪-এ ২০, আর এক part-এ একটার বেশি ফাঁক নয়।"),
    },
    {
      from: t("Band 7 to 7.5", "Band 7 থেকে 7.5"),
      block: t("5 to 10 mistakes in different places: fast speech, another way of saying it, a missing -s.", "নানা জায়গায় ৫ থেকে ১০টা ভুল: দ্রুত কথা, অন্যভাবে বলা, বাদ পড়া -s।"),
      work: [
        { href: "/listening/ear", name: t("Your lost moments", "আপনার হারানো মুহূর্ত"), minutes: 10 },
        { href: "/resources", name: t("Other accents, real talks", "অন্য accent, আসল কথা"), minutes: 15 },
        { href: "/lessons#advanced", name: t("The band 8 lessons", "Band 8-এর lesson"), minutes: 20 },
      ],
      sign: t("Five mistakes or fewer in two tests running.", "পরপর দুই test-এ পাঁচটা বা কম ভুল।"),
    },
    {
      from: t("Band 8 and above", "Band 8 বা ওপরে"),
      block: t("One to four mistakes, mostly in Part 4.", "এক থেকে চারটা ভুল, বেশির ভাগ Part 4-এ।"),
      work: [
        { href: "/mock", name: t("A full mock each week", "সপ্তাহে একটা পুরো mock"), minutes: 165 },
        { href: "/listening/ear", name: t("Every mistake, heard again", "প্রতিটা ভুল আবার শোনা"), minutes: 5 },
      ],
      sign: t("35 or more three times in a row.", "পরপর তিনবার ৩৫ বা বেশি।"),
    },
  ],
  week: [
    t("Eight to ten short recordings a day, written down", "রোজ আট-দশটা ছোট recording শুনে লেখা"),
    t("Four parts at exam speed, each followed by your lost moments", "পরীক্ষার গতিতে চারটা part, প্রতিটার পরে হারানো মুহূর্ত"),
    t("15 minutes a day of English you enjoy, with the ears only", "রোজ ১৫ মিনিট পছন্দের English, শুধু কানে শুনে"),
  ],
};

export const SPEAKING: SkillGuide = {
  rules: [
    {
      name: t("What you say", "কী বলবেন"),
      rules: [
        { title: t("Answer first, then build", "আগে উত্তর, পরে গড়ুন"), text: t("Answer, reason, example. Two or three sentences in Part 1, four or five in Part 3.", "উত্তর, কারণ, উদাহরণ। Part 1-এ দু-তিন sentence, Part 3-তে চার-পাঁচ।"), dont: "Yes, I like.", do: "Yes, quite a lot. It clears my head after work. Last Friday, for example, I walked home along the river instead of taking the bus." },
        { title: t("Answer the question that was asked", "যা জিজ্ঞেস করেছে তারই উত্তর দিন"), text: t("Say its main idea in your own words in the first sentence.", "প্রথম sentence-এই প্রশ্নের মূল কথাটা নিজের ভাষায় আনুন।"), dont: "Why do people avoid buses? “Dhaka has many buses, and the metro rail is new...”", do: "“Mostly because they can't predict when they'll arrive.”" },
        { title: t("Learn pieces, never whole answers", "টুকরো শিখুন, পুরো উত্তর নয়"), text: t("“It depends on”, “the main reason is” help you. A learnt paragraph sounds learnt, and examiners are trained to notice it.", "“It depends on”, “the main reason is” কাজে লাগে। মুখস্থ paragraph শুনলেই বোঝা যায়, examiner-দের তা ধরার training আছে।") },
        { title: t("If you did not catch it, ask once", "না শুনলে একবার জিজ্ঞেস করুন"), text: t("“Sorry, could you say that again?” costs nothing. A wrong guess costs a whole answer.", "“Sorry, could you say that again?” বললে নম্বর কাটে না। ভুল আন্দাজে পুরো উত্তর যায়।") },
      ],
    },
    {
      name: t("How it flows", "কীভাবে বইবে"),
      rules: [
        { title: t("Pause between ideas, not inside them", "ভাবনার মাঝে থামুন, কথার ভেতরে নয়"), text: t("At band 8 people stop to think what to say, not to look for a word.", "Band 8-এ মানুষ থামে কী বলবে ভাবতে, শব্দ খুঁজতে নয়।"), dont: "I went to the... the... market.", do: "I went to the market. (pause) It was almost closing time." },
        { title: t("Correct yourself once, quickly, and go on", "একবার, দ্রুত ঠিক করে এগিয়ে যান"), text: t("Repair a slip that changes the meaning, or that you hear at once. Leave the others.", "যে ভুলে অর্থ বদলায়, বা সঙ্গে সঙ্গে কানে লাগে, সেটা ঠিক করুন। বাকিগুলো ছাড়ুন।"), dont: "She go... she goes... she is going... she...", do: "She go, sorry, she goes there every week, mostly for the food." },
        { title: t("Join with so, but, because", "so, but, because দিয়ে জুড়ুন"), text: t("“Firstly, moreover, furthermore” belong in essays. In speech they sound like a list.", "“Firstly, moreover, furthermore” essay-র জিনিস। কথায় তালিকার মতো শোনায়।") },
        { title: t("Win time honestly, with more than one phrase", "সৎভাবে সময় নিন, এক কথা বারবার নয়"), text: t("“I've never thought about that. I suppose...” Keep three or four different ones.", "“I've never thought about that. I suppose...” এমন তিন-চারটা আলাদা কথা রাখুন।") },
      ],
    },
    {
      name: t("Your words", "আপনার শব্দ"),
      rules: [
        { title: t("The right word before the rare word", "কঠিন নয়, ঠিক শব্দ"), text: t("One rare word in the wrong place does more harm than ten simple ones in the right place.", "ভুল জায়গায় একটা কঠিন শব্দ দশটা সহজ ঠিক শব্দের চেয়ে বেশি ক্ষতি করে।"), dont: "My mother is a plethora of kindness.", do: "My mother is the one everyone turns to." },
        { title: t("A word is missing? Describe it and keep moving", "শব্দ মনে নেই? বর্ণনা করে এগিয়ে যান"), text: t("This is a skill that brings marks, not a weakness.", "এটা দুর্বলতা নয়, নম্বর পাওয়ার দক্ষতা।"), dont: "I need a... how do you call it... (silence)", do: "I need the thing you use to open bottles." },
        { title: t("Learn words with their partners", "শব্দ শিখুন সঙ্গীসহ"), text: t("Heavy traffic, make a decision, take a photo.", "Heavy traffic, make a decision, take a photo।"), dont: "strong traffic, do a decision", do: "heavy traffic, make a decision" },
      ],
    },
    {
      name: t("Your grammar", "আপনার grammar"),
      rules: [
        { title: t("Use the tense of the question", "প্রশ্নের tense-এ উত্তর"), text: t("“What did you...” wants the past. “Would you...” wants would.", "“What did you...” চায় past। “Would you...” চায় would।") },
        { title: t("Hold the past in a story", "গল্পে past ধরে রাখুন"), text: t("Every main verb stays in the past until the time changes.", "সময় না বদলানো পর্যন্ত প্রতিটা মূল verb past-এ।"), dont: "We reached there and then he say...", do: "We got there, and then he said..." },
        { title: t("One longer sentence in each answer", "প্রতি উত্তরে একটা লম্বা sentence"), text: t("With because, although, if, which or who. One that is right beats three that are not.", "Because, although, if, which বা who দিয়ে। তিনটা ভুলের চেয়ে একটা ঠিক ভালো।") },
        { title: t("End one mistake at a time", "একবারে একটা ভুল বন্ধ করুন"), text: t("Band 8 allows a slip, but not the same slip again and again. Find the one you repeat most.", "Band 8-এ মাঝে মাঝে ভুল চলে, একই ভুল বারবার চলে না। সবচেয়ে বেশি যেটা করেন সেটা ধরুন।") },
      ],
    },
    {
      name: t("Your voice", "আপনার কণ্ঠ"),
      rules: [
        { title: t("Clear, not British", "পরিষ্কার হোক, British নয়"), text: t("Nobody loses marks for a Bangladeshi accent. Marks go when a word cannot be understood.", "Bangladesh-এর accent-এ নম্বর কাটে না। শব্দ বোঝা না গেলে কাটে।") },
        { title: t("One strong part in each long word, the others weak", "লম্বা শব্দে এক অংশে জোর, বাকিগুলো হালকা"), text: t("eCOnomy, ecoNOmic, phoTOgrapher. Make the weak parts really short: that is what Bangla speakers forget.", "eCOnomy, ecoNOmic, phoTOgrapher। বাকি অংশ সত্যিই ছোট করুন: বাংলাভাষীরা এটাই ভোলেন।"), study: true },
        { title: t("Begin sport with s, not with i", "Sport শুরু s দিয়ে, i দিয়ে নয়"), text: t("Hold the s: ssssport, ssssteam, ssschool.", "S টেনে ধরুন: ssssport, ssssteam, ssschool।"), study: true },
        { title: t("Say the end of every word", "শব্দের শেষটা বলুন"), text: t("Worked, asked, books, changes. The end carries the grammar.", "Worked, asked, books, changes। শেষ অংশেই grammar থাকে।") },
        { title: t("Do not race", "দৌড়াবেন না"), text: t("Speed without rhythm is harder to follow. Breathe at the end of a sentence.", "ছন্দ ছাড়া গতি বোঝা কঠিন। Sentence শেষে শ্বাস নিন।") },
      ],
    },
  ],
  steps: [
    {
      from: t("Band 5 and below", "Band 5 বা নিচে"),
      block: t("Short answers, long silences, one tense for everything.", "ছোট উত্তর, লম্বা চুপ থাকা, সবকিছুতে এক tense।"),
      work: [
        { href: "/speaking/quick", name: t("Quick answers", "ঝটপট উত্তর"), minutes: 6 },
        { href: "/shadowing", name: t("Shadowing", "Shadowing"), minutes: 10 },
        { href: "/grammar#A2", name: t("Past and present", "Past আর present"), minutes: 20 },
      ],
      sign: t("Every Part 1 answer has a reason, and lasts 10 seconds or more.", "Part 1-এর প্রতি উত্তরে একটা কারণ, আর ১০ সেকেন্ড বা বেশি।"),
    },
    {
      from: t("Band 5.5 to 6.5", "Band 5.5 থেকে 6.5"),
      block: t("You can speak, but you stop in the middle of a sentence to look for words.", "বলতে পারেন, কিন্তু sentence-এর মাঝে শব্দ খুঁজতে থামেন।"),
      work: [
        { href: "/speaking/laps", name: t("Three laps", "তিন চক্কর"), minutes: 12 },
        { href: "/speaking/describe", name: t("Say it without the word", "শব্দটা না বলে বোঝান"), minutes: 4 },
        { href: "/pronunciation", name: t("The sounds you mix up", "যে শব্দগুলো গুলিয়ে যায়"), minutes: 10 },
      ],
      sign: t("The third lap has fewer stops than the first, and you speak for two minutes in Part 2.", "তৃতীয় চক্করে প্রথমটার চেয়ে কম থামা, আর Part 2-তে পুরো দুই মিনিট।"),
    },
    {
      from: t("Band 7 to 7.5", "Band 7 থেকে 7.5"),
      block: t("The same two or three mistakes come back in every talk.", "একই দু-তিনটা ভুল প্রতিবার ফিরে আসে।"),
      work: [
        { href: "/talk", name: t("Talk with the examiner, Part 3", "Examiner-এর সাথে কথা, Part 3"), minutes: 8 },
        { href: "/speaking/laps", name: t("Three laps, and one mistake", "তিন চক্কর, আর একটা ভুল"), minutes: 15 },
        { href: "/lessons/gx-23", name: t("The grammar of speech", "কথার grammar"), minutes: 20 },
      ],
      sign: t("In a two-minute talk most sentences have no mistake, and no mistake comes three times.", "দুই মিনিটের কথায় বেশির ভাগ sentence নির্ভুল, আর কোনো ভুল তিনবার আসে না।"),
    },
    {
      from: t("Band 8 and above", "Band 8 বা ওপরে"),
      block: t("Rhythm gets weak after the first minute.", "প্রথম মিনিটের পর ছন্দ দুর্বল হয়।"),
      work: [
        { href: "/speaking", name: t("A full interview each week", "সপ্তাহে একটা পুরো interview"), minutes: 14 },
        { href: "/speaking/minute", name: t("One minute without a stop", "না থেমে এক মিনিট"), minutes: 5 },
      ],
      sign: t("The last thirty seconds sound like the first thirty.", "শেষ ত্রিশ সেকেন্ড প্রথম ত্রিশ সেকেন্ডের মতোই শোনায়।"),
    },
  ],
  week: [
    t("Day 1 and 4: three laps on one topic, then end one mistake", "দিন ১ আর ৪: এক topic-এ তিন চক্কর, তারপর একটা ভুল বন্ধ"),
    t("Day 2 and 5: ten minutes of sounds, five of shadowing", "দিন ২ আর ৫: দশ মিনিট ধ্বনি, পাঁচ মিনিট shadowing"),
    t("Day 3: quick answers. Day 6: a talk with the examiner", "দিন ৩: ঝটপট উত্তর। দিন ৬: examiner-এর সাথে কথা"),
    t("Day 7: the cue card of last week again, and hear both", "দিন ৭: গত সপ্তাহের cue card আবার, দুটোই শুনুন"),
  ],
};
