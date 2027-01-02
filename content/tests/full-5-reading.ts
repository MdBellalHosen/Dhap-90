import type { ReadingSection } from "@/features/tests/types";

import { features, headings, mcq, notes, reading, summary, tfng, wordBank, ynng } from "./write";

/* Full Test 5, Reading (Academic). */

const spectacles = reading(
  1,
  "Two pieces of glass",
  `
For most of history, a scholar or a tailor who reached the age of forty-five had a problem that nothing could solve. The lens inside the human eye grows stiff with the years, and objects close at hand become blurred. Rich Romans had slaves who read to them. Others simply stopped working. The monks of the Middle Ages laid a polished half-ball of glass or rock crystal on the page, which made the letters beneath it larger. These reading stones were heavy, and they showed only a few words at a time, but they proved that a curved piece of glass could do what medicine could not. | ইতিহাসের বেশির ভাগ সময় কোনো পণ্ডিত বা দর্জির বয়স পঁয়তাল্লিশ হলে এমন সমস্যা হতো যার কোনো সমাধান ছিল না। মানুষের চোখের ভেতরের lens বয়সের সাথে শক্ত হয়ে যায়, আর কাছের জিনিস ঝাপসা দেখায়। ধনী রোমানদের দাস ছিল যারা পড়ে শোনাত। বাকিরা কাজই ছেড়ে দিত। মধ্যযুগের সন্ন্যাসীরা পাতার ওপর পালিশ করা আধখানা গোলক রাখতেন, কাচের বা স্ফটিকের, যা নিচের অক্ষর বড় করে দেখাত। এই পড়ার পাথর ভারী ছিল, একবারে দেখাত মাত্র কয়েকটা শব্দ, কিন্তু প্রমাণ করেছিল যে বাঁকা একটা কাচ তা পারে যা ওষুধ পারে না।
Who first had the idea of putting two lenses into a frame and holding them before the eyes is not known. We do know roughly where and when it happened. In 1306 a friar called Giordano told his listeners in Florence that it was not yet twenty years since the art of making spectacles had been discovered, and that he had himself met the man who was the first to make them. Unfortunately he did not mention the name. Several towns have since claimed the inventor as their own, and in the seventeenth century a gentleman of Florence even produced a false document to prove that he had been a Florentine. Modern historians believe that he worked in Pisa. | দুটো lens ফ্রেমে বসিয়ে চোখের সামনে ধরার ভাবনা প্রথম কার মাথায় আসে, জানা নেই। মোটামুটি কোথায় আর কখন তা জানি। ১৩০৬ সালে Giordano নামের এক সন্ন্যাসী Florence-এ শ্রোতাদের বলেন, চশমা বানানোর কৌশল আবিষ্কারের এখনও বিশ বছর হয়নি, আর যিনি প্রথম বানান তাঁর সাথে তাঁর নিজের দেখা হয়েছে। দুর্ভাগ্য, নামটা বলেননি। এরপর কয়েকটা শহর আবিষ্কারককে নিজেদের লোক বলে দাবি করেছে, আর সতেরো শতকে Florence-এর এক ভদ্রলোক তাঁকে Florence-এর মানুষ প্রমাণ করতে জাল দলিলও বানান। আধুনিক ইতিহাসবিদদের ধারণা তিনি Pisa-য় কাজ করতেন।
The glass itself came from Venice, whose craftsmen on the island of Murano were the best in Europe and were forbidden to leave it, for fear that they might sell their secrets. In 1301 the city passed a law against dealers who sold ordinary glass as crystal. The earliest spectacles had no arms. Two round lenses were joined by a nail, and the owner had to hold them up or balance them on his nose. Each pair was ground by hand, and a good one was valuable enough to be mentioned in a will. They helped only those who could not see near things clearly. Lenses for the short-sighted, which are curved inwards and harder to grind, followed more than a century later. | কাচটা আসত Venice থেকে, যার Murano দ্বীপের কারিগররা ছিলেন ইউরোপের সেরা, আর গোপন কৌশল বেচে দেওয়ার ভয়ে তাঁদের দ্বীপ ছাড়া নিষেধ ছিল। ১৩০১ সালে শহরটা সাধারণ কাচকে স্ফটিক বলে বেচা ব্যবসায়ীদের বিরুদ্ধে আইন করে। প্রথম দিকের চশমায় ডাঁটি ছিল না। দুটো গোল lens একটা পেরেক দিয়ে জোড়া থাকত, মালিককে হাতে ধরে রাখতে বা নাকে বসিয়ে রাখতে হতো। প্রতিটা জোড়া হাতে ঘষা হতো, আর ভালো একটার দাম এত ছিল যে উইলে উল্লেখ থাকত। শুধু তাদেরই কাজে লাগত যারা কাছের জিনিস স্পষ্ট দেখে না। যারা দূরের জিনিস দেখে না তাদের lens ভেতরের দিকে বাঁকা, ঘষা আরও কঠিন, আর তা আসে একশো বছরেরও বেশি পরে।
It was the printing press that turned spectacles from a luxury into an everyday object. After 1450 books became affordable, and thousands of people discovered for the first time that their eyes were weak. Pedlars carried baskets of spectacles from village to village. Customers tried on one pair after another until the letters became clear, and no doctor was asked. Doctors, for their part, were against the new objects. For a long time they warned that lenses would ruin the eyes, and recommended creams and eye baths instead. | চশমাকে বিলাসিতা থেকে রোজকার জিনিস বানায় ছাপাখানা। ১৪৫০-এর পর বই সাধ্যের মধ্যে আসে, আর হাজার হাজার মানুষ প্রথমবার টের পায় তাদের চোখ দুর্বল। ফেরিওয়ালারা ঝুড়িভর্তি চশমা নিয়ে গ্রামে গ্রামে ঘুরত। অক্ষর স্পষ্ট না হওয়া পর্যন্ত ক্রেতারা একটার পর একটা পরে দেখত, কোনো ডাক্তারকে জিজ্ঞেস করা হতো না। ডাক্তাররাও নতুন জিনিসটার বিপক্ষে ছিলেন। বহুদিন সাবধান করেছেন যে lens চোখ নষ্ট করবে, তার বদলে মলম আর চোখ ধোয়ার পরামর্শ দিতেন।
Strangely, it took more than four hundred years to solve the problem of how to keep the things on one's face. People tied them to their ears with ribbons, fixed them to their hats or pressed them so tightly on the nose that breathing became difficult. Around 1730 an optician in London, Edward Scarlett, advertised frames with stiff arms that rested against the head. Half a century later Benjamin Franklin, tired of carrying two pairs, had the lenses of both cut in half and put together, so that he could see his dinner as well as the person on the other side of the table. He wrote from France that this helped him to understand the language better, since he could watch the faces of those who spoke. | অদ্ভুত ব্যাপার, জিনিসটা মুখে কীভাবে আটকে থাকবে সে সমস্যা মেটাতে চারশো বছরের বেশি লাগে। মানুষ ফিতা দিয়ে কানে বাঁধত, টুপিতে আটকাত, বা নাকে এত জোরে চেপে রাখত যে শ্বাস নিতে কষ্ট হতো। ১৭৩০-এর দিকে London-এর চশমা-কারিগর Edward Scarlett শক্ত ডাঁটিওয়ালা ফ্রেমের বিজ্ঞাপন দেন, যা মাথার দুপাশে ঠেকে থাকে। আধা শতক পরে Benjamin Franklin দুই জোড়া চশমা বইতে বইতে ক্লান্ত হয়ে দুটোরই lens আধাআধি কাটিয়ে জুড়ে নেন, যাতে রাতের খাবারও দেখা যায়, table-এর ওপারের মানুষটাও। France থেকে লেখেন, এতে ভাষাটা বুঝতে সুবিধা হয়, কারণ যারা কথা বলছে তাদের মুখ দেখতে পারেন।
Today more than half of all adults own a pair, and what was once a sign of weakness is now worn by some who do not need it. And yet the story is not finished. The World Health Organization estimates that over 800 million people cannot see near objects clearly only because they have no glasses. Many live in the countryside, far from any optician. In 2018 researchers gave simple reading glasses, which cost less than two dollars, to tea pickers in Assam who were older than forty. Their work consists of finding the right leaves with their eyes and fingers, and within weeks they were picking over a fifth more than colleagues without glasses. Few medicines of any price can claim as much. | আজ বড়দের অর্ধেকের বেশির চশমা আছে, আর যা একসময় দুর্বলতার চিহ্ন ছিল তা এখন দরকার নেই এমন কেউ কেউও পরে। তবু গল্প শেষ হয়নি। World Health Organization-এর হিসাবে ৮০ কোটির বেশি মানুষ কাছের জিনিস স্পষ্ট দেখে না শুধু চশমা নেই বলে। অনেকে থাকে গ্রামে, যেকোনো চশমার দোকান থেকে দূরে। ২০১৮ সালে গবেষকরা Assam-এর চল্লিশোর্ধ্ব চা-শ্রমিকদের সাধারণ পড়ার চশমা দেন, দাম দুই ডলারেরও কম। তাঁদের কাজ চোখ আর আঙুল দিয়ে ঠিক পাতা খুঁজে নেওয়া, আর কয়েক সপ্তাহেই চশমাহীন সহকর্মীদের চেয়ে তাঁরা এক-পঞ্চমাংশের বেশি পাতা তুলছিলেন। যেকোনো দামের কম ওষুধই এতটা দাবি করতে পারে।
`,
  [
    tfng(`
1 Reading stones allowed monks to see a whole page at once. | FALSE | they showed only a few words at a time | Only a few words, not a page. | মাত্র কয়েকটা শব্দ, পুরো পাতা নয়।
2 Giordano said that he knew the first maker of spectacles personally. | TRUE | he had himself met the man who was the first to make them | He had met him, but did not say his name. | দেখা হয়েছিল, নাম বলেননি।
3 The inventor of spectacles wrote a book about his work. | NOT GIVEN | Unfortunately he did not mention the name. | The inventor is unknown, and nothing is said about a book. | আবিষ্কারক অজানা, বইয়ের কথা কিছু নেই।
4 The glass workers of Murano were free to work in other cities. | FALSE | were forbidden to leave it, for fear that they might sell their secrets | They were not allowed to leave the island. | দ্বীপ ছাড়ার অনুমতি ছিল না।
5 The first spectacles were useful for people who could not see distant things. | FALSE | They helped only those who could not see near things clearly. | Lenses for distant things came a century later. | দূরের জিনিসের lens আসে একশো বছর পরে।
6 Doctors once advised people not to use spectacles. | TRUE | they warned that lenses would ruin the eyes | They recommended creams and eye baths. | মলম আর চোখ ধোয়ার পরামর্শ দিতেন।
7 Spectacles became cheaper when they were made in factories. | NOT GIVEN | Pedlars carried baskets of spectacles from village to village. | The text says nothing about factories. | কারখানার কথা লেখায় নেই।
`),
    notes(
      "wordFromPassage",
      "Spectacles through the centuries",
      `
# Early frames
Two lenses were held together by a {8}
People used ribbons or even their {9} to keep them in place
About 1730: Edward Scarlett sold frames with {10}
# Franklin's idea
He cut two pairs in {11} and joined them
In France it was useful for him to see people's {12} when they talked
# Today
Cheap glasses helped workers in Assam who pick {13}
`,
      `
8 | nail | Two round lenses were joined by a nail | Joined becomes held together. | Joined হয়েছে held together।
9 | hats | fixed them to their hats | Plural: hats. | বহুবচন: hats।
10 | arms | advertised frames with stiff arms that rested against the head | The arms of spectacles lie over the ears. | চশমার arms মানে ডাঁটি।
11 | half | had the lenses of both cut in half and put together | To cut in half, without an article. | Cut in half, article ছাড়া।
12 | faces | he could watch the faces of those who spoke | This helped him to understand French. | এতে French বুঝতে সুবিধা হতো।
13 | tea | to tea pickers in Assam who were older than forty | A tea picker picks tea. | Tea picker মানে যে চা তোলে।
`,
    ),
  ],
);

const ants = reading(
  2,
  "What ants know about traffic",
  `
A: Anyone who has sat in a long line of cars on a motorway, moving forward one metre at a time, will find it hard to believe that a creature with a brain smaller than a grain of sand has solved the problem. Yet this seems to be the case. Every day, along trails between their nest and their food, ants move in their thousands in both directions, without traffic lights, without lanes painted on the ground and without anybody in charge. Engineers and physicists have begun to ask how they do it. | যিনি কখনো মহাসড়কে গাড়ির লম্বা লাইনে বসে এক মিটার এক মিটার করে এগিয়েছেন, তাঁর বিশ্বাস করা কঠিন যে বালুকণার চেয়ে ছোট মস্তিষ্কের এক প্রাণী সমস্যাটা মিটিয়ে ফেলেছে। অথচ ব্যাপারটা তাই মনে হয়। প্রতিদিন বাসা আর খাবারের মাঝের পথে হাজার হাজার পিঁপড়া দুই দিকে চলে, traffic light ছাড়া, মাটিতে আঁকা lane ছাড়া, কোনো দায়িত্বপ্রাপ্ত ছাড়া। Engineer আর পদার্থবিদরা জানতে শুরু করেছেন ওরা কীভাবে পারে।
B: When the number of cars on a road grows, the flow increases at first and then, beyond a certain point, collapses. The same is true of people leaving a stadium. In 2019 Audrey Dussutour and her colleagues in Toulouse set out to find this point for ants. They connected a nest of Argentine ants to some sugar by a bridge, which they made narrower and narrower, while they varied the number of animals from four hundred to more than twenty-five thousand. They repeated the experiment 170 times. The collapse never came. Even when four fifths of the bridge was covered with bodies, the flow stayed the same. Among cars, trouble begins at two fifths. | রাস্তায় গাড়ি বাড়লে প্রবাহ প্রথমে বাড়ে, তারপর একটা সীমার পর ভেঙে পড়ে। Stadium থেকে বেরোনো মানুষের ক্ষেত্রেও তাই। ২০১৯ সালে Toulouse-এর Audrey Dussutour আর তাঁর সহকর্মীরা পিঁপড়ার জন্য এই সীমা খুঁজতে নামেন। Argentine পিঁপড়ার একটা বাসা চিনির সাথে একটা সেতু দিয়ে জোড়েন, সেতুটা ক্রমে সরু করেন, আর পিঁপড়ার সংখ্যা চারশো থেকে পঁচিশ হাজারের বেশি পর্যন্ত বদলান। ১৭০ বার পরীক্ষাটা করেন। ভেঙে পড়া আর এলো না। সেতুর পাঁচ ভাগের চার ভাগ শরীরে ঢাকা থাকলেও প্রবাহ একই থাকে। গাড়ির বেলায় ঝামেলা শুরু হয় পাঁচ ভাগের দুই ভাগেই।
C: How was this possible? Films of the bridge showed that the ants changed their behaviour with the crowd. While there was plenty of room, they walked faster as their number grew. When it became denser, they slowed down and avoided stopping to touch each other, which ants normally do to exchange information. And when the bridge was almost full, something more surprising happened: ants that were about to join simply turned round and waited. No driver behaves like this. We see the queue, and we join it. In 2018 a team in Atlanta found something similar under the ground. When fire ants dig a narrow tunnel, about thirty per cent of them do seventy per cent of the work, and many arrive, notice that the place is taken and leave again without having moved a grain. What looks like laziness keeps the tunnel open. Small robots that were all told to work as hard as they could blocked it within minutes. | এটা কীভাবে সম্ভব? সেতুর film-এ দেখা যায়, ভিড়ের সাথে পিঁপড়ারা আচরণ বদলায়। যথেষ্ট জায়গা থাকলে সংখ্যা বাড়ার সাথে জোরে হাঁটে। ঘন হলে গতি কমায়, আর থেমে একে অন্যকে ছোঁয়া এড়ায়, যা পিঁপড়ারা সাধারণত তথ্য দেওয়া-নেওয়ার জন্য করে। আর সেতু প্রায় ভরে গেলে আরও অবাক করা ঘটনা: যে পিঁপড়ারা উঠতে যাচ্ছিল তারা ঘুরে দাঁড়িয়ে অপেক্ষা করে। কোনো চালক এমন করে না। আমরা লাইন দেখি, আর তাতে দাঁড়াই। ২০১৮ সালে Atlanta-র এক দল মাটির নিচেও একই রকম কিছু পায়। Fire ant সরু সুড়ঙ্গ খুঁড়লে প্রায় ত্রিশ শতাংশ পিঁপড়া সত্তর শতাংশ কাজ করে, আর অনেকে এসে জায়গা ভরা দেখে একটা দানাও না সরিয়ে চলে যায়। যা অলসতা মনে হয় তা-ই সুড়ঙ্গ খোলা রাখে। ছোট robot-দের সবাইকে যতটা পারে খাটতে বলা হলে কয়েক মিনিটেই পথ বন্ধ করে ফেলে।
D: Other species have other answers. The army ants of Central America hunt in columns that may be two hundred metres long. Iain Couzin, who followed them through the forest of Panama with a camera, discovered that they form three lanes. Those coming home with heavy prey use the middle, while those going out move along both sides. No ant has planned this. An animal that is carrying something does not like to turn aside, so the others, which are lighter, do so a little earlier. Out of this small difference grows a road with clear rules. | অন্য প্রজাতির অন্য উত্তর। মধ্য America-র army ant এমন সারিতে শিকার করে যা দুইশো মিটার লম্বা হতে পারে। Panama-র জঙ্গলে camera নিয়ে ওদের অনুসরণ করেন Iain Couzin, আর দেখেন ওরা তিনটা lane বানায়। ভারী শিকার নিয়ে ফেরা পিঁপড়া মাঝখান দিয়ে যায়, বেরোনো পিঁপড়া দুপাশ দিয়ে। কোনো পিঁপড়া এটা পরিকল্পনা করেনি। বোঝা বওয়া প্রাণী সরে যেতে চায় না, তাই হালকারা একটু আগেই সরে। এই ছোট পার্থক্য থেকেই গড়ে ওঠে পরিষ্কার নিয়মের রাস্তা।
E: It would be wrong, however, to conclude that we only have to drive like ants. Katsuhiro Nishinari, a Japanese mathematician who studies jams of every kind, points out the decisive difference: ants have a common goal. All the workers in a nest are sisters, and it does not matter which of them brings the sugar home. A driver wants to arrive before the others. Ants do not overtake, they are not in a hurry for private reasons, and if two of them collide, nobody has to telephone an insurance company. | তবে এমন সিদ্ধান্তে আসা ভুল হবে যে আমাদের শুধু পিঁপড়ার মতো গাড়ি চালালেই হয়। জাপানি গণিতবিদ Katsuhiro Nishinari, যিনি সব রকম জট নিয়ে গবেষণা করেন, আসল পার্থক্যটা দেখান: পিঁপড়াদের লক্ষ্য এক। এক বাসার সব শ্রমিক বোন, কে চিনি বাড়ি আনল তাতে কিছু যায় আসে না। চালক চায় অন্যদের আগে পৌঁছাতে। পিঁপড়া overtake করে না, ব্যক্তিগত কারণে তাড়া নেই, আর দুজনে ধাক্কা লাগলে কাউকে insurance company-তে ফোন করতে হয় না।
F: Cars that drive themselves, on the other hand, might one day behave as if they belonged to the same family. They could tell each other when they are going to brake, leave the same space between them and give way without feeling insulted. Nishinari has already shown what difference a little space makes. In an experiment on a real motorway near Tokyo, eight cars kept a distance of forty metres instead of closing up at the first sign of a slowdown, and the jam ahead of them melted away. It cost the drivers nothing but their pride. Perhaps the ant's greatest advantage is that it has none. | অন্যদিকে নিজে চলা গাড়ি একদিন হয়তো এমন আচরণ করবে যেন ওরা একই পরিবারের। কখন brake করবে তা একে অন্যকে জানাতে পারে, মাঝে সমান ফাঁক রাখতে পারে, আর অপমানিত বোধ না করেই পথ ছাড়তে পারে। সামান্য ফাঁক কতটা বদলে দেয়, Nishinari আগেই দেখিয়েছেন। Tokyo-র কাছে আসল মহাসড়কে এক পরীক্ষায় আটটা গাড়ি গতি কমার প্রথম লক্ষণেই গায়ে গায়ে না এসে চল্লিশ মিটার দূরত্ব রাখে, আর সামনের জট গলে যায়। চালকদের অহংকার ছাড়া কিছুই খরচ হয়নি। পিঁপড়ার সবচেয়ে বড় সুবিধা হয়তো এটাই যে ওর অহংকার নেই।
`,
  [
    headings(
      "F",
      `
Why people cannot simply copy the insects
A road that builds its own rules
The danger of driving alone
What machines could learn from a family
Looking for the limit
A tiny expert on a human problem
How the biggest nests are built
Different behaviour for different crowds
`,
      `
14 Paragraph A | vi | a creature with a brain smaller than a grain of sand has solved the problem | The tiny expert is the ant, and the human problem is traffic. | ক্ষুদ্র বিশেষজ্ঞ হলো পিঁপড়া, মানুষের সমস্যা যানজট।
15 Paragraph B | v | set out to find this point for ants | The point where the flow collapses is the limit. | যে সীমায় প্রবাহ ভেঙে পড়ে।
16 Paragraph C | viii | the ants changed their behaviour with the crowd | Three kinds of behaviour for three densities. | তিন রকম ভিড়ে তিন রকম আচরণ।
17 Paragraph D | ii | Out of this small difference grows a road with clear rules. | Nobody plans the three lanes. | তিনটা lane কেউ পরিকল্পনা করে না।
18 Paragraph E | i | It would be wrong, however, to conclude that we only have to drive like ants. | Ants have a common goal, drivers do not. | পিঁপড়াদের লক্ষ্য এক, চালকদের নয়।
19 Paragraph F | iv | might one day behave as if they belonged to the same family | Self-driving cars are the machines. | নিজে চলা গাড়িই সেই machine।
`,
    ),
    features(
      ["Match each statement with the correct researcher.", "কোন কথাটা কোন গবেষকের?"],
      `
Audrey Dussutour
Iain Couzin
Katsuhiro Nishinari
`,
      `
20 He or she observed the animals in their natural surroundings. | B | who followed them through the forest of Panama with a camera | In the forest, not in a laboratory. | জঙ্গলে, গবেষণাগারে নয়।
21 He or she showed that a traffic jam can be dissolved by keeping a distance. | C | eight cars kept a distance of forty metres instead of closing up | The jam ahead of them melted away. | সামনের জট গলে যায়।
22 He or she changed the width of a path for the animals. | A | by a bridge, which they made narrower and narrower | The path was a bridge. | পথটা ছিল সেতু।
23 He or she explains the difference between ants and drivers by what they want. | C | ants have a common goal | Drivers want to arrive before the others. | চালকরা চায় অন্যদের আগে পৌঁছাতে।
`,
    ),
    summary(
      "wordFromPassage",
      "Three ways of avoiding a jam",
      `
When the bridge became crowded, the Argentine ants walked more slowly and did not stop to {24} one another. When there was hardly any room left, new ants turned round and {25}. Army ants divide their column into {26}, and those that carry food walk in the middle.
`,
      `
24 | touch | avoided stopping to touch each other | Ants touch each other to exchange information. | পিঁপড়া ছুঁয়ে তথ্য দেয়-নেয়।
25 | waited | ants that were about to join simply turned round and waited | They did not join the queue, they turned round and waited. | তারা লাইনে না ঢুকে ঘুরে দাঁড়িয়ে অপেক্ষা করেছিল।
26 | lanes | discovered that they form three lanes | Three lanes: one in the middle and one on each side. | তিনটা lane: মাঝে একটা, দুপাশে একটা করে।
`,
    ),
  ],
);

const witness = reading(
  3,
  "I saw it with my own eyes",
  `
In 1984 a young student in North Carolina was attacked in her flat by a stranger. During the attack she studied his face with great care, because she was determined to recognise him if she survived. A few days later she picked out a photograph, and then, from a line of men, the same man. She was certain. Ronald Cotton went to prison for life. Eleven years afterwards, a test of the evidence proved that the criminal was somebody else. Jennifer Thompson had not lied. She had been as honest and as careful as a witness can be, and she had been wrong. | ১৯৮৪ সালে North Carolina-য় এক তরুণী ছাত্রীকে তাঁর flat-এ এক অচেনা লোক আক্রমণ করে। আক্রমণের সময় তিনি খুব মন দিয়ে তার মুখ দেখেন, কারণ বেঁচে গেলে তাকে চিনতে পারার প্রতিজ্ঞা করেছিলেন। কয়েক দিন পরে একটা ছবি বেছে নেন, তারপর সারি করে দাঁড়ানো মানুষের মধ্য থেকে একই লোককে। তিনি নিশ্চিত ছিলেন। Ronald Cotton-এর যাবজ্জীবন জেল হয়। এগারো বছর পরে প্রমাণের পরীক্ষায় জানা যায় অপরাধী অন্য কেউ। Jennifer Thompson মিথ্যা বলেননি। একজন সাক্ষী যতটা সৎ আর সতর্ক হতে পারেন ততটাই ছিলেন, আর ভুল ছিলেন।
Most of us imagine memory as a kind of camera. The film may fade with the years, we think, but what is on it was there. Nearly everything that psychologists have learned in the past half century speaks against this picture. In the best known of all experiments on the subject, Elizabeth Loftus showed students a film of a car accident and then asked how fast the cars had been going. Some were asked about the moment when the cars hit each other, others about the moment when they smashed into each other. The second group not only gave a higher speed. A week later, more of them also remembered broken glass. There had been none in the film. | আমরা বেশির ভাগ মানুষ স্মৃতিকে এক রকম camera ভাবি। ভাবি, বছর গেলে film ঝাপসা হতে পারে, কিন্তু তাতে যা আছে তা ছিলই। গত আধা শতকে মনোবিজ্ঞানীরা যা জেনেছেন তার প্রায় সবই এই ছবির বিপক্ষে। এ বিষয়ে সবচেয়ে বিখ্যাত পরীক্ষায় Elizabeth Loftus ছাত্রদের গাড়ি দুর্ঘটনার film দেখান, তারপর জিজ্ঞেস করেন গাড়িগুলোর গতি কত ছিল। কাউকে জিজ্ঞেস করা হয় গাড়িগুলো যখন "hit" করে, কাউকে যখন "smashed into" করে। দ্বিতীয় দল শুধু বেশি গতিই বলেনি। এক সপ্তাহ পরে তাদের বেশিজনের ভাঙা কাচও মনে পড়ে। Film-এ কোনো ভাঙা কাচ ছিল না।
A memory, then, is not a recording that we play but a story that we tell again each time, and we tell it with whatever material is at hand. A question from a policeman, a picture in the newspaper, a remark by another witness: all of these can become part of it, and afterwards nobody can tell them from the original. This is not a fault in the system. A mind that kept every detail unchanged would be of little use for what memory is really for, which is not to describe yesterday but to prepare for tomorrow. Nature has given us a tool for guessing well. It is the courts that use it for something else. | স্মৃতি তাহলে এমন recording নয় যা চালাই, বরং এমন গল্প যা প্রতিবার নতুন করে বলি, হাতের কাছে যা উপকরণ থাকে তা দিয়ে। পুলিশের একটা প্রশ্ন, কাগজের একটা ছবি, আরেক সাক্ষীর মন্তব্য: সবই এর অংশ হয়ে যেতে পারে, পরে কেউ আসলটা থেকে আলাদা করতে পারে না। এটা ব্যবস্থার ত্রুটি নয়। যে মন প্রতিটা খুঁটিনাটি হুবহু ধরে রাখে, তা স্মৃতির আসল কাজে তেমন লাগত না, আর সে কাজ গতকালের বর্ণনা নয়, আগামীকালের প্রস্তুতি। প্রকৃতি আমাদের ভালো অনুমানের যন্ত্র দিয়েছে। আদালতই সেটা অন্য কাজে লাগায়।
It does not help that most crimes happen quickly, in poor light and under great fear. A weapon draws the eyes to itself, so that the victim can often describe the knife in every detail and hardly anything about the man who held it. How much harm is done in this way can be counted. In the United States, several hundred people have been freed in the past thirty years because new tests proved their innocence. In about two thirds of these cases, at least one witness had pointed at the wrong person. What makes the figure so disturbing is that judges and juries find nothing more convincing than a witness who is sure. We trust confidence, in court as in daily life. But confidence grows with every repetition. The woman who hesitates in front of the photographs in spring will speak without a doubt in the courtroom in autumn, and by then she will have forgotten that she ever hesitated. | বেশির ভাগ অপরাধ ঘটে দ্রুত, কম আলোয়, প্রচণ্ড ভয়ের মধ্যে, এতে কাজ আরও কঠিন হয়। অস্ত্র চোখ টেনে নেয়, তাই আক্রান্ত মানুষ প্রায়ই ছুরিটার খুঁটিনাটি বলতে পারেন, কিন্তু যে ধরেছিল তার প্রায় কিছুই না। এভাবে কত ক্ষতি হয় তা গোনা যায়। যুক্তরাষ্ট্রে গত ত্রিশ বছরে কয়েকশো মানুষ মুক্তি পেয়েছেন, কারণ নতুন পরীক্ষায় তাঁরা নির্দোষ প্রমাণিত। এর প্রায় দুই-তৃতীয়াংশ ঘটনায় অন্তত একজন সাক্ষী ভুল মানুষকে দেখিয়েছিলেন। সংখ্যাটা এত অস্বস্তিকর কারণ বিচারক আর জুরির কাছে নিশ্চিত সাক্ষীর চেয়ে বিশ্বাসযোগ্য কিছু নেই। আদালতে, রোজকার জীবনেও, আমরা আত্মবিশ্বাসে ভরসা করি। কিন্তু প্রতিবার বলার সাথে আত্মবিশ্বাস বাড়ে। যে নারী বসন্তে ছবির সামনে দ্বিধা করেন, শরতে আদালতে তিনি নিঃসন্দেহে কথা বলবেন, আর ততদিনে ভুলে যাবেন যে কখনো দ্বিধা করেছিলেন।
Should we then stop listening to witnesses altogether? Some of my colleagues say so, and I understand their anger, but I think that they go too far. Recent work suggests that the first answer, given soon after the event and under fair conditions, is a good deal more reliable than people have come to believe. If a witness is sure at that moment, she is usually right, and if she is not sure, that is valuable information, too. The trouble lies in what is done to her memory afterwards. A detective would never walk through a room full of fingerprints and touch everything. Memory is evidence of the same delicate kind, and it deserves gloves. | তাহলে কি সাক্ষীর কথা শোনাই বন্ধ করব? আমার কিছু সহকর্মী তা-ই বলেন, ওঁদের রাগ বুঝি, কিন্তু মনে হয় তাঁরা বাড়াবাড়ি করেন। সাম্প্রতিক গবেষণা বলছে, ঘটনার পরপরই, ন্যায্য পরিবেশে দেওয়া প্রথম উত্তর মানুষের ধারণার চেয়ে অনেক বেশি নির্ভরযোগ্য। সে মুহূর্তে সাক্ষী নিশ্চিত হলে সাধারণত ঠিকই বলেন, আর নিশ্চিত না হলে সেটাও মূল্যবান তথ্য। ঝামেলা হলো এরপর তাঁর স্মৃতির সাথে যা করা হয় তাতে। কোনো গোয়েন্দা আঙুলের ছাপে ভরা ঘরে সবকিছু ছুঁয়ে ছুঁয়ে হাঁটেন না। স্মৃতিও তেমনই সূক্ষ্ম প্রমাণ, দস্তানা তার প্রাপ্য।
The necessary rules are known, and they cost next to nothing. The officer who shows the photographs should not know which of them is the suspect, since a smile or a pause is enough to guide a witness. She should be told that the criminal may not be among them at all. Her first words should be written down, doubts included. And she should be asked once, not five times. Where these rules have been introduced, the police have not caught fewer criminals, as some had feared. They have simply arrested fewer people who had done nothing. I am astonished that there are still countries, and some of them are rich, in which none of this is required. | দরকারি নিয়মগুলো জানা, খরচও প্রায় নেই। যে কর্মকর্তা ছবি দেখান তাঁর জানা উচিত নয় কোনটা সন্দেহভাজনের, কারণ একটা হাসি বা বিরতিই সাক্ষীকে পথ দেখাতে যথেষ্ট। সাক্ষীকে বলা উচিত যে অপরাধী হয়তো এদের মধ্যে নেইই। তাঁর প্রথম কথাগুলো লিখে রাখা উচিত, দ্বিধাসহ। আর তাঁকে একবার জিজ্ঞেস করা উচিত, পাঁচবার নয়। যেখানে এসব নিয়ম চালু হয়েছে, কেউ কেউ যেমন ভয় করেছিলেন, পুলিশ কম অপরাধী ধরেনি। শুধু নিরপরাধ মানুষ কম গ্রেপ্তার হয়েছে। আমি অবাক হই যে এখনও এমন দেশ আছে, কিছু তো ধনী, যেখানে এর কোনোটাই বাধ্যতামূলক নয়।
After his release, Ronald Cotton met Jennifer Thompson in a church. She asked him whether he could ever forgive her. He said that he had done so years ago. They have since written a book together and speak side by side to policemen and judges. Neither of them asks for witnesses to be silenced. What they ask for is modesty: the ability to say, I saw it with my own eyes, and I may be mistaken. | মুক্তির পর Ronald Cotton এক গির্জায় Jennifer Thompson-এর সাথে দেখা করেন। তিনি জিজ্ঞেস করেন, কখনো ক্ষমা করতে পারবেন কি না। Cotton বলেন, বহু বছর আগেই করেছেন। এরপর দুজনে মিলে একটা বই লিখেছেন, পুলিশ আর বিচারকদের সামনে পাশাপাশি কথা বলেন। কেউই সাক্ষীদের চুপ করাতে বলেন না। যা চান তা হলো বিনয়: এটুকু বলতে পারা যে, আমি নিজের চোখে দেখেছি, আর আমার ভুল হতে পারে।
`,
  [
    mcq(`
27 What does the writer want to show with the case of Jennifer Thompson? / Witnesses often lie to the police. / Even the best witness may be mistaken. / Tests of evidence are not always reliable. / Attackers are usually strangers. | B | She had been as honest and as careful as a witness can be, and she had been wrong. | She did everything right and was still wrong. | সব ঠিকভাবে করেও ভুল ছিলেন।
28 What did the experiment by Elizabeth Loftus prove? / People cannot judge the speed of a car. / Films are easier to remember than real events. / The words of a question can change a memory. / Students have better memories than other people. | C | The second group not only gave a higher speed. | One word, smashed instead of hit, produced broken glass. | একটা শব্দ, hit-এর বদলে smashed, ভাঙা কাচ বানিয়ে দেয়।
29 According to the writer, what is the natural purpose of memory? / to help us deal with the future / to keep an exact picture of the past / to tell stories to other people / to recognise dangerous people | A | not to describe yesterday but to prepare for tomorrow | To prepare for tomorrow means to deal with the future. | আগামীকালের প্রস্তুতি মানে ভবিষ্যৎ সামলানো।
30 Why does the writer mention fingerprints? / to show that they are better evidence than memories / to explain how a criminal was found / to criticise careless detectives / to say that memories have to be treated carefully | D | Memory is evidence of the same delicate kind, and it deserves gloves. | Gloves protect fingerprints, and rules protect memories. | দস্তানা আঙুলের ছাপ বাঁচায়, নিয়ম বাঁচায় স্মৃতি।
`),
    ynng(`
31 Most people have a wrong idea of how memory works. | YES | Nearly everything that psychologists have learned in the past half century speaks against this picture. | The picture of the camera is wrong. | Camera-র ছবিটা ভুল।
32 The changes in our memories are a weakness that nature should have avoided. | NO | This is not a fault in the system. | For the writer, it is a good tool for guessing. | লেখকের কাছে এটা অনুমানের ভালো যন্ত্র।
33 Women are more reliable witnesses than men. | NOT GIVEN | The woman who hesitates in front of the photographs in spring | The writer says "she" but never compares women and men. | লেখক "she" বলেন, কিন্তু নারী-পুরুষ তুলনা করেন না।
34 Courts should no longer accept what witnesses say. | NO | Some of my colleagues say so, and I understand their anger, but I think that they go too far. | The writer thinks that this goes too far. | লেখকের মতে এটা বাড়াবাড়ি।
35 It is surprising that some rich countries have not introduced the rules. | YES | I am astonished that there are still countries, and some of them are rich | Astonished means very surprised. | Astonished মানে খুব অবাক।
`),
    wordBank(
      "How to ask a witness",
      `
The person who shows the photographs must not know who the {36} is, because a small sign may influence the witness. The witness should hear that the criminal may be {37}. Her first answer has to be noted, together with any {38}. Later answers are less useful, because people become more {39} each time they repeat a story. In places where these rules exist, the number of {40} has not fallen.
`,
      `
absent
confident
doubts
guilty persons who are caught
judge
payment
suspect
tired
witnesses who are questioned
`,
      `
36 | G | should not know which of them is the suspect | A smile or a pause is the small sign. | একটা হাসি বা বিরতিই সেই ছোট ইঙ্গিত।
37 | A | the criminal may not be among them at all | Not among them means absent. | এদের মধ্যে নেই মানে absent।
38 | C | Her first words should be written down, doubts included. | Doubts are valuable information. | দ্বিধাও মূল্যবান তথ্য।
39 | B | But confidence grows with every repetition. | Confidence is the noun, confident the adjective. | Confidence হলো noun, confident হলো adjective।
40 | D | the police have not caught fewer criminals, as some had feared | Not fewer criminals: the number has not fallen. | কম অপরাধী নয়: সংখ্যা কমেনি।
`,
    ),
  ],
);

export const reading5: ReadingSection[] = [spectacles, ants, witness];
