import type { Test } from "@/features/tests/types";

import { complete, line, narrator, pause, t } from "../helpers";

export const listeningDrills: Test[] = [
  {
    id: "drill-notes-1",
    kind: "drill",
    title: t("A short talk on paper", "কাগজ নিয়ে ছোট একটা কথা"),
    sections: [
      {
        skill: "listening",
        partNo: 1,
        title: "A short talk on paper",
        audio: "drills/notes-1",
        speakers: { P: { name: "Lecturer", voice: "bf_isabella" } },
        script: [
          narrator("You will hear part of a talk about the history of paper. Look at questions 1 to 6."),
          pause(20),
          line("P", "Before there was paper, people wrote on whatever they had. In China they used strips of bamboo, which were heavy, or silk, which was light but far too expensive for everyday use.", "কাগজ আসার আগে মানুষ হাতের কাছে যা পেত তাতেই লিখত। China-তে ব্যবহার হতো বাঁশের ফালি, যা ভারী, কিংবা রেশম, যা হালকা কিন্তু প্রতিদিনের জন্য ভীষণ দামি।"),
          line("P", "Around two thousand years ago, Chinese workers found a cheaper way. They took old rags, tree bark and fishing nets, and beat them in water until they fell apart. Then they lifted a thin layer out on a screen, and left it to dry in the sun.", "প্রায় দুই হাজার বছর আগে China-র কারিগরেরা সস্তা একটা উপায় পান। পুরোনো ছেঁড়া কাপড়, গাছের ছাল আর মাছ ধরার জাল পানিতে পিটিয়ে নরম করতেন। তারপর জালির ওপর পাতলা একটা স্তর তুলে রোদে শুকাতে দিতেন।"),
          line("P", "For centuries the method stayed in East Asia. It reached Samarkand, in Central Asia, in the eighth century, and from there it moved west along the trade routes. Baghdad soon had a whole street of shops selling paper and books.", "শত শত বছর পদ্ধতিটা পূর্ব এশিয়াতেই ছিল। আট শতকে তা মধ্য এশিয়ার Samarkand-এ পৌঁছায়, সেখান থেকে বাণিজ্যপথ ধরে পশ্চিমে যায়। শিগগিরই Baghdad-এ কাগজ আর বইয়ের দোকানে ভরা আস্ত একটা রাস্তা হয়।"),
          line("P", "European paper was made from rags as well, until there simply weren't enough of them. Only in the middle of the nineteenth century did people learn to make it from wood. That made paper very cheap, and for the first time ordinary families could afford a daily newspaper.", "ইউরোপের কাগজও ছেঁড়া কাপড় থেকে হতো, যতদিন না কাপড়ে টান পড়ে। উনিশ শতকের মাঝামাঝি এসে মানুষ কাঠ থেকে কাগজ বানাতে শেখে। তাতে কাগজ খুব সস্তা হয়, আর প্রথমবারের মতো সাধারণ পরিবার দৈনিক খবরের কাগজ কিনতে পারে।"),
          pause(10),
        ],
        groups: [
          {
            type: "notes",
            instruction: complete(t("Complete the notes below.", "নিচের notes পূরণ করুন।"), "word"),
            limit: { words: 1 },
            title: "The history of paper",
            layout: {
              kind: "notes",
              sections: [
                { heading: "Before paper", lines: ["Bamboo was heavy; {1} cost too much"] },
                { heading: "First paper", lines: ["Made from rags, bark and fishing {2}", "Dried in the {3}"] },
                { heading: "Later", lines: ["Spread west along {4} routes", "From the nineteenth century, made from {5}", "Families could now buy a daily {6}"] },
              ],
            },
            questions: [
              { number: 1, accepted: ["silk"], evidence: "or silk, which was light but far too expensive for everyday use", explain: t("\"Far too expensive\" becomes \"cost too much\".", "\"Far too expensive\" এখানে \"cost too much\"।") },
              { number: 2, accepted: ["nets"], evidence: "They took old rags, tree bark and fishing nets", explain: t("The word is plural: nets.", "শব্দটা plural: nets।") },
              { number: 3, accepted: ["sun"], evidence: "left it to dry in the sun", explain: t("The thin layer dried in the sun.", "পাতলা স্তরটা রোদে শুকানো হতো।") },
              { number: 4, accepted: ["trade"], evidence: "it moved west along the trade routes", explain: t("Trade routes are the roads that merchants used.", "Trade routes মানে বণিকদের চলার পথ।") },
              { number: 5, accepted: ["wood"], evidence: "did people learn to make it from wood", explain: t("Before this, European paper was made from rags.", "এর আগে ইউরোপের কাগজও ছেঁড়া কাপড় থেকে হতো।") },
              { number: 6, accepted: ["newspaper"], evidence: "ordinary families could afford a daily newspaper", explain: t("Newspaper is one word.", "Newspaper এক শব্দ।") },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "drill-form-1",
    kind: "drill",
    title: t("A lost bag", "হারানো ব্যাগ"),
    sections: [
      {
        skill: "listening",
        partNo: 1,
        title: "A lost bag",
        audio: "drills/form-1",
        speakers: {
          M: { name: "Officer", voice: "bm_fable" },
          W: { name: "Passenger", voice: "af_bella" },
        },
        script: [
          narrator("You will hear a passenger reporting a lost bag at a railway station. Look at questions 1 to 6."),
          pause(20),
          line("M", "Lost property, can I help you?", "হারানো জিনিসের দপ্তর, কীভাবে সাহায্য করতে পারি?"),
          line("W", "Yes, I left my bag on a train this morning. My name's Helen Carver. That's C, A, R, V, E, R.", "হ্যাঁ, আজ সকালে train-এ ব্যাগ ফেলে এসেছি। আমার নাম Helen Carver। বানান C, A, R, V, E, R।"),
          line("M", "Thank you. And which train was it?", "ধন্যবাদ। কোন train ছিল?"),
          line("W", "The one from Bristol. I usually get the eight thirty, but I missed it, so it was the nine ten.", "Bristol থেকে আসা। সাধারণত সাড়ে আটটারটা ধরি, কিন্তু মিস করেছি, তাই নয়টা দশেরটা ছিল।"),
          line("M", "Nine ten. Fine. What does the bag look like?", "নয়টা দশ। আচ্ছা। ব্যাগটা দেখতে কেমন?"),
          line("W", "It's a small backpack. People always think it's black, but it's actually dark green.", "ছোট একটা backpack। সবাই ভাবে কালো, আসলে গাঢ় সবুজ।"),
          line("M", "And was there anything valuable inside?", "ভেতরে দামি কিছু ছিল?"),
          line("W", "Not really. My purse was in my pocket, luckily. There was a book, an umbrella, and my glasses. It's the glasses I'm worried about, I can't read without them.", "তেমন না। ভাগ্যিস purse পকেটে ছিল। একটা বই, একটা ছাতা আর আমার চশমা ছিল। চশমা নিয়েই চিন্তা, ওটা ছাড়া পড়তে পারি না।"),
          line("M", "I understand. And what's the best number to reach you on?", "বুঝতে পারছি। কোন নম্বরে আপনাকে পাওয়া যাবে?"),
          line("W", "It's oh seven seven, four one nine, double two six.", "শূন্য সাত সাত, চার এক নয়, দুই দুই ছয়।"),
          line("M", "Oh seven seven, four one nine, two two six. Right. If we find it, we'll keep it here for a month, and there's a charge of five pounds when you collect it.", "শূন্য সাত সাত, চার এক নয়, দুই দুই ছয়। ঠিক আছে। পেলে এক মাস এখানে রাখব, আর নেওয়ার সময় পাঁচ পাউন্ড দিতে হবে।"),
          pause(10),
        ],
        groups: [
          {
            type: "form",
            instruction: complete(t("Complete the form below.", "নিচের form পূরণ করুন।"), "wordOrNumber"),
            limit: { words: 1, number: true },
            title: "Lost property",
            layout: {
              kind: "table",
              rows: [
                ["Name", "Helen {1}"],
                ["Train from Bristol at", "{2}"],
                ["Colour of bag", "dark {3}"],
                ["Contents", "book, umbrella, {4}"],
                ["Phone", "{5}"],
                ["Charge", "£{6}"],
              ],
            },
            questions: [
              { number: 1, accepted: ["Carver"], evidence: "That's C, A, R, V, E, R.", explain: t("Listen to the letters, not only to the name.", "শুধু নাম নয়, অক্ষরগুলো শুনুন।") },
              { number: 2, accepted: ["9.10", "910"], evidence: "I missed it, so it was the nine ten", explain: t("8.30 is her usual train, but she missed it.", "৮.৩০ তাঁর রোজকার train, কিন্তু সেটা মিস করেছেন।") },
              { number: 3, accepted: ["green"], evidence: "it's actually dark green", explain: t("\"Actually\" corrects what came before: not black.", "\"Actually\" আগের কথাটা শুধরে দেয়: কালো নয়।") },
              { number: 4, accepted: ["glasses"], evidence: "There was a book, an umbrella, and my glasses.", explain: t("Her purse was in her pocket, not in the bag.", "Purse ছিল পকেটে, ব্যাগে নয়।") },
              { number: 5, accepted: ["077419226"], evidence: "It's oh seven seven, four one nine, double two six.", explain: t("\"Oh\" is 0, and \"double two\" is 22.", "\"Oh\" মানে 0, \"double two\" মানে 22।") },
              { number: 6, accepted: ["5"], evidence: "there's a charge of five pounds when you collect it", explain: t("The £ sign is already there, so write only the number.", "£ চিহ্ন আগেই দেওয়া, শুধু সংখ্যা লিখুন।") },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "drill-matching-1",
    kind: "drill",
    title: t("Choosing an evening class", "সন্ধ্যার class বাছা"),
    sections: [
      {
        skill: "listening",
        partNo: 1,
        title: "Choosing an evening class",
        audio: "drills/matching-1",
        speakers: {
          A: { name: "Nina", voice: "bf_emma" },
          B: { name: "Jack", voice: "am_puck" },
        },
        script: [
          narrator("You will hear two friends talking about evening classes. Look at questions 1 to 5, and at the comments A to G."),
          pause(25),
          line("A", "Jack, you've tried nearly every evening class at the college. Which one should I do?", "Jack, college-এর প্রায় সব সন্ধ্যার class তো তুমি করেছ। আমি কোনটা করব?"),
          line("B", "Well, let's see. Cooking was the first one I did. It was lovely, but you have to buy all your own ingredients, and that adds up. I spent more on food than on the class itself.", "দেখি। প্রথমে করেছিলাম cooking। চমৎকার ছিল, কিন্তু সব উপকরণ নিজে কিনতে হয়, আর খরচ বাড়তেই থাকে। Class-এর চেয়ে খাবারেই বেশি গেছে।"),
          line("A", "Hmm. What about Italian?", "হুম। Italian কেমন?"),
          line("B", "I enjoyed Italian. Just don't leave it until the last minute. There are only twelve places, and they go in the first two days.", "Italian ভালো লেগেছে। শুধু শেষ মুহূর্তের জন্য রেখো না। মাত্র বারোটা আসন, প্রথম দু দিনেই শেষ।"),
          line("A", "OK, I'll remember that. And the drawing class? I can't draw at all.", "আচ্ছা, মনে রাখব। আর drawing class? আমি তো একদমই আঁকতে পারি না।"),
          line("B", "Nor could I! Nobody in the room could. The teacher starts from nothing, with straight lines. It's made for people like us.", "আমিও পারতাম না! ঘরের কেউই না। শিক্ষক একদম শূন্য থেকে শুরু করেন, সোজা দাগ দিয়ে। আমাদের মতো মানুষের জন্যই বানানো।"),
          line("A", "That's encouraging. Did you do yoga as well?", "শুনে সাহস পেলাম। Yoga-ও করেছ?"),
          line("B", "I did, and the class is good, but they've moved it to a school on the other side of town. By the time you get there and back, the whole evening's gone.", "করেছি, class-টা ভালো, কিন্তু ওটা শহরের অন্য প্রান্তের একটা স্কুলে সরিয়ে নিয়েছে। যেতে আসতেই পুরো সন্ধ্যা শেষ।"),
          line("A", "And photography?", "আর photography?"),
          line("B", "Photography's interesting. The teacher works for a newspaper, so you hear what the job is really like. That was the best part for me, all the stories.", "Photography বেশ মজার। শিক্ষক একটা খবরের কাগজে কাজ করেন, তাই কাজটা আসলে কেমন শোনা যায়। আমার কাছে ওটাই সেরা ছিল, সব গল্প।"),
          pause(10),
        ],
        groups: [
          {
            type: "matching",
            instruction: t("What does Jack say about each class? Choose the correct letter, A to G.", "প্রতিটা class নিয়ে Jack কী বলে? A থেকে G-এর সঠিক অক্ষর বাছুন।"),
            layout: { kind: "list" },
            options: [
              { key: "A", text: "It is good for complete beginners." },
              { key: "B", text: "There are hidden costs." },
              { key: "C", text: "The teacher has real experience of the work." },
              { key: "D", text: "There is a lot of homework." },
              { key: "E", text: "It is a long way to travel." },
              { key: "F", text: "You need to book early." },
              { key: "G", text: "The groups are too big." },
            ],
            questions: [
              { number: 1, prompt: "Cooking", accepted: ["B"], evidence: "you have to buy all your own ingredients, and that adds up", explain: t("You pay for the food as well as the class: hidden costs.", "Class-এর টাকার ওপর উপকরণের খরচ: লুকানো খরচ।") },
              { number: 2, prompt: "Italian", accepted: ["F"], evidence: "Just don't leave it until the last minute.", explain: t("The places go in two days, so book early. Twelve people is not a big group.", "দু দিনেই আসন শেষ, তাই আগে book করতে হবে। বারোজন বড় দল নয়।") },
              { number: 3, prompt: "Drawing", accepted: ["A"], evidence: "The teacher starts from nothing, with straight lines.", explain: t("\"Starts from nothing\" means for beginners.", "\"Starts from nothing\" মানে একদম নতুনদের জন্য।") },
              { number: 4, prompt: "Yoga", accepted: ["E"], evidence: "they've moved it to a school on the other side of town", explain: t("The class is good, but the journey takes the whole evening.", "Class ভালো, কিন্তু যাতায়াতেই সন্ধ্যা শেষ।") },
              { number: 5, prompt: "Photography", accepted: ["C"], evidence: "The teacher works for a newspaper, so you hear what the job is really like.", explain: t("The teacher does the job in real life.", "শিক্ষক বাস্তবে এই কাজটাই করেন।") },
            ],
          },
        ],
      },
    ],
  },
];
