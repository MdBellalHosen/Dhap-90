import type { Test } from "@/features/tests/types";

import { complete, t } from "../helpers";

/* The reading types that carry most of Passages 2 and 3. */

export const readingDrills2: Test[] = [
  {
    id: "drill-headings-1",
    kind: "drill",
    title: t("Lighthouses", "বাতিঘর"),
    sections: [
      {
        skill: "reading",
        partNo: 1,
        title: "Lighthouses",
        passage: [
          { label: "A", en: "For as long as people have sailed at night, others have tried to guide them home. At first a fire on a hill was enough. Later the fire was lifted onto a tower, so that it could be seen from further away. The most famous of these stood at Alexandria in Egypt, and for centuries it was among the tallest buildings in the world.", bn: "মানুষ যতদিন রাতে জাহাজ চালিয়েছে, ততদিন অন্যরা তাদের পথ দেখানোর চেষ্টা করেছে। শুরুতে পাহাড়ের ওপর আগুনই যথেষ্ট ছিল। পরে দূর থেকে দেখার জন্য আগুন তোলা হয় উঁচু মিনারে। এর মধ্যে সবচেয়ে বিখ্যাতটা ছিল মিশরের Alexandria-তে, কয়েক শতাব্দী ধরে যা ছিল পৃথিবীর উঁচু ভবনগুলোর একটা।" },
          { label: "B", en: "Even a large fire is lost in fog and rain, and mirrors placed behind a lamp helped only a little. In the 1820s the French engineer Augustin Fresnel found a better answer. He surrounded the lamp with rings of cut glass, each at a slightly different angle, which bent the light into one narrow beam. A single lamp could now be seen more than thirty kilometres out to sea.", bn: "বড় আগুনও কুয়াশা আর বৃষ্টিতে হারিয়ে যায়, আর বাতির পেছনে আয়না বসিয়ে সামান্যই লাভ হতো। ১৮২০-এর দশকে ফরাসি প্রকৌশলী Augustin Fresnel ভালো একটা সমাধান পান। তিনি বাতির চারপাশে কাটা কাচের বৃত্ত বসান, প্রতিটা একটু আলাদা কোণে, যা আলোকে বাঁকিয়ে সরু একটা রশ্মি বানায়। একটা বাতিই এবার সমুদ্রের ত্রিশ কিলোমিটারের বেশি দূর থেকে দেখা যেত।" },
          { label: "C", en: "The light still needed someone to look after it. A keeper cleaned the glass each morning, carried oil up the stairs, and got up several times a night to wind the machine that turned the lens. On a rock far from land, bad weather could stop the supply boat for weeks, and the same two or three people shared a few small rooms all winter.", bn: "আলোটার দেখাশোনার জন্য তবু একজন লাগত। রক্ষক প্রতি সকালে কাচ মুছতেন, সিঁড়ি বেয়ে তেল তুলতেন, আর lens ঘোরানোর যন্ত্রে দম দিতে রাতে কয়েকবার উঠতেন। ডাঙা থেকে দূরের পাথুরে দ্বীপে খারাপ আবহাওয়ায় রসদের নৌকা কয়েক সপ্তাহ আসতে পারত না, আর একই দু-তিনজন মানুষ সারা শীত কয়েকটা ছোট ঘর ভাগ করে থাকতেন।" },
          { label: "D", en: "Electric lamps and automatic switches ended that life during the twentieth century, and today most sailors find their position by satellite. Many lights still shine as a second check. Around them, however, the buildings have changed. Former keepers' houses are now small hotels, museums and cafes, and some have a waiting list of more than a year.", bn: "বিশ শতকে বৈদ্যুতিক বাতি আর স্বয়ংক্রিয় switch সেই জীবন শেষ করে দেয়, আর এখন বেশির ভাগ নাবিক satellite দিয়ে নিজের অবস্থান বের করেন। অনেক বাতি এখনও জ্বলে, দ্বিতীয়বার মিলিয়ে নেওয়ার জন্য। তবে চারপাশের ভবনগুলো বদলে গেছে। রক্ষকদের পুরোনো বাড়ি এখন ছোট hotel, জাদুঘর আর cafe, কোনোটায় অপেক্ষার তালিকা এক বছরের বেশি।" },
        ],
        groups: [
          {
            type: "headings",
            instruction: t("Choose the correct heading for each paragraph from the list, i to vi.", "প্রতিটা paragraph-এর জন্য তালিকা থেকে সঠিক heading বাছুন, i থেকে vi।"),
            layout: { kind: "list" },
            options: [
              { key: "i", text: "Why towers fall into the sea" },
              { key: "ii", text: "A lonely routine" },
              { key: "iii", text: "Old buildings with a new purpose" },
              { key: "iv", text: "The earliest signals" },
              { key: "v", text: "Glass that did what mirrors could not" },
              { key: "vi", text: "A hotel for sailors" },
            ],
            questions: [
              { number: 1, prompt: "Paragraph A", accepted: ["iv"], evidence: "At first a fire on a hill was enough.", explain: t("The paragraph goes from fires on hills to fires on towers: the earliest signals.", "পাহাড়ের আগুন থেকে মিনারের আগুন: সবচেয়ে পুরোনো সংকেত।") },
              { number: 2, prompt: "Paragraph B", accepted: ["v"], evidence: "He surrounded the lamp with rings of cut glass", explain: t("Mirrors helped only a little, and then glass solved the problem.", "আয়নায় সামান্য লাভ, তারপর কাচেই সমাধান।") },
              { number: 3, prompt: "Paragraph C", accepted: ["ii"], evidence: "the same two or three people shared a few small rooms all winter", explain: t("Daily jobs make a routine, and the rock makes it lonely.", "রোজকার কাজ মানে routine, আর দূরের পাথর মানে একাকিত্ব।") },
              { number: 4, prompt: "Paragraph D", accepted: ["iii"], evidence: "Former keepers' houses are now small hotels, museums and cafes", explain: t("vi uses the word hotel, but the hotels are not for sailors. Match the idea, not one word.", "vi-তে hotel শব্দটা আছে, কিন্তু hotel নাবিকদের জন্য নয়। একটা শব্দ নয়, মূল ভাব মেলান।") },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "drill-ynng-1",
    kind: "drill",
    title: t("Should museums be free?", "জাদুঘর কি বিনামূল্যে হওয়া উচিত?"),
    sections: [
      {
        skill: "reading",
        partNo: 1,
        title: "Should museums be free?",
        passage: [
          { en: "Nobody likes to pay at a museum door, and politicians who promise free entry are always popular. I used to agree with them. After ten years on the board of a small museum, I am no longer sure. When our own museum dropped its charge, visitor numbers did rise by a third. But when we asked people where they lived and how often they came, it turned out that most of the extra visits were made by the same people coming more often.", bn: "জাদুঘরের দরজায় টাকা দিতে কারো ভালো লাগে না, আর যে রাজনীতিবিদরা বিনামূল্যে ঢোকার কথা দেন তাঁরা সবসময়ই জনপ্রিয়। একসময় আমিও একমত ছিলাম। একটা ছোট জাদুঘরের পরিচালনা পর্ষদে দশ বছর থাকার পর আর নিশ্চিত নই। আমাদের জাদুঘর টাকা নেওয়া বন্ধ করলে দর্শক সত্যিই এক-তৃতীয়াংশ বাড়ে। কিন্তু কোথায় থাকেন আর কতবার আসেন জিজ্ঞেস করে দেখা গেল, বাড়তি আসার বেশির ভাগই একই মানুষের আরও ঘন ঘন আসা।" },
          { en: "A ticket is rarely what keeps people away. Those who never visit tell us that they would not know what to do inside, or that nobody they know goes. A free door does not answer either worry. A bus from the school, a guide who speaks the local language, or an evening with music does, and all of these cost money. If ticket sales pay for them, then the charge may do more for fairness than its absence. What I would never accept is a charge for children. They cannot choose to pay, and the habit has to begin somewhere.", bn: "মানুষকে দূরে রাখে খুব কম ক্ষেত্রেই ticket। যাঁরা কখনো আসেন না, তাঁরা বলেন ভেতরে গিয়ে কী করবেন জানেন না, কিংবা চেনা কেউ যায় না। বিনামূল্যের দরজা এর কোনোটারই উত্তর নয়। স্কুল থেকে একটা bus, স্থানীয় ভাষা বলতে পারা গাইড, কিংবা গানের একটা সন্ধ্যা হলো উত্তর, আর এ সবেই টাকা লাগে। Ticket বিক্রির টাকায় এসব হলে, টাকা না নেওয়ার চেয়ে নেওয়াটাই হয়তো ন্যায্যতার জন্য বেশি কাজে আসে। যা আমি কখনো মানব না তা হলো শিশুদের কাছ থেকে টাকা নেওয়া। টাকা দেওয়ার সিদ্ধান্ত তাদের হাতে নেই, আর অভ্যাসটা কোথাও থেকে তো শুরু হতে হবে।" },
        ],
        groups: [
          {
            type: "ynng",
            instruction: t("Do the statements agree with the writer's views? Choose YES, NO or NOT GIVEN.", "কথাগুলো কি লেখকের মতের সাথে মেলে? মিললে YES, উল্টো হলে NO, মত জানা না গেলে NOT GIVEN।"),
            layout: { kind: "list" },
            questions: [
              { number: 1, prompt: "The writer's opinion about free entry has changed.", accepted: ["YES"], evidence: "I used to agree with them.", explain: t("\"Used to agree\" and \"no longer sure\" show a change.", "\"Used to agree\" আর \"no longer sure\" মত বদলের প্রমাণ।") },
              { number: 2, prompt: "Free entry brought mainly new visitors to the writer's museum.", accepted: ["NO"], evidence: "most of the extra visits were made by the same people coming more often", explain: t("The extra visits came from people who already visited.", "বাড়তি আসা আগের দর্শকদেরই।") },
              { number: 3, prompt: "Large museums should charge more than small ones.", accepted: ["NOT GIVEN"], evidence: "After ten years on the board of a small museum", explain: t("The writer worked at a small museum but never compares prices.", "লেখক ছোট জাদুঘরে ছিলেন, কিন্তু দামের তুলনা করেননি।") },
              { number: 4, prompt: "The price is the main reason why some people never visit museums.", accepted: ["NO"], evidence: "A ticket is rarely what keeps people away.", explain: t("\"Rarely\" makes this the opposite of the statement.", "\"Rarely\" শব্দটাই কথাটাকে উল্টো করে দেয়।") },
              { number: 5, prompt: "Children should be able to enter museums without paying.", accepted: ["YES"], evidence: "What I would never accept is a charge for children.", explain: t("Never accepting a charge means wanting free entry for children.", "টাকা নেওয়া কখনো না মানা মানে শিশুদের জন্য বিনামূল্যে চাওয়া।") },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "drill-summary-1",
    kind: "drill",
    title: t("The compass", "কম্পাস"),
    sections: [
      {
        skill: "reading",
        partNo: 1,
        title: "The compass",
        passage: [
          { en: "A thin piece of magnetic iron, left free to turn, will point roughly north and south. Chinese writers described this almost a thousand years ago, and one of them, Shen Kuo, explained how to hang a magnetised needle from a single thread of silk. Within a few decades sailors were floating such needles in a bowl of water to find their way under a cloudy sky.", bn: "চুম্বকিত লোহার পাতলা একটা টুকরো খোলা ঘুরতে দিলে মোটামুটি উত্তর-দক্ষিণ মুখ করে থাকে। প্রায় এক হাজার বছর আগে China-র লেখকেরা এর বর্ণনা দেন, আর তাঁদের একজন Shen Kuo বুঝিয়ে দেন কীভাবে রেশমের একটা সুতায় চুম্বকিত সুই ঝোলাতে হয়। কয়েক দশকের মধ্যেই নাবিকেরা মেঘলা আকাশের নিচে পথ খুঁজতে এক বাটি পানিতে এমন সুই ভাসাতেন।" },
          { en: "The idea was in use in the Mediterranean by about 1200. There the needle was later fixed to a card marked with the winds and put inside a small box, which kept it dry. It made winter voyages possible, because captains no longer had to wait for clear nights and a view of the stars. In the nineteenth century a new problem appeared. Ships were now built of iron, and the iron pulled the needle the wrong way. The cure was to place small magnets and balls of iron around the compass to balance the pull of the ship.", bn: "১২০০ সালের দিকে ভূমধ্যসাগরে এর ব্যবহার শুরু হয়। সেখানে পরে সুইটা বাতাসের দিক আঁকা একটা card-এ আটকে ছোট বাক্সে রাখা হয়, যাতে শুকনো থাকে। এতে শীতকালে যাত্রা সম্ভব হয়, কারণ captain-দের আর পরিষ্কার রাত আর তারা দেখার অপেক্ষা করতে হতো না। উনিশ শতকে নতুন সমস্যা দেখা দেয়। জাহাজ তখন লোহার তৈরি, আর লোহা সুইকে ভুল দিকে টানত। সমাধান ছিল compass-এর চারপাশে ছোট চুম্বক আর লোহার বল বসিয়ে জাহাজের টান সমান করা।" },
        ],
        groups: [
          {
            type: "summary",
            instruction: complete(t("Complete the summary below.", "নিচের summary পূরণ করুন।"), "wordFromPassage"),
            limit: { words: 1 },
            title: "How the compass developed",
            layout: {
              kind: "text",
              paragraphs: [
                "In China, a magnetised needle was first hung from a piece of {1}, and sailors later let it float in {2}. In the Mediterranean it was attached to a {3} and kept in a box. Ships could then travel in {4}, since captains did not need to see the stars. When ships began to be made of {5}, the compass no longer pointed the right way, and {6} had to be placed near it to correct the error.",
              ],
            },
            questions: [
              { number: 1, accepted: ["silk"], evidence: "hang a magnetised needle from a single thread of silk", explain: t("\"A piece of\" replaces \"a thread of\". The thread is made of silk.", "\"A thread of\" এখানে \"a piece of\"। সুতাটা রেশমের।") },
              { number: 2, accepted: ["water"], evidence: "floating such needles in a bowl of water", explain: t("The summary says \"float in\", so the liquid is needed, not the bowl.", "Summary-তে \"float in\" আছে, তাই বাটি নয়, তরলটা লাগবে।") },
              { number: 3, accepted: ["card"], evidence: "the needle was later fixed to a card marked with the winds", explain: t("\"Fixed to\" becomes \"attached to\".", "\"Fixed to\" এখানে \"attached to\"।") },
              { number: 4, accepted: ["winter"], evidence: "It made winter voyages possible", explain: t("The word winter is an adjective in the passage and a noun in the summary.", "Passage-এ winter adjective-এর কাজ করেছে, summary-তে noun।") },
              { number: 5, accepted: ["iron"], evidence: "Ships were now built of iron", explain: t("\"Built of\" becomes \"made of\".", "\"Built of\" এখানে \"made of\"।") },
              { number: 6, accepted: ["magnets"], evidence: "place small magnets and balls of iron around the compass", explain: t("The verb is \"had to be\", and the word you need is plural: magnets. \"Balls\" alone would not say what they are.", "শব্দটা plural: magnets। শুধু \"balls\" লিখলে কীসের বল তা বোঝা যায় না।") },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "drill-summary-bank-1",
    kind: "drill",
    title: t("Singing in the city", "শহরের গান"),
    sections: [
      {
        skill: "reading",
        partNo: 1,
        title: "Singing in the city",
        passage: [
          { en: "A bird sings to win a partner and to warn rivals, and neither message works if it cannot be heard. In towns the song has to compete with traffic, which is a low sound. In 2003 two Dutch scientists, Hans Slabbekoorn and Margriet Peet, recorded great tits across the city of Leiden and found that birds in noisy streets left out their lowest notes. In quiet gardens the same species went on using them.", bn: "পাখি গান গায় সঙ্গী পেতে আর প্রতিদ্বন্দ্বীকে সাবধান করতে, আর শোনা না গেলে কোনোটাই কাজ করে না। শহরে সেই গানকে পাল্লা দিতে হয় গাড়ির শব্দের সাথে, যা নিচু সুরের। ২০০৩ সালে দুই Dutch বিজ্ঞানী Hans Slabbekoorn আর Margriet Peet Leiden শহরজুড়ে great tit পাখির গান record করে দেখেন, কোলাহলের রাস্তার পাখিরা সবচেয়ে নিচু সুরগুলো বাদ দেয়। শান্ত বাগানে একই প্রজাতি সেগুলো ব্যবহার করে যাচ্ছিল।" },
          { en: "Whether the birds were able to change back was unknown until the spring of 2020, when streets around San Francisco fell silent. Elizabeth Derryberry and her colleagues compared the songs of sparrows there with recordings made in earlier years. The birds were singing more softly than before, yet their songs carried twice as far, and the low notes had returned. The change had taken weeks, not generations.", bn: "পাখিরা আবার আগের মতো হতে পারে কিনা জানা ছিল না ২০২০ সালের বসন্ত পর্যন্ত, যখন San Francisco-র চারপাশের রাস্তা নীরব হয়ে যায়। Elizabeth Derryberry ও তাঁর সহকর্মীরা সেখানকার চড়ুই জাতীয় পাখির গান আগের বছরের recording-এর সাথে মেলান। পাখিরা আগের চেয়ে আস্তে গাইছিল, তবু গান পৌঁছাচ্ছিল দ্বিগুণ দূরে, আর নিচু সুরগুলো ফিরে এসেছিল। বদলটা হয়েছে কয়েক সপ্তাহে, বহু প্রজন্মে নয়।" },
        ],
        groups: [
          {
            type: "summary_bank",
            instruction: t("Complete the summary using the list of words, A to H.", "A থেকে H-এর শব্দতালিকা দিয়ে summary পূরণ করুন।"),
            title: "City birds",
            layout: {
              kind: "text",
              paragraphs: [
                "Birds sing to find a mate and to keep others away. In cities the {1} notes of their songs are hidden by traffic. A study in Leiden showed that birds living in {2} places had stopped using these notes. During 2020, when there was little traffic in San Francisco, sparrows sang more {3}, but could be heard over a greater {4}. The speed of the change was {5}.",
              ],
            },
            options: [
              { key: "A", text: "quietly" },
              { key: "B", text: "slow" },
              { key: "C", text: "deep" },
              { key: "D", text: "loud" },
              { key: "E", text: "distance" },
              { key: "F", text: "rapid" },
              { key: "G", text: "often" },
              { key: "H", text: "period" },
            ],
            questions: [
              { number: 1, accepted: ["C"], evidence: "traffic, which is a low sound", explain: t("A low note is a deep note. Traffic hides sounds of the same pitch.", "নিচু সুর মানে deep। গাড়ির শব্দ একই রকম সুরকে ঢেকে দেয়।") },
              { number: 2, accepted: ["D"], evidence: "birds in noisy streets left out their lowest notes", explain: t("Noisy means loud.", "Noisy মানে loud।") },
              { number: 3, accepted: ["A"], evidence: "The birds were singing more softly than before", explain: t("\"More\" needs an adverb here. Softly means quietly.", "\"More\"-এর পরে এখানে adverb লাগে। Softly মানে quietly।") },
              { number: 4, accepted: ["E"], evidence: "their songs carried twice as far", explain: t("\"Twice as far\" is about distance, not time.", "\"Twice as far\" দূরত্বের কথা, সময়ের নয়।") },
              { number: 5, accepted: ["F"], evidence: "The change had taken weeks, not generations.", explain: t("Weeks instead of generations: a rapid change.", "প্রজন্মের বদলে সপ্তাহ: দ্রুত বদল।") },
            ],
          },
        ],
      },
    ],
  },
];
