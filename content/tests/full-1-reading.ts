import type { ReadingSection } from "@/features/tests/types";

import { complete, t } from "../helpers";

const TFNG = t(
  "Do the following statements agree with the information in the passage? Choose TRUE, FALSE or NOT GIVEN.",
  "নিচের কথাগুলো কি passage-এর তথ্যের সাথে মেলে? মিললে TRUE, উল্টো হলে FALSE, আর এ নিয়ে কোনো তথ্য না থাকলে NOT GIVEN বাছুন।",
);

const YNNG = t(
  "Do the following statements agree with the views of the writer? Choose YES, NO or NOT GIVEN.",
  "নিচের কথাগুলো কি লেখকের মতের সাথে মেলে? মিললে YES, উল্টো হলে NO, আর লেখক কী ভাবেন বলা না গেলে NOT GIVEN বাছুন।",
);

const passage1: ReadingSection = {
  skill: "reading",
  partNo: 1,
  title: "Lines in the sand",
  passage: [
    {
      en: "Few inventions are seen as often, and noticed as rarely, as the barcode. It is printed on milk cartons, library books and hospital wristbands, and its familiar beep is heard billions of times a day. Yet the idea took more than a quarter of a century to travel from a beach in Florida to the checkout of an ordinary supermarket, and for most of that time it looked like a failure.",
      bn: "Barcode-এর মতো এত ঘন ঘন দেখা যায়, অথচ এত কম চোখে পড়ে, এমন আবিষ্কার খুব কম। এটা ছাপা থাকে দুধের প্যাকেটে, library-র বইয়ে, হাসপাতালের হাতের ফিতায়, আর এর চেনা \"বিপ\" শব্দ দিনে শত শত কোটি বার শোনা যায়। অথচ Florida-র এক সমুদ্রসৈকত থেকে সাধারণ supermarket-এর counter পর্যন্ত পৌঁছাতে ভাবনাটার সিকি শতাব্দীর বেশি লেগেছে, আর এর বেশির ভাগ সময় একে ব্যর্থতাই মনে হয়েছে।",
    },
    {
      en: "The story begins in 1948, when the head of a chain of food stores visited a college in Philadelphia. He wanted someone there to find a way of recording what customers bought as they paid, since his staff had to type in every price by hand and count the goods on the shelves themselves. The college was not interested, but a graduate student named Bernard Silver overheard the conversation and described it to his friend, Norman Joseph Woodland. Their first experiment used patterns of ink that glowed under ultraviolet light. It worked, more or less, but the ink faded and was expensive, and so it was abandoned.",
      bn: "গল্পের শুরু ১৯৪৮ সালে, যখন খাবারের দোকানের এক chain-এর প্রধান Philadelphia-র একটা college-এ যান। তিনি চেয়েছিলেন সেখানকার কেউ এমন উপায় বের করুক যাতে দাম দেওয়ার সময়ই লেখা হয়ে যায় ক্রেতা কী কিনল, কারণ তাঁর কর্মীদের প্রতিটা দাম হাতে টাইপ করতে হতো আর তাকের জিনিস নিজেদের গুনতে হতো। College আগ্রহ দেখায়নি, কিন্তু Bernard Silver নামে এক ছাত্র কথাটা শুনে ফেলে বন্ধু Norman Joseph Woodland-কে জানায়। তাদের প্রথম পরীক্ষায় ছিল এমন কালির নকশা, যা অতিবেগুনি আলোয় জ্বলে। মোটামুটি কাজ করেছিল, কিন্তু কালি ফিকে হয়ে যেত আর দামি ছিল, তাই বাদ দেওয়া হয়।",
    },
    {
      en: "Woodland, however, could not leave the problem alone. He gave up his teaching post and went to stay at his grandfather's flat in Miami Beach to think. What he needed was a code, and the only one he knew was Morse code, which he had learned as a boy in the Scouts. One day in early 1949, sitting in a beach chair, he pushed his fingers into the sand and drew them towards him. Looking at the marks, he realised that the dots and dashes of Morse could be stretched downwards to make thin lines and thick lines. A moment later he swept his fingers round into a full circle. A circular pattern, he thought, would have one great advantage: a machine could read it from any direction.",
      bn: "কিন্তু Woodland সমস্যাটা মাথা থেকে ঝাড়তে পারেননি। পড়ানোর চাকরি ছেড়ে তিনি ভাবার জন্য Miami Beach-এ দাদার flat-এ গিয়ে ওঠেন। তাঁর দরকার ছিল একটা code, আর তিনি জানতেন একটাই: Morse code, ছোটবেলায় Scouts-এ শেখা। ১৯৪৯-এর শুরুতে একদিন সৈকতের চেয়ারে বসে তিনি বালিতে আঙুল ঢুকিয়ে নিজের দিকে টানেন। দাগগুলো দেখে বুঝলেন, Morse-এর dot আর dash নিচের দিকে টেনে লম্বা করলে সরু আর মোটা দাগ হয়। পরক্ষণেই আঙুল ঘুরিয়ে পুরো একটা বৃত্ত আঁকেন। ভাবলেন, গোল নকশার একটা বড় সুবিধা আছে: যন্ত্র যেকোনো দিক থেকে পড়তে পারবে।",
    },
    {
      en: "The two friends applied for a patent in October 1949, and it was granted three years later. Unfortunately, they were far ahead of the available technology. The reader they built in Woodland's home was the size of a desk and used a 500-watt bulb so hot that it made the paper smoke. Computers, which would be needed to make sense of the information, were enormous and hardly any shops could have dreamed of owning one. The patent was eventually sold in 1962 for a modest sum. Silver died the following year, at the age of 38, without ever seeing his idea in use.",
      bn: "দুই বন্ধু ১৯৪৯-এর অক্টোবরে patent-এর আবেদন করেন, তিন বছর পর তা মঞ্জুর হয়। দুর্ভাগ্য, তাঁরা তখনকার প্রযুক্তির চেয়ে অনেক এগিয়ে ছিলেন। Woodland-এর বাসায় বানানো পড়ার যন্ত্রটা ছিল একটা desk-এর সমান, আর তাতে ৫০০ watt-এর এমন গরম বাতি ছিল যে কাগজ থেকে ধোঁয়া উঠত। তথ্য বোঝার জন্য যে computer লাগত, তা ছিল বিশাল, আর কোনো দোকানই তা কেনার কথা ভাবতে পারত না। শেষে ১৯৬২ সালে সামান্য দামে patent বিক্রি হয়ে যায়। পরের বছর ৩৮ বছর বয়সে Silver মারা যান, নিজের ভাবনাকে কাজে লাগতে না দেখেই।",
    },
    {
      en: "Meanwhile, others were approaching the problem from a different side. In the 1960s, American railway companies wanted to know where their wagons were, and an engineer named David Collins designed a system of coloured stripes that could be read as a train rolled past. It was fitted to most of the country's wagons, but dirt covered the labels and made them unreliable, and by the late 1970s the scheme had been dropped. Collins himself had already moved on. He saw that black and white lines would be cheaper than coloured ones, and that the newly invented laser was an ideal way to read them, because its narrow beam was bright without being hot.",
      bn: "এদিকে অন্যরা সমস্যাটা আরেক দিক থেকে ধরছিলেন। ১৯৬০-এর দশকে আমেরিকার রেল কোম্পানিগুলো জানতে চাইত তাদের wagon কোথায় আছে। David Collins নামের এক প্রকৌশলী রঙিন ডোরার এমন ব্যবস্থা বানান, যা train চলার সময়ই পড়া যেত। দেশের বেশির ভাগ wagon-এ এটা লাগানো হয়, কিন্তু ময়লায় label ঢেকে গিয়ে ভুল হতে থাকে, আর ১৯৭০-এর দশকের শেষে প্রকল্পটা বাদ যায়। Collins নিজে তার আগেই এগিয়ে গেছেন। তিনি দেখলেন রঙিন দাগের চেয়ে সাদা-কালো দাগ সস্তা, আর নতুন আবিষ্কৃত laser এগুলো পড়ার আদর্শ উপায়, কারণ এর সরু আলো উজ্জ্বল কিন্তু গরম নয়।",
    },
    {
      en: "By the start of the 1970s, American grocery companies had agreed that they needed a single code which every shop and every manufacturer would share, and they invited firms to propose one. Seven entered designs. Several were circular, like Woodland's, but when labels were printed at high speed the ink tended to smear in the direction the paper was moving, and a smeared circle could not be read. The winning design came from IBM, where an engineer named George Laurer had arranged the lines in a rectangle. If the ink ran, it ran along the lines, making them slightly taller but leaving their width unchanged. Woodland was by then an IBM employee too, and he helped to promote the new code. It was formally chosen in April 1973.",
      bn: "১৯৭০-এর দশকের শুরুতে আমেরিকার মুদি কোম্পানিগুলো একমত হয় যে সব দোকান আর সব উৎপাদকের জন্য একটাই code দরকার, আর তারা বিভিন্ন প্রতিষ্ঠানকে প্রস্তাব দিতে বলে। সাতটা প্রতিষ্ঠান নকশা দেয়। কয়েকটা ছিল Woodland-এরটার মতো গোল, কিন্তু দ্রুত ছাপলে কাগজ যেদিকে চলে সেদিকে কালি লেপ্টে যায়, আর লেপ্টানো বৃত্ত পড়া যায় না। জেতে IBM-এর নকশা, যেখানে George Laurer নামের প্রকৌশলী দাগগুলো আয়তক্ষেত্রে সাজিয়েছিলেন। কালি ছড়ালেও তা দাগ বরাবর ছড়াত, দাগ একটু লম্বা হতো কিন্তু চওড়া একই থাকত। ততদিনে Woodland-ও IBM-এর কর্মী, নতুন code-টা চালু করতে তিনি সাহায্য করেন। ১৯৭৩-এর এপ্রিলে এটা আনুষ্ঠানিকভাবে বেছে নেওয়া হয়।",
    },
    {
      en: "On 26 June 1974, in the small town of Troy, Ohio, a cashier passed a ten-pack of chewing gum over a scanner, and 67 cents appeared on the till. It was the first sale ever made with the new code. Progress after that was slow. Shops would not pay for scanners until most products carried the code, and manufacturers saw little reason to print it until there were scanners to read it. Some customers were suspicious as well, fearing that without a price on each item they would be charged too much. Only when large chains adopted the system in the 1980s did it become normal, and its real value then turned out to be not speed but knowledge. For the first time, a shop knew exactly what it had sold, and when.",
      bn: "১৯৭৪-এর ২৬ জুন, Ohio-র ছোট শহর Troy-তে এক cashier দশটা chewing gum-এর একটা প্যাকেট scanner-এর ওপর দিয়ে নেন, আর till-এ ভেসে ওঠে ৬৭ cent। নতুন code দিয়ে সেটাই ছিল প্রথম বিক্রি। এরপর অগ্রগতি ছিল ধীর। বেশির ভাগ পণ্যে code না আসা পর্যন্ত দোকান scanner কিনতে চায়নি, আর পড়ার মতো scanner না থাকায় উৎপাদকেরাও ছাপানোর তেমন কারণ দেখেনি। কিছু ক্রেতাও সন্দেহ করতেন, ভয় ছিল প্রতিটা জিনিসে দাম লেখা না থাকলে বেশি টাকা নেওয়া হবে। ১৯৮০-র দশকে বড় chain-গুলো নেওয়ার পরই এটা স্বাভাবিক হয়, আর তখন দেখা গেল এর আসল মূল্য গতি নয়, জ্ঞান। প্রথমবারের মতো দোকান ঠিক জানত কী বিক্রি হয়েছে, আর কখন।",
    },
  ],
  groups: [
    {
      type: "tfng",
      instruction: TFNG,
      layout: { kind: "list" },
      questions: [
        {
          number: 1,
          prompt: "In 1948, the college agreed to help the owner of the food stores.",
          accepted: ["FALSE"],
          evidence: "The college was not interested, but a graduate student named Bernard Silver overheard the conversation",
          explain: t("The college was not interested. Silver acted on his own after hearing the conversation.", "College আগ্রহ দেখায়নি। Silver কথাটা শুনে নিজে থেকে কাজ শুরু করে।"),
        },
        {
          number: 2,
          prompt: "Woodland already knew Morse code before he went to Miami Beach.",
          accepted: ["TRUE"],
          evidence: "the only one he knew was Morse code, which he had learned as a boy in the Scouts",
          explain: t("He learned it as a boy, so he knew it long before 1949.", "ছোটবেলায় শিখেছিলেন, অর্থাৎ ১৯৪৯-এর অনেক আগেই জানতেন।"),
        },
        {
          number: 3,
          prompt: "Woodland's grandfather gave him money for his research.",
          accepted: ["NOT GIVEN"],
          evidence: "went to stay at his grandfather's flat in Miami Beach to think",
          explain: t("He stayed in his grandfather's flat, but the passage says nothing about money.", "দাদার flat-এ থেকেছেন, কিন্তু টাকার কথা passage-এ কোথাও নেই।"),
        },
        {
          number: 4,
          prompt: "Bernard Silver lived long enough to see barcodes used in shops.",
          accepted: ["FALSE"],
          evidence: "Silver died the following year, at the age of 38, without ever seeing his idea in use.",
          explain: t("He died in 1963. The first sale was in 1974.", "তিনি মারা যান ১৯৬৩ সালে। প্রথম বিক্রি ১৯৭৪-এ।"),
        },
        {
          number: 5,
          prompt: "The coloured labels on railway wagons became difficult to read because of dirt.",
          accepted: ["TRUE"],
          evidence: "dirt covered the labels and made them unreliable",
          explain: t("\"Unreliable\" here means that they could not be read properly.", "\"Unreliable\" মানে এখানে ঠিকমতো পড়া যেত না।"),
        },
        {
          number: 6,
          prompt: "David Collins received a share of the profits from the supermarket barcode.",
          accepted: ["NOT GIVEN"],
          evidence: "Collins himself had already moved on.",
          explain: t("The passage describes his ideas, not what he earned.", "Passage তাঁর ভাবনার কথা বলে, আয়ের কথা নয়।"),
        },
        {
          number: 7,
          prompt: "Shops started using scanners quickly after the first sale in 1974.",
          accepted: ["FALSE"],
          evidence: "Progress after that was slow.",
          explain: t("Shops and manufacturers were each waiting for the other.", "দোকান আর উৎপাদক, দুই পক্ষই একে অন্যের জন্য অপেক্ষা করছিল।"),
        },
      ],
    },
    {
      type: "notes",
      instruction: complete(t("Complete the notes below.", "নিচের notes পূরণ করুন।"), "wordFromPassage"),
      limit: { words: 1 },
      title: "How the barcode developed",
      layout: {
        kind: "notes",
        sections: [
          {
            heading: "Early attempts",
            lines: [
              "First experiment: patterns of special {8}, which faded and cost too much",
              "Drawing in the sand led Woodland to lines, and then to a {9}",
              "The first reader used a very hot {10}",
            ],
          },
          {
            heading: "The modern code",
            lines: [
              "Collins realised that a {11} could read lines without heat",
              "Laurer placed the lines in a {12}, so smeared ink did not matter",
              "The first item ever sold with the code was chewing {13}",
            ],
          },
        ],
      },
      questions: [
        {
          number: 8,
          accepted: ["ink"],
          evidence: "the ink faded and was expensive, and so it was abandoned",
          explain: t("The ink glowed under ultraviolet light, but it faded and was expensive.", "কালিটা অতিবেগুনি আলোয় জ্বলত, কিন্তু ফিকে হয়ে যেত আর দামি ছিল।"),
        },
        {
          number: 9,
          accepted: ["circle"],
          evidence: "A moment later he swept his fingers round into a full circle.",
          explain: t("After \"a\" you need a noun: circle, not circular.", "\"a\"-র পরে noun লাগে: circle, circular নয়।"),
        },
        {
          number: 10,
          accepted: ["bulb"],
          evidence: "used a 500-watt bulb so hot that it made the paper smoke",
          explain: t("The bulb was so hot that the paper smoked.", "বাতিটা এত গরম ছিল যে কাগজ থেকে ধোঁয়া উঠত।"),
        },
        {
          number: 11,
          accepted: ["laser"],
          evidence: "the newly invented laser was an ideal way to read them, because its narrow beam was bright without being hot",
          explain: t("\"Bright without being hot\" becomes \"without heat\" in the notes.", "Passage-এ \"bright without being hot\", notes-এ \"without heat\"।"),
        },
        {
          number: 12,
          accepted: ["rectangle"],
          evidence: "an engineer named George Laurer had arranged the lines in a rectangle",
          explain: t("In a rectangle, ink runs along the lines, so their width does not change.", "আয়তক্ষেত্রে কালি দাগ বরাবর ছড়ায়, তাই চওড়া বদলায় না।"),
        },
        {
          number: 13,
          accepted: ["gum"],
          evidence: "a cashier passed a ten-pack of chewing gum over a scanner",
          explain: t("The first product scanned in a shop was a ten-pack of chewing gum.", "দোকানে প্রথম scan করা পণ্য দশটা chewing gum-এর একটা প্যাকেট।"),
        },
      ],
    },
  ],
};

const passage2: ReadingSection = {
  skill: "reading",
  partNo: 2,
  title: "Cooling the city",
  passage: [
    {
      label: "A",
      en: "Anyone who has cycled out of a large town on a summer night will have felt it: somewhere near the last row of houses, the air turns suddenly fresh. Cities are warmer than the countryside around them, and the gap is widest not at noon, as one might expect, but after dark. On a still, clear night the centre of a big city may be several degrees hotter than the fields a few kilometres away. Weather scientists call this the urban heat island, and it was first described in London more than two hundred years ago, by an amateur who simply compared his thermometer readings in the city with others taken outside it.",
      bn: "গ্রীষ্মের রাতে বড় শহর থেকে সাইকেলে বের হলে যে কেউ এটা টের পাবেন: শেষ সারির বাড়িগুলোর কাছে এসে বাতাস হঠাৎ ঠান্ডা হয়ে যায়। শহর তার চারপাশের গ্রামের চেয়ে গরম, আর তফাতটা সবচেয়ে বেশি দুপুরে নয়, যেমনটা মনে হতে পারে, বরং রাত নামার পর। বাতাসহীন পরিষ্কার রাতে বড় শহরের কেন্দ্র কয়েক কিলোমিটার দূরের মাঠের চেয়ে কয়েক ডিগ্রি বেশি গরম হতে পারে। আবহাওয়াবিদেরা একে বলেন urban heat island। দুশো বছরেরও বেশি আগে London-এ প্রথম এর বর্ণনা দেন এক শৌখিন মানুষ, যিনি শুধু শহরের thermometer-এর মাপ বাইরের মাপের সাথে মিলিয়ে দেখেছিলেন।",
    },
    {
      label: "B",
      en: "Several things combine to produce it. Dark roofs and roads absorb sunshine that grass or water would partly reflect, and brick and concrete store that warmth and release it slowly through the night. Tall buildings standing close together trap heat between them and keep out the wind. Then there is the heat that people make themselves, from engines, kitchens and factories. Air conditioning is a particularly awkward case, since a machine that cools a room does so by pumping its warmth into the street. Finally, rain that would sink into a field runs off a pavement and down a drain, so there is little moisture left to evaporate, and evaporation is one of nature's most effective ways of taking heat out of the air.",
      bn: "কয়েকটা জিনিস মিলে এটা ঘটায়। গাঢ় রঙের ছাদ আর রাস্তা রোদ শুষে নেয়, যা ঘাস বা পানি কিছুটা ফিরিয়ে দিত, আর ইট ও concrete সেই তাপ জমা রেখে রাতভর ধীরে ধীরে ছাড়ে। কাছাকাছি দাঁড়ানো উঁচু ভবন নিজেদের মাঝে তাপ আটকে রাখে, বাতাস ঢুকতে দেয় না। তারপর আছে মানুষের নিজের তৈরি তাপ: engine, রান্নাঘর আর কারখানা থেকে। Air conditioning বিশেষ ঝামেলার, কারণ যে যন্ত্র ঘর ঠান্ডা করে, সে ঘরের তাপ রাস্তায় ছুড়ে দিয়েই তা করে। শেষে, যে বৃষ্টি মাঠে শুষে যেত, তা ফুটপাত থেকে গড়িয়ে নর্দমায় চলে যায়। তাই বাষ্প হওয়ার মতো ভেজা ভাব কমই থাকে, অথচ বাষ্পীভবন বাতাস থেকে তাপ সরানোর প্রকৃতির সবচেয়ে কার্যকর উপায়গুলোর একটা।",
    },
    {
      label: "C",
      en: "None of this would matter greatly if it were only a question of comfort. But hot nights are dangerous. The human body depends on cooler hours of sleep to recover from a hot day, and when a heatwave lasts for a week without such relief, deaths rise sharply, especially among the old and those with weak hearts. The burden is not evenly shared. In many cities the hottest districts are also the poorest, because they have the fewest trees, the most crowded housing and the least money for cooling. Two families living half an hour apart can experience quite different summers.",
      bn: "শুধু আরামের প্রশ্ন হলে এসবে তেমন কিছু আসত যেত না। কিন্তু গরম রাত বিপজ্জনক। গরম দিনের ধকল সামলাতে মানুষের শরীরের দরকার ঠান্ডা কয়েক ঘণ্টা ঘুম। এমন স্বস্তি ছাড়া তাপপ্রবাহ এক সপ্তাহ চললে মৃত্যু হঠাৎ বেড়ে যায়, বিশেষ করে বয়স্ক আর দুর্বল হৃদযন্ত্রের মানুষদের মধ্যে। এই বোঝা সবার ওপর সমান পড়ে না। অনেক শহরে সবচেয়ে গরম এলাকাই সবচেয়ে গরিব, কারণ সেখানে গাছ সবচেয়ে কম, ঘরবাড়ি সবচেয়ে ঘন, আর ঠান্ডা রাখার টাকা সবচেয়ে কম। আধা ঘণ্টা দূরত্বে থাকা দুই পরিবারের গ্রীষ্ম একেবারে আলাদা হতে পারে।",
    },
    {
      label: "D",
      en: "The simplest remedy is paint. A white surface sends much of the sun's energy straight back into the sky, and a roof that has been whitened stays far cooler than a dark one. People around the Mediterranean and in parts of South Asia have known this for centuries, and some modern cities have begun to copy them. In Ahmedabad, in western India, volunteers and officials have covered thousands of roofs in low-income districts with white lime wash, which costs very little and can be applied in a day. Rooms underneath have been measured at several degrees below those of neighbouring houses. The coating needs renewing, however, since dust and rain soon dull it, and in cold countries a white roof can slightly increase the need for heating in winter.",
      bn: "সবচেয়ে সহজ প্রতিকার রং। সাদা তল সূর্যের শক্তির অনেকটাই সোজা আকাশে ফিরিয়ে দেয়, আর সাদা করা ছাদ গাঢ় ছাদের চেয়ে অনেক ঠান্ডা থাকে। ভূমধ্যসাগরের চারপাশে আর দক্ষিণ এশিয়ার কিছু অংশে মানুষ শত শত বছর ধরে এটা জানে, এখন কিছু আধুনিক শহরও তাদের অনুকরণ করছে। পশ্চিম ভারতের Ahmedabad-এ স্বেচ্ছাসেবী ও কর্মকর্তারা নিম্ন আয়ের এলাকার হাজার হাজার ছাদে সাদা চুনের প্রলেপ দিয়েছেন, যার খরচ খুব কম আর এক দিনেই দেওয়া যায়। নিচের ঘরে পাশের বাড়ির চেয়ে কয়েক ডিগ্রি কম তাপ মাপা গেছে। তবে প্রলেপ নতুন করে দিতে হয়, কারণ ধুলা আর বৃষ্টিতে তা দ্রুত ম্লান হয়, আর ঠান্ডা দেশে সাদা ছাদ শীতে ঘর গরম করার প্রয়োজন একটু বাড়াতে পারে।",
    },
    {
      label: "E",
      en: "Trees do more, but they ask for more. A mature tree cools a street twice over, first with its shade and then by releasing water vapour through its leaves. The Colombian city of Medellín has planted long green corridors beside its main roads and streams, and has reported a clear fall in temperature along them. Yet a young tree offers almost no shade for its first ten years, and it must be watered through every dry season until its roots are deep enough. City governments, which tend to think in terms of the next election, have often paid for the planting and forgotten the watering. It is not unusual for a third of new street trees to die within a few years.",
      bn: "গাছ বেশি করে, কিন্তু চায়ও বেশি। পরিণত একটা গাছ রাস্তাকে দুভাবে ঠান্ডা করে: প্রথমে ছায়া দিয়ে, তারপর পাতা দিয়ে জলীয় বাষ্প ছেড়ে। Colombia-র Medellín শহর প্রধান রাস্তা আর খালের পাশে লম্বা সবুজ করিডর বানিয়েছে, আর সেগুলো বরাবর তাপমাত্রা স্পষ্ট কমার কথা জানিয়েছে। কিন্তু চারা গাছ প্রথম দশ বছর প্রায় কোনো ছায়াই দেয় না, আর শিকড় যথেষ্ট গভীর না হওয়া পর্যন্ত প্রতিটা শুকনো মৌসুমে পানি দিতে হয়। নগর সরকার সাধারণত পরের নির্বাচনের হিসাবে ভাবে, তারা প্রায়ই গাছ লাগানোর টাকা দিয়ে পানি দেওয়ার কথা ভুলে যায়। রাস্তার নতুন গাছের এক-তৃতীয়াংশ কয়েক বছরে মরে যাওয়া অস্বাভাবিক নয়।",
    },
    {
      label: "F",
      en: "Perhaps the most promising idea is also the least visible: to stop treating heat as an accident and to plan for it. When a new district is drawn, its streets can be turned to face the prevailing wind, its tallest towers placed where they will not block the breeze, and its squares broken up with ponds and grass rather than paved from edge to edge. Some cities have appointed a chief heat officer, whose job is to make sure that every department, from transport to housing, asks what its decisions will do to the temperature outside. Measures like these attract few headlines. But a street that has been built well will go on being cool for a hundred years, long after the paint has worn off.",
      bn: "সবচেয়ে সম্ভাবনাময় ভাবনাটাই হয়তো সবচেয়ে কম চোখে পড়ে: তাপকে দুর্ঘটনা না ভেবে তার জন্য পরিকল্পনা করা। নতুন এলাকা আঁকার সময় রাস্তাগুলো মূল বাতাসের দিকে মুখ করানো যায়, সবচেয়ে উঁচু ভবনগুলো এমন জায়গায় রাখা যায় যেখানে বাতাস আটকাবে না, আর চত্বরগুলো এক ধার থেকে আরেক ধার পাকা না করে মাঝে পুকুর আর ঘাস রাখা যায়। কিছু শহর chief heat officer নিয়োগ দিয়েছে, যাঁর কাজ এটা নিশ্চিত করা যে পরিবহন থেকে আবাসন, প্রতিটা বিভাগ যেন ভাবে তাদের সিদ্ধান্ত বাইরের তাপমাত্রার কী করবে। এসব পদক্ষেপ খবরের শিরোনাম হয় না। কিন্তু ভালোভাবে বানানো রাস্তা একশো বছর ঠান্ডা থাকবে, রং উঠে যাওয়ার বহু পরেও।",
    },
  ],
  groups: [
    {
      type: "headings",
      instruction: t(
        "The passage has six paragraphs, A to F. Choose the correct heading for each paragraph from the list below.",
        "Passage-এ A থেকে F ছয়টা paragraph আছে। নিচের তালিকা থেকে প্রতিটার সঠিক শিরোনাম বাছুন।",
      ),
      layout: { kind: "list" },
      options: [
        { key: "i", text: "Thinking about heat before anything is built" },
        { key: "ii", text: "Why air conditioning should be banned" },
        { key: "iii", text: "A cheap answer that does not last for ever" },
        { key: "iv", text: "Where the extra warmth comes from" },
        { key: "v", text: "A difference that is greatest at night" },
        { key: "vi", text: "How country people keep their homes cool" },
        { key: "vii", text: "An effective answer that needs years of care" },
        { key: "viii", text: "A danger that some people face more than others" },
        { key: "ix", text: "Disagreement between scientists" },
      ],
      questions: [
        {
          number: 14,
          prompt: "Paragraph A",
          accepted: ["v"],
          evidence: "the gap is widest not at noon, as one might expect, but after dark",
          explain: t("The paragraph introduces the gap between city and country, which is widest after dark.", "Paragraph-টা শহর আর গ্রামের তাপের তফাত নিয়ে, যা রাতে সবচেয়ে বেশি।"),
        },
        {
          number: 15,
          prompt: "Paragraph B",
          accepted: ["iv"],
          evidence: "Several things combine to produce it.",
          explain: t("It lists the causes. Air conditioning is one example, and nobody says it should be banned.", "এখানে কারণগুলোর তালিকা। Air conditioning শুধু একটা উদাহরণ, কেউ নিষিদ্ধ করতে বলেনি।"),
        },
        {
          number: 16,
          prompt: "Paragraph C",
          accepted: ["viii"],
          evidence: "The burden is not evenly shared.",
          explain: t("Hot nights kill, and poor districts suffer most.", "গরম রাতে মানুষ মারা যায়, আর গরিব এলাকা সবচেয়ে বেশি ভোগে।"),
        },
        {
          number: 17,
          prompt: "Paragraph D",
          accepted: ["iii"],
          evidence: "The coating needs renewing, however, since dust and rain soon dull it",
          explain: t("White paint costs little, but it has to be done again.", "সাদা রঙের খরচ কম, কিন্তু বারবার দিতে হয়।"),
        },
        {
          number: 18,
          prompt: "Paragraph E",
          accepted: ["vii"],
          evidence: "it must be watered through every dry season until its roots are deep enough",
          explain: t("Trees cool a street well, but young trees need years of water.", "গাছ রাস্তা ভালো ঠান্ডা করে, কিন্তু চারাকে বছরের পর বছর পানি দিতে হয়।"),
        },
        {
          number: 19,
          prompt: "Paragraph F",
          accepted: ["i"],
          evidence: "to stop treating heat as an accident and to plan for it",
          explain: t("The idea is to plan streets and squares with heat in mind.", "ভাবনাটা হলো রাস্তা আর চত্বর আঁকার সময়ই তাপের কথা ভাবা।"),
        },
      ],
    },
    {
      type: "summary",
      instruction: complete(t("Complete the summary below.", "নিচের summary পূরণ করুন।"), "wordFromPassage"),
      limit: { words: 1 },
      title: "Why cities are hot",
      layout: {
        kind: "text",
        paragraphs: [
          "Roads and roofs in cities are often dark, so they take in sunshine. Brick and {20} keep this warmth and give it out at night. Where tall buildings stand close together, heat is trapped and the {21} cannot get in. People add heat of their own, for example with {22}, kitchens and factories. In the countryside, rain sinks into the ground, but in a city it disappears down a {23}. As a result there is less {24}, which is a natural way of cooling the air.",
        ],
      },
      questions: [
        {
          number: 20,
          accepted: ["concrete"],
          evidence: "brick and concrete store that warmth and release it slowly through the night",
          explain: t("\"Store\" becomes \"keep\", and \"release\" becomes \"give out\".", "Passage-এর \"store\" এখানে \"keep\", আর \"release\" এখানে \"give out\"।"),
        },
        {
          number: 21,
          accepted: ["wind"],
          evidence: "Tall buildings standing close together trap heat between them and keep out the wind.",
          explain: t("\"Keep out the wind\" means that the wind cannot get in.", "\"Keep out the wind\" মানে বাতাস ঢুকতে পারে না।"),
        },
        {
          number: 22,
          accepted: ["engines"],
          evidence: "the heat that people make themselves, from engines, kitchens and factories",
          explain: t("The other two words in the list are already in the summary.", "তালিকার বাকি দুটো শব্দ summary-তে আগে থেকেই আছে।"),
        },
        {
          number: 23,
          accepted: ["drain"],
          evidence: "rain that would sink into a field runs off a pavement and down a drain",
          explain: t("After \"down a\" you need a singular noun.", "\"down a\"-র পরে singular noun লাগবে।"),
        },
        {
          number: 24,
          accepted: ["evaporation"],
          evidence: "evaporation is one of nature's most effective ways of taking heat out of the air",
          explain: t("The passage has both \"evaporate\" and \"evaporation\". The gap needs the noun.", "Passage-এ \"evaporate\" আর \"evaporation\" দুটোই আছে। শূন্যস্থানে noun-টা লাগবে।"),
        },
      ],
    },
    {
      type: "mcq_multi",
      instruction: t("Choose TWO letters, A to E.", "A থেকে E-এর মধ্যে দুটো অক্ষর বাছুন।"),
      title: "Which TWO statements about trees and paint are made in the passage?",
      layout: { kind: "list" },
      options: [
        { key: "A", text: "White roofs are a recent invention." },
        { key: "B", text: "White roofs may have a disadvantage in cold countries." },
        { key: "C", text: "Medellín has planted more trees than any other city." },
        { key: "D", text: "Trees cool a street in more than one way." },
        { key: "E", text: "Most new street trees die within a few years." },
      ],
      questions: [
        {
          number: 25,
          accepted: ["B"],
          evidence: "in cold countries a white roof can slightly increase the need for heating in winter",
          explain: t("A is wrong because people have used white surfaces for centuries.", "A ভুল, কারণ মানুষ শত শত বছর ধরে সাদা তল ব্যবহার করছে।"),
        },
        {
          number: 26,
          accepted: ["D"],
          evidence: "A mature tree cools a street twice over",
          explain: t("Shade is one way, water vapour is the other. E is wrong: the passage says a third, not most.", "একটা ছায়া, আরেকটা জলীয় বাষ্প। E ভুল: passage বলে এক-তৃতীয়াংশ, বেশির ভাগ নয়।"),
        },
      ],
    },
  ],
};

const passage3: ReadingSection = {
  skill: "reading",
  partNo: 3,
  title: "Losing our way",
  passage: [
    {
      en: "Some months ago I drove to a friend's house for what must have been the tenth time, and halfway there my phone died. I was ashamed to discover that I had no idea where to go next. I had sat behind the wheel for all those earlier journeys and had, apparently, learned nothing from them. I had been obeying instructions, which is not at all the same thing as finding the way. The experience set me wondering whether the small blue arrow on the screen, for all its obvious usefulness, is quietly taking something from us.",
      bn: "কয়েক মাস আগে আমি এক বন্ধুর বাসায় গাড়ি চালিয়ে যাচ্ছিলাম, নিশ্চয়ই দশমবারের মতো, আর মাঝপথে phone বন্ধ হয়ে গেল। লজ্জার সাথে টের পেলাম, এরপর কোথায় যাব আমার কোনো ধারণাই নেই। আগের সবগুলো যাত্রায় আমিই গাড়ি চালিয়েছি, অথচ দেখা গেল কিছুই শিখিনি। আমি নির্দেশ মানছিলাম, আর সেটা পথ খুঁজে নেওয়ার সাথে মোটেই এক জিনিস নয়। ঘটনাটা আমাকে ভাবাল: পর্দার ছোট নীল তীরটা, এত স্পষ্ট কাজের হলেও, চুপচাপ আমাদের কাছ থেকে কিছু নিয়ে নিচ্ছে কি না।",
    },
    {
      en: "Let me say at once that I do not want to go back. People who feel sentimental about paper maps have usually forgotten what it was like to unfold one in the rain. Navigation apps have saved countless hours, they have made unfamiliar cities less frightening, and for many people who cannot see well, or who find it hard to hold a route in their heads, they have meant real independence. Any argument that begins by wishing them away deserves to be ignored. The question worth asking is a narrower one: what happens to a skill when we stop using it altogether?",
      bn: "শুরুতেই বলে রাখি, আমি আগের দিনে ফিরতে চাই না। কাগজের map নিয়ে যাঁরা আবেগে ভোগেন, তাঁরা সাধারণত ভুলে গেছেন বৃষ্টিতে ওটা খুলতে কেমন লাগত। Navigation app অগণিত ঘণ্টা বাঁচিয়েছে, অচেনা শহরকে কম ভয়ের করেছে, আর যাঁরা ভালো দেখেন না বা পথ মনে রাখতে কষ্ট হয়, এমন অনেকের জন্য এনেছে সত্যিকারের স্বাধীনতা। যে যুক্তি এগুলো উধাও করে দেওয়ার ইচ্ছা দিয়ে শুরু হয়, তাতে কান না দেওয়াই উচিত। জিজ্ঞেস করার মতো প্রশ্নটা আরও ছোট: কোনো দক্ষতা একেবারে ব্যবহার না করলে তার কী হয়?",
    },
    {
      en: "The best evidence comes from London, where anyone who wishes to drive a traditional black taxi must first pass a famous test known as the Knowledge. Candidates spend three or four years learning some 25,000 streets by heart, and a great many give up. When researchers at University College London scanned the brains of qualified drivers, they found that the rear part of the hippocampus, a region involved in memory and in our sense of place, was larger than in other people. A sceptic could reply that people with such brains are simply more likely to become taxi drivers. So the team went on to follow a group of trainees from the beginning of their studies. At the start there was no difference between them and anyone else. Years later, those who had passed showed growth in the region, while those who had failed did not. The brain, it seems, had been changed by the work.",
      bn: "সবচেয়ে ভালো প্রমাণ আসে London থেকে। সেখানে ঐতিহ্যবাহী কালো taxi চালাতে চাইলে আগে \"the Knowledge\" নামের বিখ্যাত পরীক্ষায় পাস করতে হয়। পরীক্ষার্থীরা তিন-চার বছর ধরে প্রায় ২৫,০০০ রাস্তা মুখস্থ করেন, অনেকেই মাঝপথে ছেড়ে দেন। University College London-এর গবেষকেরা পাস করা চালকদের মস্তিষ্ক scan করে দেখেন, hippocampus-এর পেছনের অংশ, যা স্মৃতি আর জায়গার বোধের সাথে জড়িত, অন্যদের চেয়ে বড়। সন্দেহবাদী বলতে পারেন, এমন মস্তিষ্কের মানুষই হয়তো বেশি taxi চালক হন। তাই দলটা একদল শিক্ষার্থীকে শুরু থেকে অনুসরণ করে। শুরুতে তাদের সাথে অন্যদের কোনো পার্থক্য ছিল না। কয়েক বছর পর যারা পাস করেছে তাদের ওই অংশ বেড়েছে, যারা ফেল করেছে তাদের বাড়েনি। মনে হয়, কাজটাই মস্তিষ্ক বদলে দিয়েছে।",
    },
    {
      en: "If effort builds this ability, does the lack of effort let it fade? Here we should be more careful than the newspapers, which are fond of announcing that our phones are shrinking our brains. Nobody has shown that. What has been shown is less dramatic but still interesting. In one experiment, volunteers found their way through a computer version of the streets of Soho while their brains were being scanned. When they had to work out the route themselves, activity in the hippocampus jumped as they entered each new street. When they merely followed directions, it did not respond in this way at all. The machinery was not damaged. It was simply not being asked to do anything.",
      bn: "চেষ্টায় যদি এই ক্ষমতা গড়ে ওঠে, চেষ্টার অভাবে কি তা মিলিয়ে যায়? এখানে খবরের কাগজের চেয়ে বেশি সাবধান হওয়া দরকার, কারণ phone আমাদের মস্তিষ্ক ছোট করে দিচ্ছে, এমন ঘোষণা দিতে তারা ভালোবাসে। কেউ তা প্রমাণ করেনি। যা দেখানো গেছে তা কম নাটকীয়, তবু কৌতূহলের। এক পরীক্ষায় স্বেচ্ছাসেবীরা মস্তিষ্ক scan চলার সময় computer-এ বানানো Soho-র রাস্তায় পথ খুঁজে নেন। নিজেরা পথ বের করতে হলে প্রতিটা নতুন রাস্তায় ঢোকার সময় hippocampus-এর কাজ হঠাৎ বেড়ে যেত। শুধু নির্দেশ মানলে এমন সাড়া একেবারেই মিলত না। যন্ত্রটা নষ্ট হয়নি। ওকে শুধু কিছু করতে বলা হচ্ছিল না।",
    },
    {
      en: "There is another loss, harder to measure, which seems to me just as serious. A person who finds the way has to look about: at the church on the corner, the slope of the road, the position of the sun. A person who follows an arrow looks at the arrow. Inuit hunters in the Canadian Arctic, whose traditional skill depends on reading the wind and the shape of the snow, have discussed this openly since satellite devices reached their communities. The devices are valued, and they save lives in bad weather. But older hunters have warned that a young man who knows only the screen is in great danger on the day the battery freezes, and that he has in any case travelled through the land without meeting it.",
      bn: "আরেকটা ক্ষতি আছে, মাপা কঠিন, কিন্তু আমার কাছে সমান গুরুতর মনে হয়। যে নিজে পথ খোঁজে, তাকে চারপাশে তাকাতে হয়: মোড়ের গির্জা, রাস্তার ঢাল, সূর্যের অবস্থান। যে তীর অনুসরণ করে, সে তীরের দিকেই তাকিয়ে থাকে। Canada-র মেরু অঞ্চলের Inuit শিকারিদের ঐতিহ্যগত দক্ষতা নির্ভর করে বাতাস আর তুষারের আকৃতি পড়তে পারার ওপর। Satellite যন্ত্র তাদের সমাজে আসার পর থেকে তারা খোলাখুলি এ নিয়ে কথা বলেছে। যন্ত্রগুলোর কদর আছে, খারাপ আবহাওয়ায় প্রাণ বাঁচায়। কিন্তু প্রবীণ শিকারিরা সতর্ক করেছেন, যে তরুণ শুধু পর্দা চেনে, battery জমে যাওয়ার দিনে সে ভীষণ বিপদে পড়বে, আর তা না হলেও সে দেশটার ভেতর দিয়ে গেছে দেশটাকে না চিনেই।",
    },
    {
      en: "What, then, should we do? I have no patience with advice to throw the phone into a drawer. A modest habit will serve us better. Look at the whole route before you leave, and try to describe it to yourself in a sentence or two. Switch the voice off when you are on a journey you make often. Now and then, when nothing depends on it, go somewhere new without help and allow an extra half hour for your mistakes. Designers could assist us here, too. An app might fall silent on roads we have driven many times, or ask us now and again which way we think we should turn. None of this would sell many phones, which is probably why it has not been done.",
      bn: "তাহলে আমাদের কী করা উচিত? Phone দেরাজে ছুড়ে ফেলার পরামর্শ আমার সহ্য হয় না। ছোট একটা অভ্যাসেই বেশি কাজ হবে। বের হওয়ার আগে পুরো পথটা দেখে নিন, এক-দুই বাক্যে নিজেকে বর্ণনা করার চেষ্টা করুন। যে পথে প্রায়ই যান, সেখানে কণ্ঠ বন্ধ রাখুন। মাঝে মাঝে, যখন কিছু আটকে নেই, সাহায্য ছাড়া নতুন কোথাও যান, আর ভুলের জন্য বাড়তি আধা ঘণ্টা রাখুন। Designer-রাও এখানে সাহায্য করতে পারেন। বহুবার চালানো রাস্তায় app চুপ থাকতে পারে, কিংবা মাঝে মাঝে জিজ্ঞেস করতে পারে আমাদের মতে কোন দিকে যাওয়া উচিত। এর কোনোটাতেই বেশি phone বিক্রি হবে না, হয়তো সে জন্যই করা হয়নি।",
    },
    {
      en: "I have since learned the way to my friend's house. It took one wrong turning and a conversation with a man repairing his gate, who told me more about the village in five minutes than my phone had in two years. I arrived late, and oddly pleased with myself. Getting lost, in small doses, is not a failure of the system. It is how the system learns.",
      bn: "এরপর বন্ধুর বাসার পথ আমি শিখে নিয়েছি। লেগেছে একটা ভুল মোড়, আর গেট সারাচ্ছিলেন এমন এক ভদ্রলোকের সাথে আলাপ, যিনি পাঁচ মিনিটে গ্রামটা নিয়ে যা বললেন, phone দু বছরে তা বলেনি। দেরিতে পৌঁছেছি, আর অদ্ভুতভাবে নিজের ওপর খুশি হয়েছি। অল্প মাত্রায় পথ হারানো ব্যবস্থাটার ব্যর্থতা নয়। এভাবেই ব্যবস্থাটা শেখে।",
    },
  ],
  groups: [
    {
      type: "mcq",
      instruction: t("Choose the correct letter, A, B, C or D.", "সঠিক অক্ষরটা বাছুন: A, B, C বা D।"),
      layout: { kind: "list" },
      questions: [
        {
          number: 27,
          prompt: "What did the writer realise when his phone died?",
          options: [
            { key: "A", text: "He had chosen the wrong road." },
            { key: "B", text: "He had not learned a route he used often." },
            { key: "C", text: "He should have brought a paper map." },
            { key: "D", text: "He had forgotten how to drive without help." },
          ],
          accepted: ["B"],
          evidence: "I had sat behind the wheel for all those earlier journeys and had, apparently, learned nothing from them.",
          explain: t("It was his tenth visit, yet he did not know the way. A is not stated: he simply did not know where to go next.", "দশমবার যাচ্ছিলেন, তবু পথ জানতেন না। A বলা হয়নি: তিনি শুধু জানতেন না এরপর কোথায় যাবেন।"),
        },
        {
          number: 28,
          prompt: "In the second paragraph, the writer's main purpose is to",
          options: [
            { key: "A", text: "explain how navigation apps work." },
            { key: "B", text: "recommend a return to older methods." },
            { key: "C", text: "make clear that he is not against navigation apps." },
            { key: "D", text: "compare the apps of different companies." },
          ],
          accepted: ["C"],
          evidence: "Let me say at once that I do not want to go back.",
          explain: t("He lists the benefits first, so that readers know what he is not saying. B is the opposite.", "তিনি আগে উপকারগুলো বলেন, যাতে পাঠক বোঝে তিনি কী বলছেন না। B একেবারে উল্টো।"),
        },
        {
          number: 29,
          prompt: "Why did the researchers study a group of trainee taxi drivers?",
          options: [
            { key: "A", text: "to find out whether the training itself changed the brain" },
            { key: "B", text: "to discover why so many trainees give up" },
            { key: "C", text: "to help more people to pass the test" },
            { key: "D", text: "to repeat a study that had been done badly" },
          ],
          accepted: ["A"],
          evidence: "A sceptic could reply that people with such brains are simply more likely to become taxi drivers. So the team went on to follow a group of trainees from the beginning of their studies.",
          explain: t("The word \"so\" gives the reason: they had to answer the sceptic's doubt.", "\"So\" শব্দটাই কারণ দেখায়: সন্দেহবাদীর প্রশ্নের উত্তর দিতে হতো।"),
        },
        {
          number: 30,
          prompt: "What does the writer say about newspaper reports on phones and the brain?",
          options: [
            { key: "A", text: "They are based on old research." },
            { key: "B", text: "They go further than the evidence allows." },
            { key: "C", text: "They have been ignored by scientists." },
            { key: "D", text: "They describe the Soho experiment correctly." },
          ],
          accepted: ["B"],
          evidence: "Nobody has shown that.",
          explain: t("Newspapers announce that phones shrink our brains, but nobody has shown it.", "কাগজে লেখে phone মস্তিষ্ক ছোট করে, কিন্তু কেউ তা প্রমাণ করেনি।"),
        },
        {
          number: 31,
          prompt: "The writer mentions the man repairing his gate in order to show that",
          options: [
            { key: "A", text: "people in villages are friendlier than people in cities." },
            { key: "B", text: "asking for directions is always faster than using a phone." },
            { key: "C", text: "making a mistake on a journey can have benefits." },
            { key: "D", text: "phones often give wrong information about villages." },
          ],
          accepted: ["C"],
          evidence: "told me more about the village in five minutes than my phone had in two years",
          explain: t("He took a wrong turning, learned about the village and was pleased. Nothing is said about cities or wrong information.", "ভুল মোড় নিয়ে তিনি গ্রামটা চিনলেন, খুশিও হলেন। শহর বা ভুল তথ্যের কথা কোথাও নেই।"),
        },
      ],
    },
    {
      type: "ynng",
      instruction: YNNG,
      layout: { kind: "list" },
      questions: [
        {
          number: 32,
          prompt: "Following instructions is a good way to learn a route.",
          accepted: ["NO"],
          evidence: "I had been obeying instructions, which is not at all the same thing as finding the way.",
          explain: t("The writer followed instructions ten times and learned nothing.", "লেখক বারবার নির্দেশ মেনেছেন, কিছুই শেখেননি।"),
        },
        {
          number: 33,
          prompt: "Navigation apps have been especially helpful to some people.",
          accepted: ["YES"],
          evidence: "for many people who cannot see well, or who find it hard to hold a route in their heads, they have meant real independence",
          explain: t("He names people with poor sight and people who find routes hard to remember.", "যাঁরা ভালো দেখেন না আর যাঁদের পথ মনে থাকে না, তাঁদের কথা আলাদা করে বলেছেন।"),
        },
        {
          number: 34,
          prompt: "The test for London taxi drivers should be made easier.",
          accepted: ["NOT GIVEN"],
          evidence: "a great many give up",
          explain: t("He says the test is hard, but gives no opinion on whether it should change.", "তিনি বলেন পরীক্ষাটা কঠিন, কিন্তু সহজ করা উচিত কিনা সে মত দেন না।"),
        },
        {
          number: 35,
          prompt: "Satellite devices have been of no use to Inuit hunters.",
          accepted: ["NO"],
          evidence: "The devices are valued, and they save lives in bad weather.",
          explain: t("The devices save lives. The worry is about people who know nothing else.", "যন্ত্র প্রাণ বাঁচায়। চিন্তা তাদের নিয়ে যারা যন্ত্র ছাড়া কিছু জানে না।"),
        },
        {
          number: 36,
          prompt: "App designers could help people to keep their sense of direction.",
          accepted: ["YES"],
          evidence: "Designers could assist us here, too.",
          explain: t("He suggests silence on familiar roads, and questions about which way to turn.", "তিনি চেনা রাস্তায় চুপ থাকা আর কোন দিকে যাব জিজ্ঞেস করার কথা বলেন।"),
        },
      ],
    },
    {
      type: "summary_bank",
      instruction: t(
        "Complete the summary using the list of words, A to H, below.",
        "নিচের A থেকে H শব্দতালিকা ব্যবহার করে summary পূরণ করুন।",
      ),
      title: "Keeping the skill alive",
      layout: {
        kind: "text",
        paragraphs: [
          "The writer does not think we should give up our phones. He believes that a small change in our {37} would be enough. We should study a route before we set out, and turn off the {38} on journeys we know. From time to time we should travel to a new place without {39}, and accept that this may take longer. He suspects that companies have not built apps which encourage this because there is little {40} in it.",
        ],
      },
      options: [
        { key: "A", text: "assistance" },
        { key: "B", text: "danger" },
        { key: "C", text: "profit" },
        { key: "D", text: "sound" },
        { key: "E", text: "behaviour" },
        { key: "F", text: "engine" },
        { key: "G", text: "luggage" },
        { key: "H", text: "memory" },
      ],
      questions: [
        {
          number: 37,
          accepted: ["E"],
          evidence: "A modest habit will serve us better.",
          explain: t("A modest habit is a small change in what we do: behaviour.", "\"Modest habit\" মানে আচরণে ছোট বদল: behaviour।"),
        },
        {
          number: 38,
          accepted: ["D"],
          evidence: "Switch the voice off when you are on a journey you make often.",
          explain: t("The voice is the sound that the phone makes.", "\"Voice\" মানে phone-এর শব্দ: sound।"),
        },
        {
          number: 39,
          accepted: ["A"],
          evidence: "go somewhere new without help",
          explain: t("Assistance is a more formal word for help.", "Assistance হলো help-এর formal রূপ।"),
        },
        {
          number: 40,
          accepted: ["C"],
          evidence: "None of this would sell many phones, which is probably why it has not been done.",
          explain: t("If it does not sell phones, it does not make money: profit.", "Phone বিক্রি না হলে লাভ নেই: profit।"),
        },
      ],
    },
  ],
};

export const reading = [passage1, passage2, passage3];
