import type { Test } from "@/features/tests/types";

import { drill, endings, features, headings, information, mcq, reading, sentences, shortAnswers, summary, table, tfng, wordBank, ynng } from "../tests/write";

/* A second set for the kinds of question in Reading, a step harder than the first ones. */

export const readingDrills3: Test[] = [
  drill(
    "drill-tfng-2",
    ["The woman behind the paper bag", "কাগজের ব্যাগের পেছনের নারী"],
    reading(
      1,
      "The woman behind the paper bag",
      `
Margaret Knight was twelve when she saw an accident in the cotton mill where she worked. A thread broke, a metal-tipped shuttle flew out of the loom, and a worker was hurt. Within weeks she had thought of a device to stop it happening again. Mills in the area began to use it. She earned nothing from the idea, since at that age she had never heard of a patent. | Margaret Knight-এর বয়স যখন বারো, তখন যে সুতার কলে তিনি কাজ করতেন সেখানে একটা দুর্ঘটনা দেখেন। সুতা ছিঁড়ে ধাতুর মাথাওয়ালা একটা মাকু তাঁত থেকে ছিটকে বেরোয়, আর একজন শ্রমিক আহত হয়। কয়েক সপ্তাহের মধ্যেই এটা ঠেকানোর একটা যন্ত্রাংশ তাঁর মাথায় আসে। এলাকার কলগুলো সেটা ব্যবহার করতে শুরু করে। এ থেকে তিনি কিছুই আয় করেননি, কারণ ওই বয়সে patent কী তা তিনি শোনেনইনি।
In 1867 she took a job at a paper bag company in Springfield, Massachusetts. Machines could already make bags, but these were shaped like an envelope and could not stand up. Bags with a flat bottom were far more useful, and every one of them had to be folded by hand. Knight drew plans in the evenings, and the following year she had a wooden machine that cut, folded and glued flat-bottomed bags by itself. | ১৮৬৭ সালে তিনি Massachusetts-এর Springfield-এ একটা কাগজের ব্যাগ কোম্পানিতে কাজ নেন। যন্ত্রে তখনই ব্যাগ বানানো যেত, কিন্তু সেগুলো ছিল খামের মতো, দাঁড়াতে পারত না। সমান তলার ব্যাগ ছিল অনেক বেশি কাজের, আর তার প্রতিটা হাতে ভাঁজ করতে হতো। Knight সন্ধ্যায় নকশা আঁকতেন, আর পরের বছরই তাঁর হাতে ছিল কাঠের এমন এক যন্ত্র যা নিজে নিজে সমান তলার ব্যাগ কেটে, ভাঁজ করে, আঠা দিয়ে জুড়ত।
A patent needed a model made of iron, so she had one built in a workshop in Boston. There a man called Charles Annan looked at it closely. When Knight applied for her patent, she was told that Annan already had one for the same machine. She took him to court. Annan argued that a woman could not possibly understand such a complicated thing. Knight answered with her drawings, her notebooks and a row of witnesses. She won, and the patent was hers in 1871. | Patent-এর জন্য লোহার model লাগত, তাই তিনি Boston-এর একটা কারখানায় সেটা বানাতে দেন। সেখানে Charles Annan নামের একজন সেটা খুঁটিয়ে দেখেন। Knight patent-এর আবেদন করলে তাঁকে বলা হয়, একই যন্ত্রের patent Annan আগেই নিয়েছেন। তিনি তাঁকে আদালতে নেন। Annan-এর যুক্তি ছিল, এমন জটিল জিনিস একজন নারীর পক্ষে বোঝা সম্ভবই নয়। Knight উত্তর দেন তাঁর নকশা, খাতা আর একসারি সাক্ষী দিয়ে। তিনি জেতেন, আর ১৮৭১ সালে patent-টা তাঁর হয়।
`,
      [
        tfng(`
1 Knight received money for her first invention. | FALSE | She earned nothing from the idea | Nothing is the opposite of received money. | "Earned nothing" মানে কোনো টাকা পাননি, উল্টো কথা।
2 Before Knight's machine, no machine could make paper bags. | FALSE | Machines could already make bags | There were machines, but not for bags with a flat bottom. | যন্ত্র ছিল, শুধু সমান তলার ব্যাগের জন্য ছিল না।
3 Flat-bottomed bags were more expensive than the other kind. | NOT GIVEN | Bags with a flat bottom were far more useful | The text compares how useful they were. It says nothing about the price. | কোনটা কাজের সেই তুলনা আছে, দামের কথা নেই।
4 Knight's first bag machine was made of wood. | TRUE | she had a wooden machine | The iron one was built later, for the patent. | লোহারটা পরে, patent-এর জন্য।
5 Annan had worked at the same company as Knight. | NOT GIVEN | There a man called Charles Annan looked at it closely. | He saw the machine in a workshop in Boston. The text does not say where he had worked before. | তিনি Boston-এর কারখানায় যন্ত্রটা দেখেন। আগে কোথায় কাজ করতেন বলা নেই।
6 Knight used her own papers to prove that the machine was hers. | TRUE | Knight answered with her drawings, her notebooks | Drawings and notebooks are her own papers. | নকশা আর খাতা তাঁর নিজের কাগজপত্র।
`),
      ],
    ),
  ),

  drill(
    "drill-ynng-2",
    ["Homework that stays at school", "যে homework স্কুলেই থাকে"],
    reading(
      1,
      "Homework that stays at school",
      `
I have given homework for nineteen years, and for most of that time I never asked myself why. Parents expect it. Head teachers count it. When I did finally look for the evidence, I found that for children under eleven there is almost none. Teenagers who do an hour a night do somewhat better in examinations. Small children who do it are mainly tired. | উনিশ বছর ধরে homework দিচ্ছি, আর তার বেশির ভাগ সময় নিজেকে কখনো জিজ্ঞেস করিনি কেন। অভিভাবকেরা চান। প্রধান শিক্ষকেরা গোনেন। শেষ পর্যন্ত যখন প্রমাণ খুঁজলাম, দেখলাম এগারোর কম বয়সীদের বেলায় প্রমাণ প্রায় নেই। যে কিশোরেরা রাতে এক ঘণ্টা করে, তারা পরীক্ষায় কিছুটা ভালো করে। ছোটরা করলে মূলত ক্লান্ত হয়।
What troubles me more is who gets help. In one home there is a quiet desk and a mother with a degree. In another, three children share a kitchen table with the television on. We mark both pieces of work as if they came from the same place, and then we call the difference talent. I can think of few things in education that are less fair. | আমাকে বেশি ভাবায় সাহায্য কে পায়। এক বাড়িতে আছে নিরিবিলি টেবিল আর degree-ওয়ালা মা। আরেক বাড়িতে তিন ভাইবোন television চলা অবস্থায় রান্নাঘরের একটা টেবিল ভাগ করে। দুটো কাজকেই আমরা এমনভাবে নম্বর দিই যেন একই জায়গা থেকে এসেছে, তারপর তফাতটাকে বলি প্রতিভা। শিক্ষায় এর চেয়ে কম ন্যায্য জিনিস খুব কমই মনে পড়ে।
Some of my colleagues would like to end homework altogether. I do not go that far. Practice matters, and some of it has to be done alone. My own school has tried something else since last year. The building stays open until five, two teachers are there, and anyone who wishes can finish the day's work before going home. It costs money, certainly. So do the extra lessons we used to give to the pupils who had fallen behind. | আমার কিছু সহকর্মী homework একেবারে তুলে দিতে চান। আমি অতটা যাই না। চর্চা জরুরি, আর তার কিছুটা একা করতে হয়। গত বছর থেকে আমার স্কুল অন্য একটা চেষ্টা করছে। Building পাঁচটা পর্যন্ত খোলা থাকে, দুজন শিক্ষক থাকেন, আর যে চায় বাড়ি যাওয়ার আগে দিনের কাজ শেষ করতে পারে। খরচ আছে, অবশ্যই। পিছিয়ে পড়াদের যে বাড়তি class আমরা দিতাম, তাতেও খরচ ছিল।
`,
      [
        ynng(`
1 The writer has always had doubts about homework. | NO | I never asked myself why | For most of the nineteen years the writer did not think about it. | উনিশ বছরের বেশির ভাগ সময় এ নিয়ে ভাবেনইনি।
2 Homework brings little benefit to young children. | YES | for children under eleven there is almost none | There is almost no evidence, and the children are mainly tired. | প্রমাণ প্রায় নেই, আর ছোটরা মূলত ক্লান্ত হয়।
3 Teachers should visit the homes of their pupils. | NOT GIVEN | In one home there is a quiet desk and a mother with a degree. | The writer describes homes, but says nothing about visiting them. | বাড়ির বর্ণনা আছে, কিন্তু শিক্ষকের যাওয়া উচিত কিনা সে কথা নেই।
4 The way homework is marked gives a false idea of pupils' ability. | YES | then we call the difference talent | The difference comes from the home, and it is wrongly called talent. | তফাতটা আসে বাড়ি থেকে, অথচ বলা হয় প্রতিভা।
5 Homework should be stopped completely. | NO | I do not go that far. | That is what some colleagues want. The writer does not. | সেটা কিছু সহকর্মীর মত, লেখকের নয়।
6 Keeping the school open late costs more than the extra lessons did. | NOT GIVEN | So do the extra lessons we used to give | Both cost money. The writer does not say which costs more. | দুটোতেই খরচ আছে বলা হয়েছে, কোনটায় বেশি তা নয়।
`),
      ],
    ),
  ),

  drill(
    "drill-headings-2",
    ["Bamboo", "বাঁশ"],
    reading(
      1,
      "Bamboo",
      `
A: It can stand thirty metres high and hold up a roof, yet bamboo is not a tree. It belongs to the grasses, like rice and wheat, and it grows as a grass does. A new stem leaves the ground with its final thickness and simply pushes upwards, in some species by almost a metre in a single day. After a few months it stops, and it will never be taller. | ত্রিশ মিটার উঁচু হতে পারে, ছাদও ধরে রাখতে পারে, তবু বাঁশ গাছ নয়। এটা ধান আর গমের মতো ঘাসের দলে, আর বাড়েও ঘাসের মতো। নতুন কাণ্ড তার চূড়ান্ত পুরুত্ব নিয়েই মাটি থেকে বেরোয়, তারপর শুধু ওপরে ওঠে, কোনো প্রজাতিতে এক দিনেই প্রায় এক মিটার। কয়েক মাস পর থেমে যায়, আর কখনো লম্বা হয় না।
B: The way it flowers is stranger still. Most kinds do so only once in several decades, and then every plant of that kind flowers in the same season, drops its seeds and dies. Nobody fully understands how plants hundreds of kilometres apart keep the same calendar. They seem to carry a clock that was set when they were seeds themselves. | ফুল ফোটার ধরন আরও অদ্ভুত। বেশির ভাগ জাতে ফুল আসে কয়েক দশকে মাত্র একবার, আর তখন ওই জাতের প্রতিটা বাঁশে একই মৌসুমে ফুল হয়, বীজ ঝরে, তারপর মরে যায়। শত শত কিলোমিটার দূরের গাছগুলো কীভাবে একই দিনপঞ্জি মেনে চলে তা কেউ পুরোপুরি বোঝে না। মনে হয় তারা এমন একটা ঘড়ি বয়ে বেড়ায় যা চালু হয়েছিল তারা নিজেরা বীজ থাকতেই।
C: For people who live nearby, the event can be a disaster. In the hills where India, Bangladesh and Myanmar meet, one species flowers about every forty-eight years. The forest floor is covered with seeds, and rats, with so much to eat, multiply. When the seeds are gone they move into the fields and eat the rice. Families there speak of these years as others speak of floods. | আশপাশের মানুষের জন্য ঘটনাটা বিপর্যয় হতে পারে। ভারত, বাংলাদেশ আর মিয়ানমার যেখানে মিলেছে সেই পাহাড়ে একটা প্রজাতির ফুল আসে প্রায় আটচল্লিশ বছর পরপর। বনের মাটি বীজে ঢেকে যায়, আর এত খাবার পেয়ে ইঁদুর বংশ বাড়ায়। বীজ শেষ হলে তারা ক্ষেতে নেমে ধান খায়। অন্যরা যেভাবে বন্যার কথা বলে, সেখানকার পরিবারগুলো সেভাবে এই বছরগুলোর কথা বলে।
D: Builders have trusted the plant for thousands of years. Weight for weight it is as strong as some steel, and in Hong Kong workers have climbed bamboo frames beside tall towers for generations. It does have enemies. Insects love the sugar inside it, and wet ground makes it rot. Stems that have been soaked in a salt solution and kept off the soil, however, may last for thirty years or more. | নির্মাতারা হাজার হাজার বছর ধরে এই উদ্ভিদে ভরসা করেছেন। একই ওজনে এটা কোনো কোনো ইস্পাতের মতোই শক্ত, আর Hong Kong-এ শ্রমিকেরা প্রজন্মের পর প্রজন্ম উঁচু ভবনের পাশে বাঁশের কাঠামোয় উঠেছেন। এর শত্রুও আছে। ভেতরের চিনি পোকার প্রিয়, আর ভেজা মাটিতে পচে যায়। তবে লবণজাতীয় দ্রবণে ভেজানো আর মাটি থেকে দূরে রাখা বাঁশ ত্রিশ বছর বা তারও বেশি টিকতে পারে।
E: Lately the plant has become a fashion. Shops offer bamboo shirts, bamboo cups and bamboo paper, and the label is usually green. Some of this is deserved, for the plant needs little water and grows again after cutting. But soft bamboo cloth is mostly made by dissolving the stems in strong chemicals, and a cup of bamboo powder is often held together by plastic. | ইদানীং উদ্ভিদটা fashion হয়ে গেছে। দোকানে বাঁশের জামা, বাঁশের কাপ, বাঁশের কাগজ, আর label সাধারণত সবুজ। এর কিছুটা প্রাপ্য, কারণ গাছটার পানি কম লাগে আর কাটার পরে আবার গজায়। কিন্তু নরম বাঁশের কাপড় বেশির ভাগই হয় কড়া রাসায়নিকে কাণ্ড গলিয়ে, আর বাঁশের গুঁড়ার কাপ প্রায়ই জোড়া থাকে plastic দিয়ে।
`,
      [
        headings(
          "E",
          `
A material that lasts if it is treated well
Products that are not always as natural as they look
Why trees grow more slowly
A giant member of a familiar family
Hunger that follows the flowers
A new way to keep rats away
One signal, shared over great distances
The price of bamboo furniture
`,
          `
1 Paragraph A | iv | It belongs to the grasses, like rice and wheat | Rice and wheat are the familiar family, and bamboo is its giant. | ধান আর গম চেনা পরিবার, বাঁশ তার দৈত্য। iii-এ tree আছে, কিন্তু তুলনাটা নেই।
2 Paragraph B | vii | plants hundreds of kilometres apart keep the same calendar | All the plants follow the same signal, however far apart they are. | যত দূরেই থাকুক, সব গাছ একই সংকেত মানে।
3 Paragraph C | v | they move into the fields and eat the rice | The rats come after the flowers, and then the rice is gone. vi mentions rats, but nobody keeps them away. | ফুলের পরে ইঁদুর, তারপর ধান শেষ। vi-তে rats আছে, কিন্তু তাড়ানোর কথা নেই।
4 Paragraph D | i | may last for thirty years or more | The paragraph is about building, and ends with how to make bamboo last. | Paragraph-টা নির্মাণ নিয়ে, আর শেষে কীভাবে টেকে সেই কথা।
5 Paragraph E | ii | soft bamboo cloth is mostly made by dissolving the stems in strong chemicals | The "but" in the middle carries the main idea: the green label hides chemicals and plastic. | মাঝের "but"-এর পরেই মূল কথা: সবুজ label-এর আড়ালে রাসায়নিক আর plastic।
`,
        ),
      ],
    ),
  ),

  drill(
    "drill-match-info-2",
    ["A language that came back", "যে ভাষা ফিরে এল"],
    reading(
      1,
      "A language that came back",
      `
A: The Isle of Man lies in the sea between England and Ireland, and for more than a thousand years its people spoke Manx. In the nineteenth century the islanders began to think of it as the language of the poor. English was needed for trade and for the visitors who arrived each summer, and parents stopped passing Manx on to their children. | Isle of Man হলো England আর Ireland-এর মাঝের সাগরে, আর হাজার বছরেরও বেশি সময় ধরে এর মানুষ Manx ভাষায় কথা বলত। উনিশ শতকে দ্বীপবাসীরা একে গরিবের ভাষা ভাবতে শুরু করে। ব্যবসা আর প্রতি গ্রীষ্মে আসা পর্যটকদের জন্য English লাগত, আর মা-বাবারা সন্তানদের Manx শেখানো বন্ধ করে দেন।
B: In 1948 a small van crossed from Ireland with heavy recording equipment inside. Its driver had been sent to find the last old people who had grown up with the language. Some of them had not used it for years and had to search for the words, but their voices were saved on discs. | ১৯৪৮ সালে ভারী recording যন্ত্র নিয়ে ছোট একটা van Ireland থেকে পার হয়ে আসে। চালককে পাঠানো হয়েছিল সেই শেষ বয়স্ক মানুষদের খুঁজতে যাঁরা ভাষাটা নিয়েই বড় হয়েছেন। কেউ কেউ বহু বছর এটা ব্যবহার করেননি, শব্দ খুঁজতে হচ্ছিল, কিন্তু তাঁদের কণ্ঠ disc-এ রক্ষা পায়।
C: The very last of them was a fisherman, Ned Maddrell. As a small boy he had been sent to live with a relative who knew no English, so he had learned Manx whether he wanted to or not. He enjoyed his fame, and was happy to teach the young people who came to his door. When he died in 1974, newspapers wrote that the language had died with him. | তাঁদের একেবারে শেষজন ছিলেন জেলে Ned Maddrell। ছোটবেলায় তাঁকে এক আত্মীয়ার কাছে থাকতে পাঠানো হয় যিনি English জানতেন না, তাই ইচ্ছে থাক বা না থাক Manx শিখতে হয়েছিল। নিজের খ্যাতি তিনি উপভোগ করতেন, আর দরজায় আসা তরুণদের খুশি মনে শেখাতেন। ১৯৭৪ সালে তিনি মারা গেলে খবরের কাগজ লেখে, ভাষাটাও তাঁর সাথে মারা গেছে।
D: They were wrong. His pupils went on meeting in kitchens and pubs, and some began to speak nothing but Manx to their babies. In 2001 a primary school opened in which every subject, from mathematics to music, is taught in the language. | তারা ভুল লিখেছিল। তাঁর ছাত্ররা রান্নাঘরে আর pub-এ দেখা করতে থাকে, আর কেউ কেউ নিজের শিশুদের সাথে শুধু Manx-এই কথা বলা শুরু করে। ২০০১ সালে একটা প্রাথমিক স্কুল খোলে যেখানে অঙ্ক থেকে গান, প্রতিটা বিষয় এই ভাষায় পড়ানো হয়।
E: Eight years later the United Nations published a list of the world's languages, and put Manx among the dead ones. The children of the school sent a letter of protest. If their language did not exist, they asked, what was this letter written in? The list was corrected. About two thousand people can now speak some Manx, though few of them use it all day long. | আট বছর পর জাতিসংঘ পৃথিবীর ভাষার একটা তালিকা প্রকাশ করে, আর Manx-কে রাখে মৃতদের দলে। স্কুলের শিশুরা প্রতিবাদ জানিয়ে একটা চিঠি পাঠায়। তাদের ভাষা যদি না-ই থাকে, তারা জিজ্ঞেস করে, তাহলে এই চিঠিটা কোন ভাষায় লেখা? তালিকাটা ঠিক করা হয়। এখন প্রায় দুই হাজার মানুষ কিছুটা Manx বলতে পারে, যদিও সারা দিন ব্যবহার করে কম জনই।
`,
      [
        information(
          "E",
          `
1 how a mistake in an official document was put right | E | The list was corrected. | The document is the list of the United Nations. C also has a mistake, but in newspapers. | Document মানে জাতিসংঘের তালিকা। C-তেও ভুল আছে, কিন্তু খবরের কাগজে।
2 the reason why one man learned the language as a child | C | he had been sent to live with a relative who knew no English | She spoke only Manx, so the boy had to learn it. | আত্মীয়া শুধু Manx জানতেন, তাই শিখতেই হয়েছিল।
3 why families gave up the language | A | the islanders began to think of it as the language of the poor | Two reasons are here: it seemed poor, and English was useful. | দুটো কারণ এখানে: গরিবের ভাষা মনে হওয়া, আর English-এর দরকার।
4 an example of Manx being used for a whole education | D | every subject, from mathematics to music, is taught in the language | "Every subject" is the whole education. | "Every subject" মানেই পুরো শিক্ষা।
5 a journey made to keep a record of the language | B | a small van crossed from Ireland with heavy recording equipment inside | The van made the journey, and the discs are the record. | Van-এর যাত্রা আর disc-এর recording।
6 an estimate of how many people speak Manx today | E | About two thousand people can now speak some Manx | "About" shows that the number is an estimate. | "About" মানে আনুমানিক সংখ্যা। একই অক্ষর দুবার আসতে পারে।
`,
        ),
      ],
    ),
  ),

  drill(
    "drill-features-2",
    ["Four makers of maps", "মানচিত্রের চার নির্মাতা"],
    reading(
      1,
      "Four makers of maps",
      `
Almost nothing is left of the Beothuk people of Newfoundland except what one young woman drew. In the winter of 1828 Shanawdithit, who was the last known member of her nation, sat in a house in St John's and made a set of maps with pencil and ink. They show the lakes and rivers of the island, but also the journeys of small groups of people along them, and the places where members of her family had died. | Newfoundland-এর Beothuk জাতির প্রায় কিছুই অবশিষ্ট নেই, এক তরুণীর আঁকা ছবিগুলো ছাড়া। ১৮২৮ সালের শীতে Shanawdithit, যিনি ছিলেন তাঁর জাতির শেষ জানা মানুষ, St John's-এর একটা বাড়িতে বসে পেনসিল আর কালিতে একগুচ্ছ মানচিত্র আঁকেন। তাতে আছে দ্বীপের হ্রদ আর নদী, সেই সাথে সেগুলোর ধারে ছোট ছোট দলের যাত্রাপথ, আর যেখানে তাঁর পরিবারের সদস্যরা মারা যান।
Phyllis Pearsall liked to say that she had got lost on the way to a party in London in 1935, because the newest street map was more than fifteen years old. She started a company and published an atlas of the whole city with an index of 23,000 streets. Her story that she walked down every one of them has been doubted by historians. The atlas, which was cheap and fitted into a pocket, sold in millions. | Phyllis Pearsall বলতে ভালোবাসতেন, ১৯৩৫ সালে London-এ এক party-তে যাওয়ার পথে তিনি হারিয়ে যান, কারণ সবচেয়ে নতুন রাস্তার মানচিত্রটা ছিল পনেরো বছরেরও বেশি পুরোনো। তিনি company খোলেন আর ২৩,০০০ রাস্তার সূচি সহ পুরো শহরের atlas প্রকাশ করেন। প্রতিটা রাস্তা হেঁটেছেন, তাঁর এই গল্প নিয়ে ইতিহাসবিদদের সন্দেহ আছে। সস্তা আর পকেটে ধরা atlas-টা বিক্রি হয় লাখ লাখ কপি।
In the 1950s Marie Tharp was not allowed on research ships, because she was a woman. So her colleague Bruce Heezen went to sea and she stayed at her desk in New York, turning his measurements of depth into a picture of the ocean floor. Down the middle of the Atlantic she noticed a deep valley. It suggested that the floor was splitting apart. Heezen called this "girl talk", and needed a year to admit that she was right. | ১৯৫০-এর দশকে নারী বলে Marie Tharp-কে গবেষণা জাহাজে উঠতে দেওয়া হতো না। তাই সহকর্মী Bruce Heezen সাগরে যেতেন, আর তিনি New York-এ নিজের টেবিলে বসে গভীরতার মাপগুলোকে সমুদ্রতলের ছবি বানাতেন। Atlantic-এর ঠিক মাঝ বরাবর তিনি গভীর একটা উপত্যকা খেয়াল করেন। এতে মনে হয়, তলটা দুদিকে সরে যাচ্ছে। Heezen একে বলেন "girl talk", আর তাঁর কথা ঠিক মানতে এক বছর লাগে।
Gladys West never thought of herself as a map-maker at all. She was a mathematician on a naval base in Virginia, where she programmed early computers to work out the exact shape of the Earth, which is by no means a perfect ball. Every phone that finds its own position today depends on such calculations. West herself said that on the road she still preferred a paper map. | Gladys West নিজেকে কখনো মানচিত্র নির্মাতা ভাবেননি। তিনি ছিলেন Virginia-র এক নৌঘাঁটির গণিতবিদ, যেখানে পৃথিবীর সঠিক আকার বের করতে প্রথম দিকের computer-এর program লিখতেন, কারণ পৃথিবী মোটেই নিখুঁত গোলক নয়। আজ যে phone নিজের অবস্থান খুঁজে নেয় তার প্রতিটা এমন হিসাবের ওপর নির্ভর করে। West নিজে বলতেন, রাস্তায় তিনি এখনও কাগজের মানচিত্রই পছন্দ করেন।
`,
      [
        features(
          ["Match each statement with the correct person.", "প্রতিটা কথা সঠিক মানুষের সাথে মেলান।"],
          `
Shanawdithit
Phyllis Pearsall
Marie Tharp
Gladys West
`,
          `
1 Her idea was at first not taken seriously by the man she worked with. | C | needed a year to admit that she was right | Heezen laughed at the idea before he accepted it. | Heezen প্রথমে উড়িয়ে দেন, পরে মেনে নেন।
2 Her maps record the movements of people as well as the land. | A | the journeys of small groups of people along them | The maps show lakes and rivers, and also journeys. | হ্রদ আর নদীর সাথে মানুষের যাত্রাপথও আছে।
3 One of the things she said about her work may not be true. | B | has been doubted by historians | "Doubted" means that people are not sure it is true. | "Doubted" মানে সত্যি কিনা সন্দেহ আছে।
4 She did not use the new technology that her work made possible. | D | on the road she still preferred a paper map | Phones depend on her work, but she liked paper. | Phone চলে তাঁর হিসাবে, অথচ নিজে কাগজ পছন্দ করতেন।
5 She worked from information that somebody else had collected. | C | turning his measurements of depth into a picture | Heezen measured at sea, and she drew at her desk. | সাগরে মাপতেন Heezen, টেবিলে বসে আঁকতেন তিনি।
6 She was unhappy that the maps of her time were out of date. | B | the newest street map was more than fifteen years old | An old map was the reason she started. | পুরোনো মানচিত্রই ছিল শুরুর কারণ।
`,
        ),
      ],
    ),
  ),

  drill(
    "drill-endings-2",
    ["Why bread goes stale", "পাউরুটি কেন বাসি হয়"],
    reading(
      1,
      "Why bread goes stale",
      `
Ask anyone why old bread is hard and they will tell you that it has dried out. In 1852 a French chemist, Jean-Baptiste Boussingault, showed that this was not the whole answer. He sealed a loaf so tightly that no water could escape, and it became hard all the same. | পুরোনো পাউরুটি শক্ত কেন জিজ্ঞেস করলে যে কেউ বলবে শুকিয়ে গেছে। ১৮৫২ সালে ফরাসি রসায়নবিদ Jean-Baptiste Boussingault দেখান, এটাই পুরো উত্তর নয়। তিনি একটা পাউরুটি এমন শক্ত করে মুখবন্ধ করেন যে পানি বেরোতে পারে না, তবু সেটা শক্ত হয়ে যায়।
The cause lies in the starch. In flour, starch is packed in neat crystals. Baking breaks these up, the starch takes in water, and the bread is soft. As soon as the loaf cools, the crystals slowly begin to form again and push the water out. It moves from the soft centre to the crust, which is why the crust of an old loaf is not hard but leathery. | কারণটা শ্বেতসারে। ময়দায় শ্বেতসার থাকে গোছানো স্ফটিকে। সেঁকলে সেগুলো ভেঙে যায়, শ্বেতসার পানি টেনে নেয়, আর পাউরুটি নরম হয়। ঠান্ডা হতে শুরু করলেই স্ফটিকগুলো আস্তে আস্তে আবার তৈরি হয়, আর পানিকে ঠেলে বের করে দেয়। পানি নরম মাঝখান থেকে বাইরের খোসায় যায়, তাই পুরোনো পাউরুটির খোসা শক্ত নয়, চামড়ার মতো হয়।
Temperature decides how fast this happens. The crystals grow best just above freezing, and so the refrigerator, where many people keep their bread, is the worst place for it. In a freezer the water turns to ice and the whole process stops. Heat, on the other hand, melts the crystals. A stale slice that is toasted becomes soft inside again, although only until it is cold. | কত তাড়াতাড়ি এটা হবে তা ঠিক করে তাপমাত্রা। স্ফটিক সবচেয়ে ভালো বাড়ে বরফ জমার ঠিক ওপরের তাপে, তাই refrigerator, যেখানে অনেকে পাউরুটি রাখেন, সবচেয়ে খারাপ জায়গা। Freezer-এ পানি বরফ হয়ে যায়, পুরো প্রক্রিয়াই থামে। আবার তাপ স্ফটিক গলিয়ে দেয়। বাসি টুকরো toast করলে ভেতরটা আবার নরম হয়, যদিও শুধু ঠান্ডা হওয়া পর্যন্ত।
`,
      [
        endings(
          `
because water has moved into it from the middle.
even when no water could leave it.
if it is put in a refrigerator.
because the starch in it is burnt.
if it is kept in a freezer.
when the flour is too old.
for a short time if it is heated.
unless it is cut into slices.
`,
          `
1 Boussingault found that bread became hard | B | it became hard all the same | "All the same" means "anyway": the loaf was sealed, and it still went hard. | "All the same" মানে "তবু": মুখবন্ধ থেকেও শক্ত হয়েছে।
2 The crust of old bread is like leather | A | It moves from the soft centre to the crust | The water comes from the centre, which is the middle. | পানি আসে মাঝখান থেকে।
3 Bread goes stale most quickly | C | The crystals grow best just above freezing | A refrigerator is just above freezing, so it is the worst place. | Refrigerator-এর তাপ বরফ জমার ঠিক ওপরে, তাই সবচেয়ে খারাপ।
4 Bread does not go stale | E | In a freezer the water turns to ice and the whole process stops. | Do not mix up the refrigerator and the freezer. | Refrigerator আর freezer গুলিয়ে ফেলবেন না।
5 Stale bread can be made soft again | G | although only until it is cold | Until it is cold means for a short time. | ঠান্ডা হওয়া পর্যন্ত, মানে অল্প সময়।
`,
        ),
      ],
    ),
  ),

  drill(
    "drill-sentence-2",
    ["The world is short of sand", "পৃথিবীতে বালির অভাব"],
    reading(
      1,
      "The world is short of sand",
      `
After water, no natural material is used in larger amounts than sand. A house needs about two hundred tonnes of it, and a kilometre of motorway thirty thousand. Together with gravel it makes up most of every block of concrete, and when it is melted it becomes glass. People take around fifty billion tonnes a year, which is far more than rivers can replace. | পানির পরে বালির চেয়ে বেশি পরিমাণে আর কোনো প্রাকৃতিক জিনিস ব্যবহার হয় না। একটা বাড়িতে লাগে প্রায় দুইশো টন, আর এক কিলোমিটার motorway-তে ত্রিশ হাজার। নুড়ির সাথে মিলে এটাই প্রতিটা concrete-এর বেশির ভাগ, আর গলালে হয় কাচ। মানুষ বছরে প্রায় পাঁচ হাজার কোটি টন তোলে, যা নদী যতটা ফিরিয়ে দিতে পারে তার চেয়ে অনেক বেশি।
It sounds absurd that a desert country should have to import sand, but several do. Wind has rolled the grains of the desert over one another for thousands of years until they are as round as tiny balls, and round grains will not lock together. Builders need the rough, sharp grains that water carries down from the mountains. | মরুভূমির দেশকে বালি আমদানি করতে হয়, শুনতে অদ্ভুত, কিন্তু কয়েকটা দেশ করে। হাজার হাজার বছর ধরে বাতাস মরুভূমির দানাগুলোকে একটার ওপর আরেকটা গড়িয়ে ছোট বলের মতো গোল করে ফেলেছে, আর গোল দানা একটার সাথে আরেকটা আটকায় না। নির্মাতাদের লাগে খসখসে, ধারালো দানা, যা পানি পাহাড় থেকে বয়ে আনে।
When too much is dug from a river bed, the water flows lower and faster. Banks fall in, and the foundations of bridges are laid bare. In the delta of the Mekong, salt water from the sea now reaches rice fields that were once safe, partly because the river has become so deep. | নদীর তলা থেকে বেশি তুললে পানি আরও নিচে আর দ্রুত বয়। পাড় ভেঙে পড়ে, সেতুর ভিত বেরিয়ে আসে। Mekong-এর ব-দ্বীপে সাগরের নোনা পানি এখন এমন ধানক্ষেতে পৌঁছায় যা একসময় নিরাপদ ছিল, কিছুটা এই কারণে যে নদীটা এত গভীর হয়ে গেছে।
There are other ways. Rock can be crushed, and old buildings can be broken up and used a second time. In some countries a part of the sand in new roads has been replaced by ash from power stations. None of these is as cheap as a boat and a pump. | অন্য উপায়ও আছে। পাথর গুঁড়ো করা যায়, পুরোনো ভবন ভেঙে আবার ব্যবহার করা যায়। কোনো কোনো দেশে নতুন রাস্তার বালির একটা অংশের জায়গায় দেওয়া হয়েছে বিদ্যুৎকেন্দ্রের ছাই। এর কোনোটাই একটা নৌকা আর একটা pump-এর মতো সস্তা নয়।
`,
      [
        sentences(
          "wordFromPassage",
          `
Sand and gravel are the main parts of {1}.
Desert sand is not useful for building because its grains are too {2}.
Good building sand is brought down from the mountains by {3}.
Taking sand from rivers can uncover the foundations of {4}.
Near the Mekong, fields of {5} are being damaged by salt water.
In some new roads, {6} is used in place of some of the sand.
`,
          `
1 | concrete | it makes up most of every block of concrete | Glass is made from sand alone, so it does not fit. | কাচ শুধু বালি থেকে হয়, নুড়ি লাগে না, তাই মেলে না।
2 | round | round grains will not lock together | The gap needs an adjective. | ফাঁকে adjective লাগবে। বাতাসই দানাগুলোকে গোল করেছে।
3 | water | sharp grains that water carries down from the mountains | Wind moves the desert sand. Water brings the sand that builders need. | বাতাস মরুর বালি গড়ায়। নির্মাতার বালি আনে পানি।
4 | bridges | the foundations of bridges are laid bare | "Laid bare" means "uncovered". | "Laid bare" মানে "uncovered", বেরিয়ে আসা।
5 | rice | salt water from the sea now reaches rice fields | "Rice fields" becomes "fields of rice". | "Rice fields" এখানে "fields of rice"।
6 | ash | has been replaced by ash from power stations | "Replaced by" becomes "used in place of". | "Replaced by" এখানে "in place of"।
`,
        ),
      ],
    ),
  ),

  drill(
    "drill-summary-2",
    ["A useful idea with no customers", "কাজের জিনিস, খদ্দের নেই"],
    reading(
      1,
      "A useful idea with no customers",
      `
In 1893 visitors to the great fair in Chicago could see a new way of closing a pair of boots. Whitcomb Judson, a salesman from the city, had joined two rows of hooks with a sliding clasp, so that his friend, who had a bad back, would not have to bend down to tie his laces. The fair drew more than twenty million people. Judson sold about twenty of his fasteners, all of them to the post office, for its mail bags. | ১৮৯৩ সালে Chicago-র বিশাল মেলায় দর্শকেরা boot বন্ধ করার নতুন একটা উপায় দেখতে পেতেন। শহরের বিক্রয়কর্মী Whitcomb Judson দুই সারি hook-কে একটা সরানো যায় এমন clasp দিয়ে জুড়েছিলেন, যাতে তাঁর কোমরে ব্যথাওয়ালা বন্ধুকে নিচু হয়ে ফিতা বাঁধতে না হয়। মেলায় আসে দুই কোটির বেশি মানুষ। Judson বিক্রি করেন প্রায় বিশটা, সবই ডাক বিভাগের কাছে, চিঠির ব্যাগের জন্য।
The trouble was that it came open without warning. A Swedish engineer, Gideon Sundback, took up the problem. He threw away the hooks, and in 1913 he put small metal teeth on two strips of cloth, each with a bump on top and a hollow underneath, so that every tooth sat in the one below it. This time it held. | সমস্যা হলো, জিনিসটা হঠাৎ খুলে যেত। সুইডিশ প্রকৌশলী Gideon Sundback সমস্যাটা হাতে নেন। তিনি hook ফেলে দিয়ে ১৯১৩ সালে কাপড়ের দুই ফালির ওপর ধাতুর ছোট দাঁত বসান, প্রতিটার ওপরে একটা ফোলা অংশ আর নিচে একটা গর্ত, যাতে প্রতিটা দাঁত তার নিচেরটায় বসে। এবার আর খোলে না।
Clothes makers were still not interested. Soldiers and sailors bought belts with a closed pocket for their money, and a rubber company put the fastener on overshoes in 1923. Its president liked the sound it made, and invented the word zipper. Only in the 1930s did it reach ordinary clothes. Advertisements praised it for children, who could now dress without help, and soon afterwards the tailors of Paris and London accepted it for trousers. | পোশাক নির্মাতারা তবু আগ্রহী হননি। সৈনিক আর নাবিকেরা টাকা রাখার বন্ধ পকেটওয়ালা belt কিনত, আর ১৯২৩ সালে একটা রাবার কোম্পানি জুতার ওপরের জুতায় এটা বসায়। তার প্রধানের শব্দটা ভালো লাগে, আর তিনি zipper শব্দটা বানান। সাধারণ পোশাকে এটা পৌঁছায় ১৯৩০-এর দশকে এসে। বিজ্ঞাপনে শিশুদের জন্য এর প্রশংসা করা হয়, কারণ তারা এখন সাহায্য ছাড়াই জামা পরতে পারে, আর অল্প পরেই Paris আর London-এর দর্জিরা trousers-এর জন্য এটা মেনে নেন।
`,
      [
        summary(
          "wordFromPassage",
          "The zip",
          `
Whitcomb Judson invented a fastener for {1}, to help a friend with a bad back. At the Chicago fair he sold only a few, which were used on {2} for the post. They were not reliable. Gideon Sundback solved this problem by replacing the hooks with {3} made of metal. At first the fastener was sold on belts, and on overshoes made by a {4} company, whose president gave it a name because of its {5}. In the 1930s it was advertised as a way for {6} to get dressed alone.
`,
          `
1 | boots | a new way of closing a pair of boots | Laces are what the fastener replaced. | ফিতার বদলে এটা এসেছে, জিনিসটা ছিল boot-এর জন্য।
2 | bags | for its mail bags | "For the post" in the summary means "mail". | Summary-র "for the post" মানে "mail"।
3 | teeth | he put small metal teeth on two strips of cloth | The word order changes: metal teeth, teeth made of metal. | শব্দের ক্রম বদলেছে: metal teeth, মানে teeth made of metal।
4 | rubber | a rubber company put the fastener on overshoes in 1923 | The company is described by what it makes. | কোম্পানিটা কী বানায় সেটাই উত্তর।
5 | sound | Its president liked the sound it made | "Zip" is the noise of something fast. | "Zip" হলো দ্রুত কিছু যাওয়ার শব্দ।
6 | children | Advertisements praised it for children | "Without help" becomes "alone". | "Without help" এখানে "alone"।
`,
        ),
      ],
    ),
  ),

  drill(
    "drill-summary-bank-2",
    ["Asleep above the ocean", "সাগরের ওপরে ঘুম"],
    reading(
      1,
      "Asleep above the ocean",
      `
Frigatebirds can stay in the air for two months without landing, and since their feathers are not waterproof they cannot rest on the sea. Do they go without sleep, or do they sleep as they fly? In 2016 Niels Rattenborg and his colleagues caught fifteen birds on the Galápagos Islands, fixed a small recorder to each head to measure the activity of the brain, and let them go. | Frigatebird মাটিতে না নেমে দুই মাস আকাশে থাকতে পারে, আর পালক পানিরোধী নয় বলে সাগরে বসে বিশ্রামও নিতে পারে না। তারা কি না ঘুমিয়ে থাকে, নাকি উড়তে উড়তেই ঘুমায়? ২০১৬ সালে Niels Rattenborg ও তাঁর সহকর্মীরা Galápagos দ্বীপপুঞ্জে পনেরোটা পাখি ধরে মাথায় ছোট recorder বসান, যা মস্তিষ্কের কাজ মাপে, তারপর ছেড়ে দেন।
The recordings showed that the birds do sleep in flight, but hardly at all. They managed about forty-two minutes in twenty-four hours, always after dark, and in pieces of a few seconds each. They slept while warm air was carrying them up, never while they were coming down. Often only half of the brain was asleep, and the eye connected to the waking half looked in the direction in which the bird was turning. It was probably watching for other birds. | Recording-এ দেখা যায় পাখিরা উড়তে উড়তে সত্যিই ঘুমায়, তবে খুবই কম। চব্বিশ ঘণ্টায় প্রায় বিয়াল্লিশ মিনিট, সবসময় অন্ধকার নামার পরে, আর কয়েক সেকেন্ডের টুকরো টুকরো। ঘুমাত তখন, যখন গরম বাতাস তাদের ওপরে তুলছে, কখনো নামার সময় নয়। প্রায়ই মস্তিষ্কের শুধু অর্ধেক ঘুমাত, আর জেগে থাকা অর্ধেকের সাথে যুক্ত চোখটা তাকিয়ে থাকত পাখি যেদিকে ঘুরছে সেদিকে। সম্ভবত অন্য পাখির দিকে খেয়াল রাখত।
Back on land the same birds slept for more than twelve hours a day. What puzzles the scientists is how they do so well on so little. A person who slept for forty minutes a night would soon be unable to do the simplest task. | ডাঙায় ফিরে একই পাখিরা দিনে বারো ঘণ্টার বেশি ঘুমায়। বিজ্ঞানীদের ধাঁধা হলো, এত কমে তারা এত ভালো থাকে কীভাবে। রাতে চল্লিশ মিনিট ঘুমালে একজন মানুষ অল্প দিনেই সবচেয়ে সহজ কাজটাও পারবে না।
`,
      [
        wordBank(
          "How frigatebirds sleep",
          `
Frigatebirds cannot sit on the sea, because their feathers let water in. Recorders showed that they sleep in the air, but for a very {1} time, and only at {2}. They sleep while they are {3}, and often one half of the brain stays {4}. The open eye probably helps the birds to avoid a {5}. On land they sleep much {6}.
`,
          `
short
falling
longer
night
collision
rising
awake
storm
deeper
`,
          `
1 | A | They managed about forty-two minutes in twenty-four hours | Forty-two minutes in a day is a short time. | সারা দিনে বিয়াল্লিশ মিনিট মানে অল্প সময়।
2 | D | always after dark | After dark means at night. | অন্ধকার নামার পরে মানে রাতে।
3 | F | They slept while warm air was carrying them up | Carried up means rising. "Falling" is the trap. | ওপরে ওঠা মানে rising। "Falling" হলো ফাঁদ।
4 | G | the eye connected to the waking half | The waking half is the half that is awake. | "Waking half" মানে যে অর্ধেক জেগে আছে।
5 | E | It was probably watching for other birds. | If you watch for others, you do not fly into them. | অন্যদের খেয়াল রাখলে ধাক্কা লাগে না।
6 | C | the same birds slept for more than twelve hours a day | Twelve hours is longer. The text does not say that the sleep is deeper. | বারো ঘণ্টা মানে longer। ঘুম গভীর কিনা বলা নেই।
`,
        ),
      ],
    ),
  ),

  drill(
    "drill-table-2",
    ["Keeping the power of the sun for later", "সূর্যের শক্তি জমিয়ে রাখা"],
    reading(
      1,
      "Keeping the power of the sun for later",
      `
The sun does not shine at night, and the wind drops when it likes. To live on such sources we must store electricity, and there is no single best way to do it. | রাতে সূর্য আলো দেয় না, আর বাতাস ইচ্ছেমতো থেমে যায়। এমন উৎসের ওপর চলতে হলে বিদ্যুৎ জমাতে হবে, আর তার একটাই সেরা উপায় নেই।
The oldest method is also still the largest. When there is power to spare, pumps lift water from a low lake to a high one. When power is needed, the water runs down again through a turbine. Such stations work for eighty years or more and give back about three quarters of what goes in. Their weakness is that they need mountains, and few countries will flood another valley. | সবচেয়ে পুরোনো পদ্ধতিটাই এখনও সবচেয়ে বড়। বাড়তি বিদ্যুৎ থাকলে pump নিচের হ্রদ থেকে পানি ওপরের হ্রদে তোলে। বিদ্যুৎ লাগলে পানি turbine-এর ভেতর দিয়ে আবার নামে। এমন কেন্দ্র আশি বছর বা তার বেশি চলে, আর যতটা ঢোকে তার প্রায় তিন-চতুর্থাংশ ফেরত দেয়। দুর্বলতা হলো এর জন্য পাহাড় লাগে, আর আরেকটা উপত্যকা ডোবাতে রাজি হবে কম দেশই।
Batteries can be put anywhere, from a garage to a field, and they answer in less than a second, which makes them perfect for sudden changes. Their price has fallen by about ninety per cent since 2010. But they lose strength after ten or fifteen years, and the lithium inside them comes from only a few countries. | Battery যেকোনো জায়গায় বসানো যায়, garage থেকে মাঠ, আর সাড়া দেয় এক সেকেন্ডেরও কমে, তাই হঠাৎ বদলের জন্য একদম উপযুক্ত। ২০১০ সালের পর দাম প্রায় নব্বই শতাংশ কমেছে। কিন্তু দশ-পনেরো বছর পর শক্তি কমে যায়, আর ভেতরের lithium আসে মাত্র কয়েকটা দেশ থেকে।
A third idea is almost comically simple. In the Finnish town of Kankaanpää a steel tower was filled with a hundred tonnes of sand in 2022. Spare electricity heats the sand to five hundred degrees, and it stays hot for months. In winter the heat warms homes and a swimming pool. Turning it back into electricity, however, would waste most of it. | তৃতীয় ভাবনাটা প্রায় হাসির মতো সহজ। Finland-এর Kankaanpää শহরে ২০২২ সালে একটা ইস্পাতের মিনারে একশো টন বালি ভরা হয়। বাড়তি বিদ্যুৎ বালিকে পাঁচশো ডিগ্রি পর্যন্ত গরম করে, আর তা মাসের পর মাস গরম থাকে। শীতে সেই তাপে বাড়িঘর আর একটা swimming pool গরম হয়। তবে একে আবার বিদ্যুতে ফেরাতে গেলে বেশির ভাগই নষ্ট হতো।
`,
      [
        table(
          "wordFromPassage",
          "Three ways to store electricity",
          `
Method | How it works or where | Good point | Weak point
Water | {1} lift water to a higher lake | works for 80 years or more | can only be built where there are {2}
Batteries | can be put anywhere | respond in under a {3} | the {4} in them is found in few countries
Sand | kept in a tower made of {5} | stays hot for {6} | not a good way to make electricity again
`,
          `
1 | pumps | pumps lift water from a low lake to a high one | The turbine works in the other direction, when the water comes down. | Turbine কাজ করে উল্টো দিকে, পানি নামার সময়।
2 | mountains | they need mountains | "Where there are" needs a plural noun. | "Where there are"-এর পরে plural noun লাগবে।
3 | second | they answer in less than a second | "Less than" becomes "under". | "Less than" এখানে "under"।
4 | lithium | the lithium inside them comes from only a few countries | The name of the material is enough. | উপাদানের নামটাই যথেষ্ট।
5 | steel | a steel tower was filled with a hundred tonnes of sand | "A steel tower" is a tower made of steel. | "A steel tower" মানে ইস্পাতের তৈরি মিনার।
6 | months | it stays hot for months | Do not write "winter". That is when the heat is used. | "Winter" লিখবেন না, সেটা তাপ ব্যবহারের সময়।
`,
        ),
      ],
    ),
  ),

  drill(
    "drill-short-answer-2",
    ["Putting the bends back in a river", "নদীর বাঁক ফিরিয়ে দেওয়া"],
    reading(
      1,
      "Putting the bends back in a river",
      `
The Kissimmee River in Florida once wandered for 166 kilometres between two lakes, and after the summer rains it spread over a plain several kilometres wide. Farmers and towns along it asked for protection from floods. Between 1962 and 1971 army engineers dug a straight canal, nine metres deep, and the river was gone. | Florida-র Kissimmee নদী একসময় দুই হ্রদের মাঝে ১৬৬ কিলোমিটার এঁকেবেঁকে চলত, আর গ্রীষ্মের বৃষ্টির পরে কয়েক কিলোমিটার চওড়া সমভূমিতে ছড়িয়ে পড়ত। পাশের কৃষক আর শহরগুলো বন্যা থেকে রক্ষা চায়। ১৯৬২ থেকে ১৯৭১ সালের মধ্যে সেনা প্রকৌশলীরা নয় মিটার গভীর সোজা একটা খাল কাটেন, আর নদীটা হারিয়ে যায়।
The floods stopped. So did almost everything else. Without the shallow water on the plain, nine out of ten of the ducks and other water birds that used to spend the winter there disappeared. The water in the canal held so little oxygen that the bass, the fish that had brought visitors to the river, could not live in it. People had begun to ask for the old river back before the last machines had left. | বন্যা থামে। সেই সাথে থামে প্রায় সবকিছুই। সমভূমির অগভীর পানি না থাকায়, শীতে যে হাঁস আর অন্য জলচর পাখি আসত, তাদের দশটার মধ্যে নয়টাই উধাও হয়। খালের পানিতে oxygen এত কম ছিল যে bass, যে মাছের টানে দর্শনার্থীরা নদীতে আসত, তাতে বাঁচতে পারত না। শেষ যন্ত্রগুলো সরার আগেই মানুষ পুরোনো নদী ফেরত চাইতে শুরু করে।
Work began in 1999. The same engineers who had dug the canal now filled more than a third of it with the soil that still lay in heaps beside it, and took down two of the dams. Water found the old bends again within days. By 2021, when the project ended, it had cost more than twenty times as much as the canal. Long-legged birds returned in larger numbers than anyone had predicted. | কাজ শুরু হয় ১৯৯৯ সালে। যে প্রকৌশলীরা খাল কেটেছিলেন, তাঁরাই এবার পাশে তখনও স্তূপ হয়ে থাকা মাটি দিয়ে এর এক-তৃতীয়াংশেরও বেশি ভরাট করেন, আর দুটো বাঁধ ভেঙে সরিয়ে ফেলেন। কয়েক দিনের মধ্যেই পানি পুরোনো বাঁকগুলো খুঁজে নেয়। ২০২১ সালে কাজ শেষ হওয়ার সময় খরচ দাঁড়ায় খালের বিশ গুণেরও বেশি। লম্বা পায়ের পাখিরা ফেরে সবার অনুমানের চেয়ে বেশি সংখ্যায়।
`,
      [
        shortAnswers(`
1 What did people along the river want to be protected from? | floods | asked for protection from floods | The question uses the verb, and the text uses the noun "protection". | প্রশ্নে verb, লেখায় noun "protection"।
2 How deep was the canal, in metres? | nine;9 | nine metres deep | 166 is the length of the old river, in kilometres. | ১৬৬ হলো পুরোনো নদীর দৈর্ঘ্য, কিলোমিটারে।
3 What was there too little of for fish in the canal? | oxygen | The water in the canal held so little oxygen | "So little" becomes "too little". | "So little" এখানে "too little"।
4 What was used to fill part of the canal? | (the) soil | filled more than a third of it with the soil | It was the soil dug out years before, still lying beside the canal. | বহু বছর আগে তোলা মাটিই, যা পাশে পড়ে ছিল।
5 How many dams were removed? | two;2 | took down two of the dams | "Took down" becomes "removed". | "Took down" এখানে "removed"।
6 In which year was the work finished? | 2021 | By 2021, when the project ended | 1999 is when it began, and 1971 is the end of the canal work. | ১৯৯৯ শুরুর বছর, আর ১৯৭১ খাল কাটা শেষের।
`),
      ],
    ),
  ),

  drill(
    "drill-mcq-reading-1",
    ["The curse of knowing", "জানার অভিশাপ"],
    reading(
      1,
      "The curse of knowing",
      `
In 1990 Elizabeth Newton, a student at Stanford University, asked people to tap the rhythm of a well-known song on a table. Somebody else listened and tried to name the song. Before each answer, the tapper had to guess how likely the listener was to get it right. The tappers expected success about half of the time. In fact the listeners named three songs out of a hundred and twenty. | ১৯৯০ সালে Stanford University-র ছাত্রী Elizabeth Newton কিছু মানুষকে চেনা একটা গানের তাল টেবিলে টোকা দিয়ে বাজাতে বলেন। আরেকজন শুনে গানটার নাম বলার চেষ্টা করত। প্রতিটা উত্তরের আগে যে টোকা দিচ্ছে তাকে অনুমান করতে হতো, শ্রোতার ঠিক বলার সম্ভাবনা কত। তারা ভেবেছিল প্রায় অর্ধেকবার ঠিক হবে। আসলে শ্রোতারা একশো বিশটা গানের মধ্যে তিনটার নাম বলতে পারে।
It is easy to see what went wrong if you try it yourself. While you tap, the tune is playing in your head, and you cannot switch it off. To the listener there is no tune, only a strange sort of code. The tappers in the study often became annoyed. How could anyone be so slow? | নিজে চেষ্টা করলে ভুলটা কোথায় সহজেই বোঝা যায়। টোকা দেওয়ার সময় সুরটা আপনার মাথায় বাজতে থাকে, আর তা বন্ধ করা যায় না। শ্রোতার কাছে কোনো সুর নেই, শুধু অদ্ভুত এক ধরনের সংকেত। যারা টোকা দিচ্ছিল তারা প্রায়ই বিরক্ত হতো। কেউ এত ধীর হয় কীভাবে?
Economists had already given this a name, the curse of knowledge, and it explains a good deal of bad teaching. Once we know a thing, we can no longer imagine not knowing it. The professor who leaves out a step is not being lazy or proud. To her the step is so obvious that she does not notice it is there. | অর্থনীতিবিদেরা আগেই এর একটা নাম দিয়েছিলেন, জানার অভিশাপ, আর খারাপ পড়ানোর অনেকটাই এ দিয়ে ব্যাখ্যা হয়। কোনো জিনিস একবার জেনে গেলে না জানার অবস্থাটা আর কল্পনা করতে পারি না। যে অধ্যাপক একটা ধাপ বাদ দেন, তিনি অলস বা অহংকারী নন। তাঁর কাছে ধাপটা এত স্পষ্ট যে সেটা যে আছে তা খেয়ালই করেন না।
Being told about the problem does not help much. People who have read about the experiment make the same guesses as people who have not. What does help is to watch. Give your instructions to somebody who has never done the job, say nothing, and see where the person stops. It is an uncomfortable quarter of an hour, and it will teach you more than another year of experience. | সমস্যাটার কথা জানলেও বিশেষ লাভ হয় না। যারা পরীক্ষাটার কথা পড়েছে আর যারা পড়েনি, দুই দলই একই অনুমান করে। যাতে লাভ হয় তা হলো দেখা। কাজটা কখনো করেনি এমন কাউকে আপনার নির্দেশনা দিন, কিছু বলবেন না, আর দেখুন সে কোথায় থামে। পনেরোটা মিনিট অস্বস্তির, কিন্তু আরও এক বছরের অভিজ্ঞতার চেয়ে বেশি শেখাবে।
`,
      [
        mcq(`
1 What did Newton's experiment show about the tappers? / They chose songs that were hard to recognise. / They were far too confident. / They could not keep the rhythm. / They were better than the listeners. | B | The tappers expected success about half of the time. | They expected a half, and the result was three in a hundred and twenty. | অর্ধেক আশা করেছিল, হলো একশো বিশে তিনটা।
2 Why did the tappers become annoyed? / They could hear the song and did not see that others could not. / The listeners talked while they were tapping. / They had to repeat the same song many times. / They did not like the songs they were given. | A | While you tap, the tune is playing in your head | They heard the tune in their heads, so the answer seemed easy to them. | সুরটা তাদের মাথায় বাজছিল, তাই উত্তরটা সহজ মনে হচ্ছিল।
3 The writer mentions the professor in order to show that / experts are often too proud to explain. / good teachers prepare each step. / missing explanations are usually not intended. / some subjects cannot be explained simply. | C | she does not notice it is there | "Not being lazy or proud" removes A. She leaves out the step without knowing it. | "Not being lazy or proud" কথাটাই A-কে বাদ দেয়। ধাপটা তিনি না বুঝেই বাদ দেন।
4 What does the writer say about people who have heard of the experiment? / They explain things more slowly. / They make better guesses. / They enjoy the task more. / They make the same mistake as others. | D | make the same guesses as people who have not | Knowing about the problem does not remove it. | সমস্যাটা জানলেই তা দূর হয় না।
5 What is the writer's advice to someone who has to write instructions? / Ask an expert to read them. / Watch a beginner follow them. / Make them as short as possible. / Wait until you have more experience. | B | see where the person stops | "Somebody who has never done the job" is a beginner. | "Somebody who has never done the job" মানেই নতুন একজন।
`),
      ],
    ),
  ),
];
