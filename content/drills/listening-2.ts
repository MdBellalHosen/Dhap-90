import type { Test } from "@/features/tests/types";

import { complete, line, narrator, pause, t } from "../helpers";

export const listeningDrills2: Test[] = [
  {
    id: "drill-mcq-1",
    kind: "drill",
    title: t("The repair cafe", "মেরামতের cafe"),
    sections: [
      {
        skill: "listening",
        partNo: 1,
        title: "The repair cafe",
        audio: "drills/mcq-1",
        speakers: {
          H: { name: "Presenter", voice: "bm_fable" },
          R: { name: "Rosa", voice: "af_bella" },
        },
        script: [
          narrator("You will hear a radio interview with Rosa, who runs a repair cafe. Look at questions 1 to 5."),
          pause(30),
          line("H", "Rosa, people bring broken things to your cafe, and volunteers mend them. Where did the idea come from?", "Rosa, মানুষ আপনার cafe-তে ভাঙা জিনিস আনে, আর স্বেচ্ছাসেবীরা সারিয়ে দেন। ভাবনাটা এলো কোথা থেকে?"),
          line("R", "Well, I'd read about one in Amsterdam, and I liked it, but that wasn't really what got me started. My neighbour was about to throw away a perfectly good lamp, and my father mended it in five minutes. I thought, how many more of those are there in this street?", "Amsterdam-এর একটার কথা পড়েছিলাম, ভালোও লেগেছিল, কিন্তু শুরু আসলে সেখান থেকে হয়নি। আমার প্রতিবেশী একদম ভালো একটা বাতি ফেলে দিচ্ছিলেন, আর আমার বাবা পাঁচ মিনিটে সেটা সারিয়ে দেন। ভাবলাম, এই রাস্তায় এমন আর কত আছে?"),
          line("H", "And what do people bring most often?", "মানুষ সবচেয়ে বেশি কী আনে?"),
          line("R", "I expected clothes, and we bought two sewing machines for that. We do get some bicycles in the spring. But week after week, it's small kitchen machines. Toasters, mostly.", "ভেবেছিলাম কাপড়, সে জন্য দুটো সেলাই মেশিনও কিনেছিলাম। বসন্তে কিছু সাইকেলও আসে। কিন্তু সপ্তাহের পর সপ্তাহ আসে রান্নাঘরের ছোট যন্ত্র। বেশির ভাগ toaster।"),
          line("H", "Is it difficult to keep the cafe going?", "Cafe চালিয়ে যাওয়া কি কঠিন?"),
          line("R", "People assume it's money, but we need very little. The church gives us the room. And there are always customers. The hard part is finding people with the skills, who can give up a Saturday.", "সবাই ভাবে সমস্যা টাকা, কিন্তু আমাদের খুব কম লাগে। ঘরটা church দেয়। আর আসার মানুষেরও অভাব নেই। কঠিন হলো এমন দক্ষ মানুষ পাওয়া, যিনি একটা শনিবার দিতে পারবেন।"),
          line("H", "And what do visitors get out of it, apart from a working toaster?", "একটা সচল toaster ছাড়া মানুষ আর কী পায়?"),
          line("R", "Two things, I'd say. They sit beside the person who's doing the repair, so they go home knowing how to do it next time. And they talk. We've got people who live alone and come every week, and half the time they haven't got anything to mend. We don't save anybody a fortune, to be honest. A new toaster's cheap.", "দুটো জিনিস বলব। যিনি সারাচ্ছেন তাঁর পাশে বসে দেখে, তাই পরেরবার নিজে করতে শিখে বাড়ি যায়। আর গল্প করে। একা থাকেন এমন কেউ কেউ প্রতি সপ্তাহে আসেন, অর্ধেক সময় সারানোর কিছুই থাকে না। সত্যি বলতে কারো অনেক টাকা বাঁচাই না। নতুন toaster সস্তা।"),
          pause(10),
        ],
        groups: [
          {
            type: "mcq",
            instruction: t("Choose the correct letter, A, B or C.", "সঠিক অক্ষরটা বাছুন: A, B বা C।"),
            layout: { kind: "list" },
            questions: [
              {
                number: 1,
                prompt: "What made Rosa start the repair cafe?",
                options: [
                  { key: "A", text: "an article about another cafe" },
                  { key: "B", text: "something that happened near her home" },
                  { key: "C", text: "a suggestion from her father" },
                ],
                accepted: ["B"],
                evidence: "My neighbour was about to throw away a perfectly good lamp",
                explain: t("She had read about one, but says \"that wasn't really what got me started\". Her father mended a lamp; he suggested nothing.", "পড়েছিলেন ঠিকই, কিন্তু বলেন \"that wasn't really what got me started\"। বাবা বাতি সারিয়েছিলেন, পরামর্শ দেননি।"),
              },
              {
                number: 2,
                prompt: "What do people bring most often?",
                options: [
                  { key: "A", text: "clothes" },
                  { key: "B", text: "bicycles" },
                  { key: "C", text: "kitchen equipment" },
                ],
                accepted: ["C"],
                evidence: "But week after week, it's small kitchen machines.",
                explain: t("Clothes were what she expected. \"But\" brings the real answer.", "কাপড় ছিল তাঁর ধারণা। \"But\"-এর পরেই আসল উত্তর।"),
              },
              {
                number: 3,
                prompt: "What is the cafe's biggest problem?",
                options: [
                  { key: "A", text: "finding enough helpers" },
                  { key: "B", text: "paying for the room" },
                  { key: "C", text: "attracting customers" },
                ],
                accepted: ["A"],
                evidence: "The hard part is finding people with the skills",
                explain: t("The room is free and customers always come.", "ঘর বিনামূল্যে, আসার মানুষও সবসময় আছে।"),
              },
            ],
          },
          {
            type: "mcq_multi",
            instruction: t("Choose TWO letters, A to E.", "A থেকে E-এর মধ্যে দুটো অক্ষর বাছুন।"),
            title: "Which TWO benefits for visitors does Rosa mention?",
            layout: { kind: "list" },
            options: [
              { key: "A", text: "They save a lot of money." },
              { key: "B", text: "They learn to repair things themselves." },
              { key: "C", text: "They can sell what they have mended." },
              { key: "D", text: "They have company." },
              { key: "E", text: "They get free coffee." },
            ],
            questions: [
              { number: 4, accepted: ["B"], evidence: "so they go home knowing how to do it next time", explain: t("Knowing how to do it next time means they have learned it.", "পরেরবার নিজে করতে পারা মানে শিখে গেছে।") },
              { number: 5, accepted: ["D"], evidence: "We've got people who live alone and come every week", explain: t("People who live alone come to talk. A is wrong: \"We don't save anybody a fortune\".", "একা মানুষ গল্প করতে আসেন। A ভুল: \"We don't save anybody a fortune\"।") },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "drill-map-1",
    kind: "drill",
    title: t("Inside the museum", "জাদুঘরের ভেতরে"),
    sections: [
      {
        skill: "listening",
        partNo: 1,
        title: "Inside the museum",
        audio: "drills/map-1",
        speakers: { G: { name: "Guide", voice: "bf_emma" } },
        script: [
          narrator("You will hear a guide describing the plan of a museum. Look at the plan, and at questions 1 to 4."),
          pause(25),
          line("G", "Welcome to the Harbour Museum. We're standing just inside the main entrance, looking into the building. Before we begin, let me tell you where things are.", "Harbour Museum-এ স্বাগতম। আমরা মূল প্রবেশপথের ঠিক ভেতরে দাঁড়িয়ে, ভবনের ভেতরের দিকে তাকিয়ে। শুরুর আগে বলে দিই কোনটা কোথায়।"),
          line("G", "If you've got a coat or a heavy bag, you can leave it in the cloakroom. It's the first door on your right. The door on your left is only an office, so please don't go in there.", "Coat বা ভারী ব্যাগ থাকলে cloakroom-এ রাখতে পারেন। ডান দিকের প্রথম দরজাটা। বাঁ দিকের দরজা শুধু অফিস, ওখানে ঢুকবেন না।"),
          line("G", "Now look straight ahead, and you'll see the round hall. On the left of the hall is the ship gallery, which is what most people come for. If you have children with you, cross to the other side of the hall, directly opposite the ships. That's the children's room, and they can touch everything in it.", "এবার সোজা সামনে তাকান, গোল হলঘরটা দেখবেন। হলঘরের বাঁয়ে জাহাজের gallery, বেশির ভাগ মানুষ ওটার জন্যই আসেন। সাথে শিশু থাকলে হলঘরের অন্য পাশে যান, জাহাজের ঠিক উল্টো দিকে। ওটা শিশুদের ঘর, সব কিছু ছুঁয়ে দেখা যায়।"),
          line("G", "Walk on through the hall, and you come to the stairs at the back. The cafe is in the corner to the left of the stairs. It gets busy at one o'clock, so go early.", "হলঘর পেরিয়ে এগোলে পেছনে সিঁড়ি। Cafe সিঁড়ির বাঁ দিকের কোণায়। একটার দিকে ভিড় হয়, তাই আগে যান।"),
          line("G", "And finally, the shop. It used to be beside the entrance, but we've moved it. You'll now find it in the other back corner, on the right of the stairs, next to the garden door.", "সবশেষে দোকান। আগে প্রবেশপথের পাশে ছিল, এখন সরানো হয়েছে। এখন পাবেন পেছনের অন্য কোণায়, সিঁড়ির ডানে, বাগানের দরজার পাশে।"),
          pause(10),
        ],
        groups: [
          {
            type: "map",
            instruction: t("Label the plan. Choose the correct letter, A to E.", "নকশায় কোনটা কোথায়, A থেকে E-এর সঠিক অক্ষর বাছুন।"),
            title: "Harbour Museum",
            layout: { kind: "list", figure: "harbour-museum" },
            options: ["A", "B", "C", "D", "E"].map((key) => ({ key, text: "" })),
            questions: [
              { number: 1, prompt: "Cloakroom", accepted: ["B"], evidence: "It's the first door on your right.", explain: t("You are looking in from the entrance, so right is B. A is the office.", "প্রবেশপথ থেকে ভেতরে তাকিয়ে আছেন, তাই ডান মানে B। A হলো অফিস।") },
              { number: 2, prompt: "Children's room", accepted: ["C"], evidence: "cross to the other side of the hall, directly opposite the ships", explain: t("The ships are on the left of the hall, so the opposite side is C.", "জাহাজ হলঘরের বাঁয়ে, তাই উল্টো দিক মানে C।") },
              { number: 3, prompt: "Cafe", accepted: ["D"], evidence: "The cafe is in the corner to the left of the stairs.", explain: t("The stairs are at the back. The left corner is D.", "সিঁড়ি পেছনে। বাঁ কোণ হলো D।") },
              { number: 4, prompt: "Shop", accepted: ["E"], evidence: "You'll now find it in the other back corner, on the right of the stairs", explain: t("\"Used to be\" tells you the first place is old news.", "\"Used to be\" শুনলেই বুঝবেন আগের জায়গাটা এখন আর ঠিক নয়।") },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "drill-flow-1",
    kind: "drill",
    title: t("From leaf to cup", "পাতা থেকে কাপে"),
    sections: [
      {
        skill: "listening",
        partNo: 1,
        title: "From leaf to cup",
        audio: "drills/flow-1",
        speakers: {
          A: { name: "Farah", voice: "bf_isabella" },
          B: { name: "Tom", voice: "am_michael" },
        },
        script: [
          narrator("You will hear two students talking about how black tea is made. Look at questions 1 to 5."),
          pause(25),
          line("B", "Farah, you visited a tea garden in Sylhet, didn't you? Could you check my diagram for the presentation?", "Farah, তুমি তো Sylhet-এর চা বাগানে গিয়েছিলে, তাই না? Presentation-এর জন্য আমার diagram-টা একটু দেখবে?"),
          line("A", "Of course. So, the picking comes first. They only take the top two leaves and the bud, all by hand.", "নিশ্চয়ই। প্রথমে পাতা তোলা। শুধু ওপরের দুটো পাতা আর কুঁড়ি নেয়, সব হাতে।"),
          line("B", "Two leaves and a bud. Got it. Then the leaves are dried in the oven?", "দুটো পাতা আর একটা কুঁড়ি। লিখলাম। তারপর পাতা চুল্লিতে শুকায়?"),
          line("A", "Not yet. First they're spread out on long tables, and air is blown over them for about fifteen hours. That makes them soft, so they don't break.", "এখনই না। আগে লম্বা টেবিলে বিছিয়ে প্রায় পনেরো ঘণ্টা বাতাস দেওয়া হয়। এতে পাতা নরম হয়, ভাঙে না।"),
          line("B", "OK. And after that they go through the rollers.", "আচ্ছা। তারপর roller-এর মধ্য দিয়ে যায়।"),
          line("A", "Right. The machine rolls them, and that lets the juice out. Then comes the part I didn't know about. They leave the tea in a cool room for an hour or two, and it turns brown, just like a cut apple.", "ঠিক। যন্ত্র পাতা পাকায়, তাতে রস বেরিয়ে আসে। তারপরের অংশটা আমি জানতাম না। চা একটা ঠান্ডা ঘরে এক-দুই ঘণ্টা রেখে দেয়, আর তা বাদামি হয়ে যায়, ঠিক কাটা আপেলের মতো।"),
          line("B", "And then the oven?", "তারপর চুল্লি?"),
          line("A", "Yes, now it's the oven. The heat stops the change and dries the tea. And last of all, they shake it through screens, so that it's sorted by size before it goes into the boxes.", "হ্যাঁ, এবার চুল্লি। তাপে বদলটা থামে আর চা শুকায়। সবশেষে জালির ওপর ঝাঁকিয়ে আকার অনুযায়ী আলাদা করে, তারপর বাক্সে ভরে।"),
          line("B", "By size, not quality. That's useful, I had that wrong.", "আকার অনুযায়ী, মান অনুযায়ী নয়। ভালো হলো, ওটা ভুল লিখেছিলাম।"),
          pause(10),
        ],
        groups: [
          {
            type: "flow_chart",
            instruction: complete(t("Complete the flow-chart below.", "নিচের flow-chart পূরণ করুন।"), "word"),
            limit: { words: 1 },
            title: "How black tea is made",
            layout: {
              kind: "flow",
              steps: [
                "The top two leaves and the bud are picked by {1}.",
                "Air is blown over the leaves until they are {2}.",
                "The leaves are rolled by a machine, which lets out the {3}.",
                "The tea is left in a cool room, where it turns {4}.",
                "The tea is dried in an oven.",
                "The tea is sorted by {5} and packed in boxes.",
              ],
            },
            questions: [
              { number: 1, accepted: ["hand"], evidence: "They only take the top two leaves and the bud, all by hand.", explain: t("\"By hand\" means without a machine.", "\"By hand\" মানে যন্ত্র ছাড়া, হাতে।") },
              { number: 2, accepted: ["soft"], evidence: "That makes them soft, so they don't break.", explain: t("The gap comes after \"are\", so you need an adjective.", "\"Are\"-এর পরে adjective লাগবে।") },
              { number: 3, accepted: ["juice"], evidence: "The machine rolls them, and that lets the juice out.", explain: t("\"Lets the juice out\" becomes \"lets out the juice\".", "\"Lets the juice out\" এখানে \"lets out the juice\"।") },
              { number: 4, accepted: ["brown"], evidence: "it turns brown, just like a cut apple", explain: t("The flow-chart gives the same verb: turns.", "Flow-chart-এ একই verb আছে: turns।") },
              { number: 5, accepted: ["size"], evidence: "so that it's sorted by size before it goes into the boxes", explain: t("Tom first thought it was quality, and then corrects himself.", "Tom প্রথমে quality ভেবেছিল, পরে নিজেই শুধরে নেয়।") },
            ],
          },
        ],
      },
    ],
  },
];
