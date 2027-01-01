import type { Test } from "@/features/tests/types";

import { complete, t } from "../helpers";

/* One short text and a few questions for each reading type that Full Test 1 uses little or not at all. */

export const readingDrills: Test[] = [
  {
    id: "drill-tfng-1",
    kind: "drill",
    title: t("The octopus", "অক্টোপাস"),
    sections: [
      {
        skill: "reading",
        partNo: 1,
        title: "The octopus",
        passage: [
          {
            en: "An octopus has three hearts and blue blood. Two of the hearts push blood through the gills, where it picks up oxygen, and the third sends it round the rest of the body. When the animal swims, this third heart stops beating, which may be why an octopus usually prefers to crawl. More than half of its nerve cells are in its arms, so an arm can explore a hole while the rest of the animal is busy with something else.",
            bn: "Octopus-এর তিনটা হৃৎপিণ্ড আর নীল রক্ত। দুটো হৃৎপিণ্ড রক্তকে ফুলকার মধ্য দিয়ে ঠেলে, যেখানে তা oxygen নেয়, আর তৃতীয়টা রক্ত পাঠায় বাকি শরীরে। সাঁতার কাটার সময় এই তৃতীয় হৃৎপিণ্ড থেমে যায়। হয়তো সে জন্যই octopus সাধারণত হামাগুড়ি দিতে পছন্দ করে। এর অর্ধেকের বেশি স্নায়ুকোষ বাহুতে, তাই বাকি শরীর অন্য কাজে ব্যস্ত থাকলেও একটা বাহু গর্ত খুঁজে দেখতে পারে।",
          },
          {
            en: "Octopuses in laboratories have learned to open jars and to tell one person from another. For such clever animals, their lives are surprisingly short. Few species live longer than five years, and many die after one or two. A female stops eating while she guards her eggs, and she dies soon after they hatch, so no octopus is ever taught anything by its mother.",
            bn: "গবেষণাগারে octopus বয়ামের ঢাকনা খুলতে আর মানুষ আলাদা করে চিনতে শিখেছে। এত বুদ্ধিমান প্রাণীর আয়ু আশ্চর্যরকম কম। খুব কম প্রজাতি পাঁচ বছরের বেশি বাঁচে, অনেকে এক-দুই বছরেই মরে যায়। ডিম পাহারা দেওয়ার সময় স্ত্রী octopus খাওয়া বন্ধ করে দেয়, আর ডিম ফোটার পরপরই মারা যায়। তাই কোনো octopus কখনো মায়ের কাছ থেকে কিছু শেখে না।",
          },
        ],
        groups: [
          {
            type: "tfng",
            instruction: t("Choose TRUE, FALSE or NOT GIVEN.", "মিললে TRUE, উল্টো হলে FALSE, তথ্য না থাকলে NOT GIVEN।"),
            layout: { kind: "list" },
            questions: [
              { number: 1, prompt: "All three hearts of an octopus beat while it is swimming.", accepted: ["FALSE"], evidence: "When the animal swims, this third heart stops beating", explain: t("One of the three stops, so \"all three\" is wrong.", "তিনটার একটা থেমে যায়, তাই \"all three\" ভুল।") },
              { number: 2, prompt: "Most of an octopus's nerve cells are found in its arms.", accepted: ["TRUE"], evidence: "More than half of its nerve cells are in its arms", explain: t("\"More than half\" means most.", "\"More than half\" মানে বেশির ভাগ।") },
              { number: 3, prompt: "Octopuses in the sea are more intelligent than those in laboratories.", accepted: ["NOT GIVEN"], evidence: "Octopuses in laboratories have learned to open jars", explain: t("Only laboratory animals are mentioned. There is no comparison.", "শুধু গবেষণাগারের প্রাণীর কথা আছে, তুলনা নেই।") },
              { number: 4, prompt: "Many octopuses live for only a year or two.", accepted: ["TRUE"], evidence: "many die after one or two", explain: t("\"One or two\" refers to years.", "\"One or two\" মানে এক বা দুই বছর।") },
              { number: 5, prompt: "Young octopuses learn to hunt by watching their mother.", accepted: ["FALSE"], evidence: "no octopus is ever taught anything by its mother", explain: t("The mother dies soon after the eggs hatch.", "ডিম ফোটার পরপরই মা মারা যায়।") },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "drill-match-info-1",
    kind: "drill",
    title: t("The potato", "আলু"),
    sections: [
      {
        skill: "reading",
        partNo: 1,
        title: "The potato",
        passage: [
          { label: "A", en: "The potato was first grown in the Andes mountains of South America, several thousand years ago. Farmers there learned to keep it for years by leaving it out in the freezing night air and then pressing the water out with their feet.", bn: "আলু প্রথম চাষ হয় কয়েক হাজার বছর আগে দক্ষিণ আমেরিকার Andes পাহাড়ে। সেখানকার কৃষকেরা শিখেছিলেন রাতের হিমে ফেলে রেখে পরে পা দিয়ে চেপে পানি বের করে আলু বছরের পর বছর রাখা যায়।" },
          { label: "B", en: "Spanish ships carried the plant to Europe in the sixteenth century, but people there did not welcome it. It was not mentioned in the Bible, it grew under the ground, and its leaves are poisonous. For two centuries it was mostly given to animals.", bn: "ষোলো শতকে Spain-এর জাহাজ গাছটা ইউরোপে আনে, কিন্তু সেখানকার মানুষ একে সাদরে নেয়নি। Bible-এ এর কথা নেই, এটা মাটির নিচে জন্মায়, আর এর পাতা বিষাক্ত। দুই শতাব্দী ধরে এটা মূলত পশুকে খাওয়ানো হতো।" },
          { label: "C", en: "Hunger changed their minds. A small field of potatoes could feed a family for most of the year, and soldiers could not easily burn or steal a crop that was still in the soil. By 1800 it was an everyday food for millions.", bn: "ক্ষুধা তাদের মন বদলে দেয়। ছোট একটা আলুর খেত একটা পরিবারকে বছরের বেশির ভাগ সময় খাওয়াতে পারত, আর যে ফসল তখনও মাটির নিচে, সৈন্যরা তা সহজে পোড়াতে বা চুরি করতে পারত না। ১৮০০ সালের মধ্যে এটা লাখ লাখ মানুষের প্রতিদিনের খাবার।" },
          { label: "D", en: "Depending on one plant was dangerous, however. In Ireland almost everyone grew the same variety, and when a disease reached the fields in 1845 it destroyed nearly all of them. About a million people died, and at least as many left the country.", bn: "কিন্তু একটা গাছের ওপর ভরসা করা ছিল বিপজ্জনক। Ireland-এ প্রায় সবাই একই জাতের আলু চাষ করত, আর ১৮৪৫ সালে একটা রোগ খেতে পৌঁছে প্রায় সব নষ্ট করে দেয়। প্রায় দশ লাখ মানুষ মারা যায়, অন্তত ততজনই দেশ ছাড়ে।" },
        ],
        groups: [
          {
            type: "match_info",
            instruction: t("Which paragraph contains the following information? You may use any letter more than once.", "নিচের তথ্য কোন paragraph-এ আছে? একই অক্ষর একাধিকবার আসতে পারে।"),
            layout: { kind: "list" },
            options: ["A", "B", "C", "D"].map((key) => ({ key, text: "" })),
            questions: [
              { number: 1, prompt: "reasons why people did not trust the potato", accepted: ["B"], evidence: "It was not mentioned in the Bible, it grew under the ground, and its leaves are poisonous.", explain: t("Three reasons are listed in B.", "B-তে তিনটা কারণ বলা আছে।") },
              { number: 2, prompt: "a method of storing potatoes", accepted: ["A"], evidence: "Farmers there learned to keep it for years", explain: t("\"Keep it for years\" means storing.", "\"Keep it for years\" মানে সংরক্ষণ।") },
              { number: 3, prompt: "the risk of growing only one kind of potato", accepted: ["D"], evidence: "In Ireland almost everyone grew the same variety", explain: t("One disease destroyed nearly all the fields.", "একটা রোগেই প্রায় সব খেত শেষ।") },
              { number: 4, prompt: "an advantage of potatoes in time of war", accepted: ["C"], evidence: "soldiers could not easily burn or steal a crop that was still in the soil", explain: t("The word soldiers points to war.", "Soldiers শব্দটাই যুদ্ধের ইঙ্গিত।") },
              { number: 5, prompt: "a reference to people moving abroad", accepted: ["D"], evidence: "at least as many left the country", explain: t("\"Left the country\" means moved abroad. D is used twice.", "\"Left the country\" মানে বিদেশে যাওয়া। D দুবার এসেছে।") },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "drill-features-1",
    kind: "drill",
    title: t("Four inventors", "চার আবিষ্কারক"),
    sections: [
      {
        skill: "reading",
        partNo: 1,
        title: "Four inventors",
        passage: [
          { en: "Some inventions begin with a small annoyance. In the winter of 1902, Mary Anderson was riding a tram in New York when she noticed that the driver had to keep the front window open in order to see through the falling snow. She drew a rubber blade that could be worked by a handle from inside. Her wiper was patented the next year, but the companies she wrote to saw no value in it, and she never earned a penny from it.", bn: "কিছু আবিষ্কার শুরু হয় ছোট বিরক্তি থেকে। ১৯০২ সালের শীতে Mary Anderson New York-এ tram-এ যাচ্ছিলেন। দেখলেন, তুষারের মধ্যে দেখার জন্য চালককে সামনের জানালা খোলা রাখতে হচ্ছে। তিনি রাবারের একটা ফলা আঁকেন, যা ভেতর থেকে হাতল দিয়ে চালানো যায়। পরের বছর wiper-টার patent হয়, কিন্তু যেসব কোম্পানিকে লিখেছিলেন তারা এর মূল্য দেখেনি, আর তিনি এ থেকে এক পয়সাও পাননি।" },
          { en: "Others begin with an accident. George de Mestral, a Swiss engineer, came home from a walk in 1941 with the seeds of a wild plant stuck to his dog. Under a microscope he saw hundreds of tiny hooks, and he spent years copying them to make the fastener now called Velcro. Percy Spencer was standing beside a radar machine in an American factory when the chocolate in his pocket melted. He tried maize next, and the microwave oven followed.", bn: "কিছু শুরু হয় দুর্ঘটনা থেকে। Switzerland-এর প্রকৌশলী George de Mestral ১৯৪১ সালে হেঁটে বাড়ি ফেরেন, কুকুরের গায়ে তখন বুনো গাছের বীজ আটকে আছে। Microscope-এ দেখেন শত শত ছোট আঁকশি, আর বছরের পর বছর সেগুলোর নকল করে বানান যা এখন Velcro নামে পরিচিত। Percy Spencer আমেরিকার এক কারখানায় radar যন্ত্রের পাশে দাঁড়িয়ে ছিলেন, পকেটের chocolate গলে যায়। এরপর তিনি ভুট্টা দিয়ে চেষ্টা করেন, আর আসে microwave oven।" },
          { en: "Stephanie Kwolek, a chemist, was looking for a light material for car tyres in 1965 when she produced a thin, cloudy liquid. It looked like a mistake, and a colleague at first refused to put it in his machine in case it did damage. The fibre that came out was five times stronger than steel of the same weight. It is now used in bullet-proof vests.", bn: "রসায়নবিদ Stephanie Kwolek ১৯৬৫ সালে গাড়ির চাকার জন্য হালকা উপাদান খুঁজছিলেন, তখন পাতলা ঘোলা একটা তরল তৈরি হয়। দেখে ভুল মনে হয়েছিল, আর এক সহকর্মী যন্ত্র নষ্ট হওয়ার ভয়ে প্রথমে ওটা যন্ত্রে দিতে রাজি হননি। যে আঁশ বেরোল, তা একই ওজনের ইস্পাতের চেয়ে পাঁচ গুণ শক্ত। এখন এটা bullet-proof vest-এ লাগে।" },
        ],
        groups: [
          {
            type: "features",
            instruction: t("Match each statement with the correct person, A to D. You may use any letter more than once.", "প্রতিটা কথা কোন ব্যক্তির, A থেকে D বাছুন। একই অক্ষর একাধিকবার আসতে পারে।"),
            layout: { kind: "list" },
            options: [
              { key: "A", text: "Mary Anderson" },
              { key: "B", text: "George de Mestral" },
              { key: "C", text: "Percy Spencer" },
              { key: "D", text: "Stephanie Kwolek" },
            ],
            questions: [
              { number: 1, prompt: "copied something found in nature", accepted: ["B"], evidence: "he spent years copying them to make the fastener now called Velcro", explain: t("He copied the hooks of a wild plant.", "তিনি বুনো গাছের আঁকশি নকল করেন।") },
              { number: 2, prompt: "made no money from the invention", accepted: ["A"], evidence: "she never earned a penny from it", explain: t("\"Never earned a penny\" means made no money.", "\"Never earned a penny\" মানে কোনো টাকা পাননি।") },
              { number: 3, prompt: "met doubt from someone at work", accepted: ["D"], evidence: "a colleague at first refused to put it in his machine", explain: t("A colleague is someone you work with.", "Colleague মানে সহকর্মী।") },
              { number: 4, prompt: "made a discovery because something became warm", accepted: ["C"], evidence: "the chocolate in his pocket melted", explain: t("Chocolate melts when it becomes warm.", "গরম হলে chocolate গলে।") },
              { number: 5, prompt: "wanted to help someone who was driving", accepted: ["A"], evidence: "the driver had to keep the front window open in order to see", explain: t("Kwolek worked on tyres, but she was not trying to help a driver see.", "Kwolek চাকা নিয়ে কাজ করতেন, কিন্তু চালককে দেখতে সাহায্য করা তাঁর উদ্দেশ্য ছিল না।") },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "drill-sentence-1",
    kind: "drill",
    title: t("The dance of the bee", "মৌমাছির নাচ"),
    sections: [
      {
        skill: "reading",
        partNo: 1,
        title: "The dance of the bee",
        passage: [
          { en: "When a honeybee finds a good field of flowers, she flies home and tells the others where it is. She does this by dancing. In the darkness of the hive she runs forward in a straight line, shaking her body from side to side, then circles back and begins again. The Austrian scientist Karl von Frisch spent decades working out what this meant, and received a Nobel Prize for it in 1973.", bn: "মৌমাছি ভালো ফুলের মাঠ পেলে বাসায় ফিরে অন্যদের জানায় সেটা কোথায়। জানায় নেচে। চাকের অন্ধকারে সে সোজা সামনে দৌড়ায়, শরীর এপাশ-ওপাশ নাড়ে, তারপর ঘুরে এসে আবার শুরু করে। এর অর্থ বের করতে Austria-র বিজ্ঞানী Karl von Frisch কয়েক দশক কাটান, আর ১৯৭৩ সালে এ জন্য Nobel পুরস্কার পান।" },
          { en: "The angle of the straight run shows the direction of the food compared with the position of the sun. A run that goes straight up means: fly towards the sun. The length of the run shows the distance, and the longer she shakes, the further the flowers are. The other bees cannot see her well in the dark, so they follow her with their antennae. She also carries the smell of the flowers on her body, which helps them to recognise the right place when they arrive.", bn: "সোজা দৌড়ের কোণ দেখায় সূর্যের অবস্থানের তুলনায় খাবার কোন দিকে। সোজা ওপরের দিকে দৌড় মানে: সূর্যের দিকে ওড়ো। দৌড়ের দৈর্ঘ্য দূরত্ব বোঝায়, যত বেশিক্ষণ শরীর নাড়ে, ফুল তত দূরে। অন্ধকারে অন্য মৌমাছিরা তাকে ভালো দেখতে পায় না, তাই শুঁড় দিয়ে অনুসরণ করে। তার শরীরে ফুলের গন্ধও লেগে থাকে, যা পৌঁছে সঠিক জায়গাটা চিনতে সাহায্য করে।" },
        ],
        groups: [
          {
            type: "sentence",
            instruction: complete(t("Complete the sentences below.", "নিচের sentence-গুলো পূরণ করুন।"), "wordFromPassage"),
            limit: { words: 1 },
            layout: {
              kind: "notes",
              sections: [
                {
                  lines: [
                    "A bee gives information to other bees by {1}.",
                    "The direction of the food is shown in relation to the {2}.",
                    "If the flowers are far away, the bee {3} for a longer time.",
                    "Other bees use their {4} to follow the dance.",
                    "The {5} on the dancer's body helps the others to find the right flowers.",
                  ],
                },
              ],
            },
            questions: [
              { number: 1, accepted: ["dancing"], evidence: "She does this by dancing.", explain: t("After \"by\" you need the -ing form.", "\"by\"-এর পরে -ing রূপ লাগে।") },
              { number: 2, accepted: ["sun"], evidence: "the direction of the food compared with the position of the sun", explain: t("\"Compared with\" becomes \"in relation to\".", "\"Compared with\" এখানে \"in relation to\"।") },
              { number: 3, accepted: ["shakes"], evidence: "the longer she shakes, the further the flowers are", explain: t("The bee is singular, so the verb keeps its s.", "Bee একবচন, তাই verb-এ s থাকবে।") },
              { number: 4, accepted: ["antennae"], evidence: "they follow her with their antennae", explain: t("Copy the spelling from the passage: antennae.", "বানান passage থেকে দেখে নিন: antennae।") },
              { number: 5, accepted: ["smell"], evidence: "She also carries the smell of the flowers on her body", explain: t("The smell helps them recognise the place.", "গন্ধ জায়গাটা চিনতে সাহায্য করে।") },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "drill-endings-1",
    kind: "drill",
    title: t("Why leaves change colour", "পাতার রং বদলায় কেন"),
    sections: [
      {
        skill: "reading",
        partNo: 1,
        title: "Why leaves change colour",
        passage: [
          { en: "For most of the year a leaf is green because it is full of chlorophyll, the substance that traps sunlight and uses it to make sugar. Chlorophyll breaks down easily, so the tree has to keep making more. In autumn, when the days grow short and cold, this is no longer worth the effort. The tree stops, and the green fades.", bn: "বছরের বেশির ভাগ সময় পাতা সবুজ, কারণ তা chlorophyll-এ ভরা, যা সূর্যের আলো ধরে চিনি বানায়। Chlorophyll সহজে ভেঙে যায়, তাই গাছকে বারবার বানাতে হয়। শরতে দিন ছোট আর ঠান্ডা হলে এই পরিশ্রমের আর দাম থাকে না। গাছ থেমে যায়, সবুজ মিলিয়ে যায়।" },
          { en: "The yellow that appears was there all the time, hidden behind the green. Red is different. It is made fresh in autumn, in some trees, from sugar that is trapped in the leaf, which explains why the reds are strongest after a run of sunny days and cool nights. Scientists still argue about what the red is for. It may protect the leaf from strong light while the tree takes back the last useful materials before the leaf falls.", bn: "যে হলুদ দেখা দেয়, তা সবসময়ই ছিল, সবুজের আড়ালে। লাল আলাদা। কিছু গাছে তা শরতেই নতুন তৈরি হয়, পাতায় আটকে থাকা চিনি থেকে। তাই পরপর কয়েকটা রোদেলা দিন আর ঠান্ডা রাতের পরে লাল সবচেয়ে গাঢ় হয়। লাল রং কী কাজে লাগে তা নিয়ে বিজ্ঞানীদের এখনও তর্ক আছে। পাতা ঝরার আগে গাছ যখন শেষ দরকারি উপাদান ফিরিয়ে নেয়, তখন এটা হয়তো পাতাকে কড়া আলো থেকে বাঁচায়।" },
        ],
        groups: [
          {
            type: "endings",
            instruction: t("Complete each sentence with the correct ending, A to F.", "প্রতিটা sentence-এর সঠিক শেষ অংশ A থেকে F থেকে বাছুন।"),
            layout: { kind: "list" },
            options: [
              { key: "A", text: "is produced only at the end of the season." },
              { key: "B", text: "has to be replaced again and again." },
              { key: "C", text: "is found only in the roots." },
              { key: "D", text: "is not yet understood for certain." },
              { key: "E", text: "was present in the leaf from the beginning." },
              { key: "F", text: "makes the leaf fall more quickly." },
            ],
            questions: [
              { number: 1, prompt: "Chlorophyll", accepted: ["B"], evidence: "Chlorophyll breaks down easily, so the tree has to keep making more.", explain: t("\"Keep making more\" means replace again and again.", "\"Keep making more\" মানে বারবার নতুন করে বানানো।") },
              { number: 2, prompt: "The yellow colour", accepted: ["E"], evidence: "The yellow that appears was there all the time, hidden behind the green.", explain: t("\"All the time\" means from the beginning.", "\"All the time\" মানে শুরু থেকেই।") },
              { number: 3, prompt: "The red colour", accepted: ["A"], evidence: "It is made fresh in autumn, in some trees", explain: t("Autumn is the end of the growing season.", "শরৎ হলো মৌসুমের শেষ।") },
              { number: 4, prompt: "The purpose of the red colour", accepted: ["D"], evidence: "Scientists still argue about what the red is for.", explain: t("\"Still argue\" means nobody is certain.", "\"Still argue\" মানে কেউ নিশ্চিত নয়।") },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "drill-table-1",
    kind: "drill",
    title: t("Three kinds of bridge", "তিন ধরনের সেতু"),
    sections: [
      {
        skill: "reading",
        partNo: 1,
        title: "Three kinds of bridge",
        passage: [
          { en: "The simplest bridge is a beam: a flat piece laid across a gap, like a log over a stream. It is cheap and quick to build, but it bends in the middle, so it is only used for short distances unless extra supports are added.", bn: "সবচেয়ে সরল সেতু হলো beam: ফাঁকের ওপর পাতা একটা চ্যাপটা টুকরো, খালের ওপর গাছের গুঁড়ির মতো। সস্তা আর তাড়াতাড়ি বানানো যায়, কিন্তু মাঝখানে বেঁকে যায়, তাই বাড়তি খুঁটি না দিলে শুধু অল্প দূরত্বে চলে।" },
          { en: "An arch carries weight in a different way, by pushing it outwards to the ground on either side. Stone is excellent for this, because it is hard to crush, and some Roman arches are still standing after two thousand years. The weakness of the arch is that it needs solid ground at both ends.", bn: "Arch ভার বহন করে অন্যভাবে, দুপাশের মাটির দিকে বাইরে ঠেলে দিয়ে। এ কাজে পাথর চমৎকার, কারণ তা সহজে গুঁড়ো হয় না, আর রোমানদের কিছু arch দুই হাজার বছর পরেও দাঁড়িয়ে আছে। Arch-এর দুর্বলতা হলো দুই মাথায় শক্ত মাটি লাগে।" },
          { en: "For the widest gaps, engineers choose a suspension bridge. The road hangs from thick steel cables, which pass over tall towers and are fixed in the ground at each end. Such bridges can cross more than a kilometre of open water, though they are expensive, and wind can make them move.", bn: "সবচেয়ে চওড়া ফাঁকের জন্য প্রকৌশলীরা বাছেন suspension bridge। রাস্তা ঝোলে মোটা ইস্পাতের তার থেকে, যা উঁচু tower-এর ওপর দিয়ে গিয়ে দুই মাথায় মাটিতে আটকানো। এমন সেতু এক কিলোমিটারের বেশি খোলা পানি পার হতে পারে, তবে খরচ বেশি, আর বাতাসে নড়তে পারে।" },
        ],
        groups: [
          {
            type: "table",
            instruction: complete(t("Complete the table below.", "নিচের table পূরণ করুন।"), "wordFromPassage"),
            limit: { words: 1 },
            layout: {
              kind: "table",
              head: ["Type", "How it works", "Good point", "Weak point"],
              rows: [
                ["Beam", "a flat piece across a gap", "quick and {1}", "bends in the {2}"],
                ["Arch", "pushes weight outwards", "can last for centuries if made of {3}", "needs firm ground"],
                ["Suspension", "the road hangs from {4}", "crosses very wide gaps", "can be moved by the {5}"],
              ],
            },
            questions: [
              { number: 1, accepted: ["cheap"], evidence: "It is cheap and quick to build", explain: t("The order changes, but the two words stay together.", "ক্রম বদলেছে, কিন্তু শব্দ দুটো একসাথেই আছে।") },
              { number: 2, accepted: ["middle"], evidence: "it bends in the middle", explain: t("That is why it only suits short distances.", "তাই শুধু অল্প দূরত্বে চলে।") },
              { number: 3, accepted: ["stone"], evidence: "Stone is excellent for this, because it is hard to crush", explain: t("Roman stone arches have lasted two thousand years.", "রোমান পাথরের arch দুই হাজার বছর টিকেছে।") },
              { number: 4, accepted: ["cables"], evidence: "The road hangs from thick steel cables", explain: t("The limit is one word, so write cables, not steel cables.", "সীমা এক শব্দ, তাই cables, steel cables নয়।") },
              { number: 5, accepted: ["wind"], evidence: "wind can make them move", explain: t("\"Make them move\" becomes \"can be moved by\".", "\"Make them move\" এখানে \"can be moved by\"।") },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "drill-diagram-1",
    kind: "drill",
    title: t("Water, drop by drop", "ফোঁটায় ফোঁটায় পানি"),
    sections: [
      {
        skill: "reading",
        partNo: 1,
        title: "Water, drop by drop",
        passage: [
          { en: "In many dry countries farmers water their plants with a drip system. Water is first stored in a tank, which stands on a platform about two metres high. Nothing else is needed to move it, since the height gives enough pressure. Before it leaves for the field, the water passes through a filter, which removes sand and small pieces of plant that could block the system.", bn: "অনেক শুকনো দেশে কৃষকেরা drip পদ্ধতিতে গাছে পানি দেন। পানি প্রথমে জমা থাকে প্রায় দুই মিটার উঁচু মাচার ওপরের tank-এ। পানি চালাতে আর কিছু লাগে না, কারণ উচ্চতাই যথেষ্ট চাপ দেয়। মাঠে যাওয়ার আগে পানি একটা ছাঁকনির মধ্য দিয়ে যায়, যা বালি আর গাছের ছোট টুকরো আটকায়, নইলে সেগুলো পথ বন্ধ করে দিতে পারে।" },
          { en: "A single main pipe carries the clean water along the edge of the field, and narrow tubes lead off it between the rows. Each tube has a small hole, called an emitter, beside every plant. Water comes out of the emitter one drop at a time and goes straight to the roots, so the soil between the rows stays dry and very little is lost to the sun.", bn: "একটা প্রধান পাইপ পরিষ্কার পানি মাঠের ধার দিয়ে নিয়ে যায়, আর তা থেকে সরু নল সারির মাঝে ঢোকে। প্রতিটা নলে প্রতিটা গাছের পাশে একটা ছোট ছিদ্র থাকে, নাম emitter। Emitter দিয়ে পানি এক ফোঁটা এক ফোঁটা করে বেরিয়ে সোজা শিকড়ে যায়। তাই সারির মাঝের মাটি শুকনো থাকে, আর রোদে খুব কম পানি নষ্ট হয়।" },
        ],
        groups: [
          {
            type: "diagram",
            instruction: complete(t("Label the diagram below.", "নিচের ছবির অংশগুলোর নাম লিখুন।"), "twoWords"),
            limit: { words: 2 },
            title: "A drip system",
            layout: { kind: "list", figure: "drip-irrigation" },
            questions: [
              { number: 1, prompt: "Water is stored here", accepted: ["tank"], evidence: "Water is first stored in a tank", explain: t("The tank stands on a platform. The platform itself holds no water.", "Tank থাকে মাচার ওপর। মাচায় নিজে পানি থাকে না।") },
              { number: 2, prompt: "Takes out sand", accepted: ["filter"], evidence: "the water passes through a filter, which removes sand", explain: t("\"Takes out\" means removes.", "\"Takes out\" মানে removes।") },
              { number: 3, prompt: "Runs along the edge of the field", accepted: ["main pipe"], evidence: "A single main pipe carries the clean water along the edge of the field", explain: t("The narrow tubes are between the rows; the main pipe is at the edge.", "সরু নল থাকে সারির মাঝে, main pipe ধারে।") },
              { number: 4, prompt: "Lets out one drop at a time", accepted: ["emitter", "small hole"], evidence: "Water comes out of the emitter one drop at a time", explain: t("The small hole beside each plant is called an emitter.", "প্রতিটা গাছের পাশের ছোট ছিদ্রের নাম emitter।") },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "drill-short-answer-1",
    kind: "drill",
    title: t("A safe for seeds", "বীজের সিন্দুক"),
    sections: [
      {
        skill: "reading",
        partNo: 1,
        title: "A safe for seeds",
        passage: [
          { en: "Inside a frozen mountain on a Norwegian island, about 1,300 kilometres from the North Pole, there is a room full of seeds. The Svalbard Global Seed Vault opened in 2008. It holds copies of seeds from collections all over the world, so that if one of them is lost to fire, flood or war, the crops can be grown again.", bn: "North Pole থেকে প্রায় ১,৩০০ কিলোমিটার দূরে Norway-র এক দ্বীপে বরফ-জমা পাহাড়ের ভেতরে আছে বীজে ভরা একটা ঘর। Svalbard Global Seed Vault চালু হয় ২০০৮ সালে। সারা বিশ্বের সংগ্রহ থেকে আনা বীজের প্রতিলিপি এখানে থাকে, যাতে আগুন, বন্যা বা যুদ্ধে কোনোটা হারালে ফসল আবার ফলানো যায়।" },
          { en: "The seeds are packed in sealed bags and kept at minus 18 degrees. If the electricity failed, the frozen ground around the vault would keep them cold for a long time. Each country still owns the seeds it sends, and nobody else may open its boxes. The first request to take seeds out came in 2015, from scientists who had been forced to leave their research centre in Syria.", bn: "বীজ মুখবন্ধ ব্যাগে ভরে মাইনাস ১৮ ডিগ্রিতে রাখা হয়। বিদ্যুৎ চলে গেলেও চারপাশের জমাট মাটি অনেক দিন ঠান্ডা রাখবে। যে দেশ বীজ পাঠায়, মালিক সে-ই থাকে, আর কেউ তার বাক্স খুলতে পারে না। বীজ বের করার প্রথম অনুরোধ আসে ২০১৫ সালে, এমন বিজ্ঞানীদের কাছ থেকে যাঁরা Syria-র গবেষণাকেন্দ্র ছাড়তে বাধ্য হয়েছিলেন।" },
        ],
        groups: [
          {
            type: "short_answer",
            instruction: t(
              "Answer the questions below. Write NO MORE THAN TWO WORDS AND/OR A NUMBER from the passage for each answer.",
              "নিচের প্রশ্নের উত্তর দিন। Passage থেকে সর্বোচ্চ দুটো শব্দ, একটা সংখ্যা, বা দুটোই লিখুন।",
            ),
            limit: { words: 2, number: true },
            layout: { kind: "list" },
            questions: [
              { number: 1, prompt: "In which year did the vault open?", accepted: ["2008"], evidence: "The Svalbard Global Seed Vault opened in 2008.", explain: t("2015 is when seeds were first taken out.", "২০১৫ হলো প্রথম বীজ বের করার বছর।") },
              { number: 2, prompt: "What are the seeds packed in?", accepted: ["(sealed) bags"], evidence: "The seeds are packed in sealed bags", explain: t("The boxes come later. The seeds themselves are in bags.", "বাক্সের কথা পরে। বীজ নিজে থাকে ব্যাগে।") },
              { number: 3, prompt: "What would keep the seeds cold without electricity?", accepted: ["frozen ground", "(the) ground"], evidence: "the frozen ground around the vault would keep them cold", explain: t("The ground around the vault is always frozen.", "চারপাশের মাটি সবসময় জমাট।") },
              { number: 4, prompt: "From which country did the first request come?", accepted: ["Syria"], evidence: "scientists who had been forced to leave their research centre in Syria", explain: t("Norway is where the vault is, not where the request came from.", "Norway-তে সিন্দুকটা, অনুরোধ সেখান থেকে আসেনি।") },
            ],
          },
        ],
      },
    ],
  },
];
