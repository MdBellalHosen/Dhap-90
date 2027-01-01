import type { ReadingSection } from "@/features/tests/types";

import { endings, features, headings, mcq, moved, notes, reading, sentences, summary, tfng, whichText, ynng } from "./write";

/* Full Test 4, Reading: Academic, then General Training. */

const gardens = reading(
  1,
  "Gardens that rise with the water",
  `
For up to eight months of the year, large parts of southern Bangladesh lie under water. In the districts of Pirojpur, Barisal and Gopalganj the rivers spread over fields that are hardly higher than the sea, and for a farmer with one small piece of land this could mean two thirds of a year without a harvest. Instead, the people of these wetlands have been growing vegetables on the water itself, perhaps for two or three hundred years. Their floating beds are called dhap or baira, and in 2015 the Food and Agriculture Organization of the United Nations added them to its list of farming systems that are important to the whole world. | বছরের আট মাস পর্যন্ত দক্ষিণ বাংলাদেশের বড় অংশ পানির নিচে থাকে। পিরোজপুর, বরিশাল আর গোপালগঞ্জ জেলায় নদী ছড়িয়ে পড়ে এমন জমিতে যা সাগরের চেয়ে সামান্যই উঁচু, আর ছোট এক টুকরা জমির কৃষকের জন্য এর মানে হতে পারত বছরের দুই-তৃতীয়াংশ ফসল ছাড়া। তার বদলে এই জলাভূমির মানুষ পানির ওপরেই সবজি ফলাচ্ছে, হয়তো দুই-তিনশো বছর ধরে। তাদের ভাসমান বীজতলার নাম ধাপ বা বাইরা, আর ২০১৫-তে জাতিসংঘের Food and Agriculture Organization এগুলোকে সারা পৃথিবীর জন্য গুরুত্বপূর্ণ কৃষিপদ্ধতির তালিকায় যোগ করে।
The beds are made of a plant that most of the world considers a nuisance. The water hyacinth, with its pretty purple flowers, was brought to Bengal from South America towards the end of the nineteenth century. It doubles its mass in about two weeks, blocks canals, and takes light and oxygen from the fish below. By the nineteen thirties it had become such a plague that a law obliged every landowner to remove it. The farmers of the south found a better answer. They turned the enemy into soil. | বীজতলা তৈরি হয় এমন এক উদ্ভিদ দিয়ে যাকে পৃথিবীর বেশির ভাগ মানুষ আপদ ভাবে। সুন্দর বেগুনি ফুলের কচুরিপানা উনিশ শতকের শেষ দিকে দক্ষিণ আমেরিকা থেকে বাংলায় আনা হয়। প্রায় দুই সপ্তাহে দ্বিগুণ হয়, খাল আটকায়, আর নিচের মাছের আলো ও oxygen কেড়ে নেয়। ১৯৩০-এর দশকে এমন মহামারি হয় যে আইন করে প্রত্যেক জমির মালিককে এটা সরাতে বাধ্য করা হয়। দক্ষিণের কৃষকরা আরও ভালো উত্তর পেলেন। শত্রুকে মাটি বানিয়ে ফেললেন।
Work begins in June, when the water has risen and the plants have grown thick. Two or three men lay long bamboo poles across a dense patch of hyacinth and stand on them. They pull up the plants around them, pile them under their feet and tread them down, moving along the poles as the bed grows. After a few days it is strong enough to walk on. A finished bed is between one and two metres wide, so that it can be reached from both sides, and may be fifty metres long. It is left for ten days or more, until the upper layer has begun to rot, and is then covered with a thinner layer of softer water plants that have already turned into a dark mass. This is what the roots will feed on. No chemical fertiliser is needed. A good bed serves for a whole season, and farmers who need one for longer simply add fresh plants on top as the lower layers slowly sink. | কাজ শুরু জুনে, যখন পানি বেড়েছে আর কচুরিপানা ঘন হয়েছে। দু-তিনজন ঘন কচুরিপানার ওপর লম্বা বাঁশ বিছিয়ে তাতে দাঁড়ান। চারপাশের গাছ টেনে তুলে পায়ের নিচে জমান, মাড়িয়ে চাপেন, আর বীজতলা বড় হওয়ার সাথে সাথে বাঁশ ধরে এগোন। কয়েক দিনে হাঁটার মতো শক্ত হয়। শেষ হওয়া বীজতলা এক থেকে দুই মিটার চওড়া, যাতে দুপাশ থেকে নাগাল পাওয়া যায়, আর লম্বায় পঞ্চাশ মিটার হতে পারে। দশ দিন বা বেশি রেখে দেওয়া হয়, যতক্ষণ না ওপরের স্তর পচতে শুরু করে, তারপর আরও নরম জলজ উদ্ভিদের পাতলা স্তর দেওয়া হয়, যা আগেই কালচে হয়ে গেছে। শিকড় এখান থেকেই খাবার নেবে। রাসায়নিক সার লাগে না। ভালো বীজতলা পুরো এক মৌসুম চলে, আর বেশি দিন লাগলে নিচের স্তর ধীরে ধীরে ডোবার সাথে সাথে কৃষক ওপরে নতুন কচুরিপানা দেন।
Seeds would be washed away if they were simply thrown on such a surface. So the women of the village prepare them at home. They press each seed into a ball of wet plants the size of a fist, wrap it in the fibre of coconuts, and keep it in the shade until two small leaves appear. The balls are then taken out by boat and set into the bed in rows. Gourds, okra, beans, turmeric and ginger grow in this way, but many families earn more with young plants of pumpkin or tomato, which are sold by the thousand at floating markets to farmers on dry ground. | এমন জায়গায় শুধু ছিটিয়ে দিলে বীজ ভেসে যেত। তাই গ্রামের নারীরা বাড়িতে তৈরি করেন। মুঠোর সমান ভেজা উদ্ভিদের দলায় একটা করে বীজ চেপে ঢোকান, নারকেলের ছোবড়ায় মোড়ান, আর ছায়ায় রাখেন যতক্ষণ না দুটো ছোট পাতা বেরোয়। তারপর দলাগুলো নৌকায় নিয়ে সারি করে বীজতলায় বসানো হয়। লাউ, ঢেঁড়স, শিম, হলুদ আর আদা এভাবেই হয়, তবে অনেক পরিবার বেশি আয় করে কুমড়া বা টমেটোর চারা থেকে, যা ভাসমান বাজারে হাজারে হাজারে বিক্রি হয় ডাঙার কৃষকদের কাছে।
A bed rises and falls with the flood, which is its greatest advantage: a storm that would drown a field merely lifts the garden by a metre. When the water goes down in winter, the bed comes to rest on the ground. By now it has become excellent compost, and it is broken up and spread over the soil, where cabbages and potatoes will grow without much digging. Nothing is wasted. Researchers have found that a floating bed can give as much as ten times the harvest of the same area of ordinary land in that region. | বীজতলা বন্যার সাথে ওঠে-নামে, এটাই সবচেয়ে বড় সুবিধা: যে ঝড়ে মাঠ ডুবে যেত, তা বাগানটাকে শুধু এক মিটার তুলে দেয়। শীতে পানি নামলে বীজতলা মাটিতে বসে। ততদিনে এটা চমৎকার জৈব সার, ভেঙে মাটিতে ছড়িয়ে দেওয়া হয়, যেখানে বেশি খোঁড়া ছাড়াই বাঁধাকপি আর আলু হবে। কিছুই নষ্ট হয় না। গবেষকরা দেখেছেন, ওই অঞ্চলের সমান মাপের সাধারণ জমির চেয়ে ভাসমান বীজতলা দশ গুণ পর্যন্ত ফলন দিতে পারে।
As floods become longer in many parts of the country, the government and several aid organisations have begun to teach the method in districts where it was never known. It is no miracle, however. Beds are torn apart where the current is strong or boats with engines pass too close. Rats like them as much as people do. A bed also has to be made anew every year, which is heavy work in warm water full of leeches, and the young leave for the garment factories of Dhaka. And because so many farmers now want it, hyacinth, which used to be free, has to be bought, and its price has gone up every year. The gravest danger comes from the south. Salt water from the Bay of Bengal is pushing further up the rivers in the dry season, and the water hyacinth, which survives almost everything else, cannot live with salt. | দেশের অনেক জায়গায় বন্যা লম্বা হচ্ছে, তাই সরকার আর কয়েকটা সাহায্য সংস্থা এমন জেলায় পদ্ধতিটা শেখাতে শুরু করেছে যেখানে এটা কখনো ছিল না। তবে এটা জাদু নয়। যেখানে স্রোত জোরালো বা ইঞ্জিনের নৌকা কাছ দিয়ে যায়, সেখানে বীজতলা ছিঁড়ে যায়। ইঁদুরও মানুষের মতোই এগুলো পছন্দ করে। প্রতি বছর বীজতলা নতুন করে বানাতে হয়, জোঁকভরা গরম পানিতে কষ্টের কাজ, আর তরুণরা চলে যায় ঢাকার পোশাক কারখানায়। আর এত কৃষক এখন চায় বলে যে কচুরিপানা আগে মুফতে মিলত, তা কিনতে হয়, দামও প্রতি বছর বেড়েছে। সবচেয়ে বড় বিপদ আসে দক্ষিণ থেকে। শুকনো মৌসুমে বঙ্গোপসাগরের নোনা পানি নদী বেয়ে আরও ভেতরে ঢুকছে, আর কচুরিপানা, যা প্রায় সবকিছু সয়ে টিকে থাকে, লবণ সইতে পারে না।
`,
  [
    tfng(`
1 The floating gardens are found in every part of Bangladesh. | FALSE | teach the method in districts where it was never known | They belong to the south, and other districts are only now learning the method. | এগুলো দক্ষিণের, অন্য জেলা মাত্র শিখছে।
2 The water hyacinth first came from another continent. | TRUE | was brought to Bengal from South America towards the end of the nineteenth century | South America is another continent. | দক্ষিণ আমেরিকা আরেকটা মহাদেশ।
3 Landowners were once paid for removing the water hyacinth. | NOT GIVEN | a law obliged every landowner to remove it | They had to remove it. Nothing is said about payment. | সরাতে বাধ্য ছিলেন। টাকার কথা নেই।
4 The beds are narrow so that farmers can work on them without stepping on them. | TRUE | between one and two metres wide, so that it can be reached from both sides | They reach the plants from both sides. | দুপাশ থেকে নাগাল পান।
5 Young plants bring some families more money than vegetables. | TRUE | many families earn more with young plants of pumpkin or tomato | They sell them to farmers on dry ground. | ডাঙার কৃষকদের কাছে বিক্রি করেন।
6 The price of water hyacinth has fallen because it grows so quickly. | FALSE | its price has gone up every year | It has gone up, since many farmers want it. | বেড়েছে, কারণ অনেক কৃষক চান।
`),
    notes(
      "wordFromPassage",
      "The year of a floating bed",
      `
# June
Men stand on poles of {7} and press the plants together
The upper layer has to {8} before anything is planted
Seeds are kept in balls, which are wrapped in {9} from coconuts
The balls are brought to the bed by {10}
# Winter
The bed lies on the ground and is used as {11}
# Dangers
Strong currents, boats and {12}
{13} in the river water kills the hyacinth
`,
      `
7 | bamboo | lay long bamboo poles across a dense patch of hyacinth | "Bamboo poles" becomes "poles of bamboo". | "Bamboo poles" হয়েছে "poles of bamboo"।
8 | rot | until the upper layer has begun to rot | After has to comes the plain form: rot. | Has to-এর পরে মূল রূপ: rot।
9 | fibre;fiber | wrap it in the fibre of coconuts | Fibre in British, fiber in American English. Both are right. | British-এ fibre, American-এ fiber। দুটোই ঠিক।
10 | boat | The balls are then taken out by boat | By boat, without an article. | By boat, article ছাড়া।
11 | compost | By now it has become excellent compost | It is broken up and spread over the soil. | ভেঙে মাটিতে ছড়ানো হয়।
12 | rats | Rats like them as much as people do. | Plural: rats. | বহুবচন: rats।
13 | salt | the water hyacinth, which survives almost everything else, cannot live with salt | It comes from the Bay of Bengal. | আসে বঙ্গোপসাগর থেকে।
`,
    ),
  ],
);

const names = reading(
  2,
  "Why we forget names",
  `
A: You are introduced to a stranger at a wedding. He tells you that his name is Peter Lang, that he comes from Leeds and that he repairs violins. An hour later you could describe his beard, his town and his trade, and yet the one word that was meant for you to keep has gone. Hardly any weakness is so common or so embarrassing. In surveys about memory, people of every age put the forgetting of names at the top of the list of things that annoy them about their own minds. Politicians employ assistants who stand half a step behind them and whisper, and the rich of ancient Rome kept a slave for the same purpose. | বিয়েবাড়িতে এক অচেনা মানুষের সাথে পরিচয় হলো। বললেন নাম Peter Lang, বাড়ি Leeds, কাজ বেহালা সারানো। এক ঘণ্টা পরে তাঁর দাড়ি, শহর, পেশা সব বলতে পারবেন, অথচ যে একটা শব্দ আপনার মনে রাখার কথা ছিল সেটাই নেই। এত সাধারণ আর এত বিব্রতকর দুর্বলতা কমই আছে। স্মৃতি নিয়ে জরিপে সব বয়সের মানুষ নিজের মনের যে জিনিসে বিরক্ত হন, তার তালিকার মাথায় রাখেন নাম ভোলাকে। রাজনীতিবিদরা এমন সহকারী রাখেন যিনি আধা পা পেছনে দাঁড়িয়ে ফিসফিস করেন, আর প্রাচীন Rome-এর ধনীরা একই কাজে রাখতেন দাস।
B: The first person to study forgetting with any care had nobody to test but himself. In the eighteen eighties the German psychologist Hermann Ebbinghaus learned long lists of meaningless syllables, such as WID and ZOF, and noted after how many minutes, hours and days he could still repeat them. More than half had vanished within an hour. After that the loss slowed down, and what had survived for a month was fairly safe. He also noticed that a list stayed with him longer when he spread his practice over several days instead of doing it all at once, a discovery that many students still make only on the night before an examination. His curve has been confirmed many times since. It also contains a hint about names, for to a stranger the word Lang is not very different from ZOF. | ভোলা নিয়ে যত্ন করে প্রথম যিনি গবেষণা করেন, পরীক্ষার জন্য তাঁর নিজে ছাড়া কেউ ছিল না। ১৮৮০-এর দশকে জার্মান মনোবিজ্ঞানী Hermann Ebbinghaus WID বা ZOF-এর মতো অর্থহীন ধ্বনির লম্বা তালিকা মুখস্থ করেন, আর লিখে রাখেন কত মিনিট, ঘণ্টা, দিন পরে বলতে পারেন। এক ঘণ্টায় অর্ধেকের বেশি উধাও। তারপর হারানোর গতি কমে, আর এক মাস যা টিকেছে তা মোটামুটি নিরাপদ। তিনি আরও খেয়াল করেন, একবারে না করে কয়েক দিনে ভাগ করে অনুশীলন করলে তালিকা বেশি দিন থাকে, যে আবিষ্কার অনেক ছাত্র আজও করে পরীক্ষার আগের রাতে। তাঁর রেখাচিত্র এরপর বহুবার প্রমাণিত হয়েছে। এতে নাম নিয়ে একটা ইঙ্গিতও আছে, কারণ অচেনা মানুষের কাছে Lang শব্দটা ZOF থেকে খুব আলাদা নয়।
C: The hint was followed up a century later in Lancaster. Kathryn McWeeny and her colleagues showed people photographs of unknown faces, together with a name and a job for each of them. Some of the words could be either. One person was told that the man in the picture was a baker, another that he was called Mr Baker. It was the same face and the same word, and still the job was remembered far more often than the name. A baker brings a whole world with him: a white hat, an early morning, the smell of bread. Mr Baker brings nothing. He may be a dentist. | ইঙ্গিতটা নিয়ে এক শতক পরে কাজ হয় Lancaster-এ। Kathryn McWeeny ও তাঁর সহকর্মীরা মানুষকে অচেনা মুখের ছবি দেখান, প্রতিটার সাথে একটা নাম আর একটা পেশা। কিছু শব্দ দুটোই হতে পারে। একজনকে বলা হয় ছবির লোকটা baker, আরেকজনকে বলা হয় তাঁর নাম Mr Baker। একই মুখ, একই শব্দ, তবু নামের চেয়ে পেশাটা মনে থেকেছে অনেক বেশি। Baker সাথে করে পুরো একটা জগৎ আনে: সাদা টুপি, ভোরবেলা, রুটির গন্ধ। Mr Baker কিছুই আনেন না। তিনি dentist-ও হতে পারেন।
D: Names that we have known for years can play tricks on us, too. You see an actor on the screen and know his films, his wife and the first letter of his name, but the name itself will not come. Deborah Burke, an American psychologist, asked adults to write down every such moment in a diary. They happened about once a week to young people and twice as often to the old, and most of them concerned names. Her explanation is that the connection between a meaning and a sound grows weak when it is seldom used. An ordinary word has many paths leading to it. A name hangs by a single thread. The best cure, oddly enough, is to stop pulling at it. If you turn to something else, the name often arrives by itself, in the bath or at three in the morning. | বহু বছরের চেনা নামও আমাদের সাথে চালাকি করে। পর্দায় এক অভিনেতাকে দেখছেন, তাঁর film, স্ত্রী, নামের প্রথম অক্ষর সব জানেন, কিন্তু নামটা আসছে না। মার্কিন মনোবিজ্ঞানী Deborah Burke বড়দের এমন প্রতিটা মুহূর্ত ডায়েরিতে লিখতে বলেন। তরুণদের সপ্তাহে একবারের মতো হয়, বয়স্কদের দ্বিগুণ, আর বেশির ভাগই নাম নিয়ে। তাঁর ব্যাখ্যা: কম ব্যবহারে অর্থ আর ধ্বনির সংযোগ দুর্বল হয়ে যায়। সাধারণ শব্দে পৌঁছানোর অনেক পথ। নাম ঝুলে থাকে একটা মাত্র সুতায়। অদ্ভুত শোনালেও সেরা ওষুধ হলো টানাটানি বন্ধ করা। অন্য কিছুতে মন দিলে নামটা প্রায়ই নিজেই আসে, গোসলে বা রাত তিনটায়।
E: And then there is the mother who runs through the names of all her children, and sometimes that of the dog, before she reaches the right one. Samantha Deffler and two colleagues at Duke University questioned more than 1,700 people about such mistakes. They turned out to be anything but accidental. Brothers are called by the names of brothers, friends by the names of friends. How similar two people look makes hardly any difference. Our memory seems to keep those whom we love in one drawer, and in a hurry we take out the wrong one. It is a compliment, in a way, and it should be taken as one. The dog is often in that drawer. The cat, for some reason, never is. | তারপর সেই মা, যিনি ঠিক নামে পৌঁছানোর আগে সব সন্তানের নাম, কখনো কুকুরেরটাও, আউড়ে যান। Duke University-র Samantha Deffler আর দুই সহকর্মী এমন ভুল নিয়ে ১,৭০০-র বেশি মানুষকে প্রশ্ন করেন। দেখা গেল, ভুলগুলো মোটেই এলোমেলো নয়। ভাইকে ডাকা হয় ভাইয়ের নামে, বন্ধুকে বন্ধুর নামে। দুজন দেখতে কতটা এক রকম, তাতে প্রায় কিছু যায় আসে না। মনে হয় স্মৃতি আমাদের প্রিয় মানুষদের এক drawer-এ রাখে, আর তাড়াহুড়োয় ভুলটা বেরোয়। একভাবে এটা প্রশংসা, আর সেভাবেই নেওয়া উচিত। কুকুর প্রায়ই ওই drawer-এ থাকে। বিড়াল, কোনো কারণে, কখনোই না।
F: Can anything be done? The advice of the experts is disappointingly simple. Most names are not forgotten at all, because they were never learned: while the other person was speaking, we were thinking of what to say ourselves. So listen, and use the name at once in your answer. Then give it something to hold on to, the sillier the better. Let Mr Lang stand in front of you with a very long violin. Repeat the name silently after a minute, and again on the way home, (actors, who have to learn hundreds of lines, work in just this way), since each successful effort to remember strengthens the thread far more than hearing it once again would do. And if everything fails, ask. Nobody has ever been offended by a person who wished to know his name. | কিছু কি করা যায়? বিশেষজ্ঞদের পরামর্শ হতাশ করার মতো সহজ। বেশির ভাগ নাম আসলে ভোলা হয় না, কারণ শেখাই হয়নি: অন্যজন যখন বলছিলেন, আমরা ভাবছিলাম নিজে কী বলব। তাই শুনুন, আর উত্তরে সাথে সাথে নামটা ব্যবহার করুন। তারপর ধরার মতো কিছু দিন, যত হাস্যকর তত ভালো। Mr Lang আপনার সামনে দাঁড়িয়ে থাকুন খুব লম্বা এক বেহালা হাতে। এক মিনিট পরে মনে মনে নামটা বলুন, বাড়ি ফেরার পথে আবার, (অভিনেতারা, যাঁদের শত শত লাইন শিখতে হয়, ঠিক এভাবেই কাজ করেন), কারণ মনে করার প্রতিটা সফল চেষ্টা সুতাটাকে আরেকবার শোনার চেয়ে অনেক বেশি শক্ত করে। আর সব ব্যর্থ হলে জিজ্ঞেস করুন। নাম জানতে চেয়েছে বলে কেউ কখনো রাগ করেনি।
`,
  [
    headings(
      "F",
      `
One face, one word, two results
Mistakes that follow a pattern
Why some people never forget a face
Learning from a test with one person
Simple things that help
An everyday problem
How animals recognise each other
When a familiar word will not come
`,
      `
14 Paragraph A | vi | Hardly any weakness is so common or so embarrassing. | Common means that it happens every day. | Common মানে রোজ ঘটে।
15 Paragraph B | iv | had nobody to test but himself | The one person was Ebbinghaus. | একজন মানুষ, Ebbinghaus নিজেই।
16 Paragraph C | i | It was the same face and the same word, and still the job was remembered far more often than the name. | One word as a job and as a name: two results. | একই শব্দ পেশা আর নাম হিসেবে: দুই রকম ফল।
17 Paragraph D | viii | the first letter of his name, but the name itself will not come | The name has been known for years: it is familiar. | নামটা বহু বছরের চেনা।
18 Paragraph E | ii | They turned out to be anything but accidental. | Not accidental: they follow a pattern. | এলোমেলো নয়: একটা ধরন আছে।
19 Paragraph F | v | The advice of the experts is disappointingly simple. | The paragraph lists things that one can do. | Paragraph-এ করণীয়র তালিকা আছে।
`,
    ),
    features(
      ["Match each finding with the correct researcher.", "কোন তথ্যটা কোন গবেষকের?"],
      `
Hermann Ebbinghaus
Kathryn McWeeny
Deborah Burke
Samantha Deffler
`,
      `
20 Older people have a certain difficulty more often. | C | They happened about once a week to young people and twice as often to the old | Twice as often to the old. | বয়স্কদের দ্বিগুণ।
21 We lose most of what we have learned quickly, and the rest more slowly. | A | More than half had vanished within an hour. After that the loss slowed down | More than half went in the first hour. | প্রথম ঘণ্টায় অর্ধেকের বেশি যায়।
22 People who are close to us are stored together in our memory. | D | Our memory seems to keep those whom we love in one drawer | "In one drawer" means together. | "In one drawer" মানে একসাথে।
23 A word is easier to remember when it has a meaning for us. | B | A baker brings a whole world with him | The job has a meaning, the name has none. | পেশাটার অর্থ আছে, নামটার নেই।
`,
    ),
    summary(
      "wordFromPassage",
      "How to keep a name",
      `
Often we do not learn a name, because we are busy with our own words. It is a good idea to {24} carefully, and to say the name when we reply. A silly picture gives it something to hold on to. Remembering a name makes the {25} stronger than hearing it a second time. If nothing works, it is best to {26}.
`,
      `
24 | listen | So listen, and use the name at once in your answer. | "In your answer" becomes "when we reply". | "In your answer" হয়েছে "when we reply"।
25 | thread | each successful effort to remember strengthens the thread | The thread stands for the connection to the name. | Thread মানে নামের সাথে সংযোগ।
26 | ask | And if everything fails, ask. | "If everything fails" becomes "if nothing works". | "If everything fails" হয়েছে "if nothing works"।
`,
    ),
  ],
);

const repair = reading(
  3,
  "The screw that nobody can turn",
  `
My coffee machine died last winter. It was three years old, and the fault, as I learned from a film on the internet, was a rubber ring that costs less than a cup of coffee. I had the ring. What I did not have was a way in, because the machine was closed with five-sided screws for which no shop in my town could sell me a tool. The manufacturer's advice was friendly and brief. I should treat myself to a new one. | গত শীতে আমার কফি machine মারা গেল। বয়স তিন বছর, আর internet-এর এক film দেখে জানলাম, দোষটা একটা রাবারের আংটির, যার দাম এক কাপ কফির চেয়ে কম। আংটিটা আমার ছিল। যা ছিল না তা হলো ভেতরে ঢোকার উপায়, কারণ machine-টা পাঁচকোনা screw দিয়ে বন্ধ, যার যন্ত্র আমার শহরের কোনো দোকানে নেই। নির্মাতার পরামর্শ ছিল বন্ধুসুলভ আর ছোট। নিজেকে নতুন একটা উপহার দিন।
There is nothing new in goods that are made to fail. In 1924 the leading producers of light bulbs met in Geneva and agreed that no bulb should burn for longer than a thousand hours, although many already lasted for twice that time. Whoever made a better one had to pay a fine. What has changed is the method. Today nobody needs to weaken a product. It is enough to lock it. Batteries are glued in, parts are refused if they do not carry the right electronic signature, and the repair manual, which once came in the box, is described as a trade secret. | নষ্ট হওয়ার জন্য বানানো জিনিস নতুন কিছু নয়। ১৯২৪-এ বাতির প্রধান নির্মাতারা Geneva-য় বসে ঠিক করেন, কোনো বাতি এক হাজার ঘণ্টার বেশি জ্বলবে না, যদিও অনেকগুলো তখনই দ্বিগুণ টিকত। যে ভালোটা বানাত তাকে জরিমানা দিতে হতো। বদলেছে শুধু পদ্ধতি। আজ কাউকে পণ্য দুর্বল করতে হয় না। তালা দিলেই চলে। Battery আঠা দিয়ে লাগানো, ঠিক electronic স্বাক্ষর না থাকলে যন্ত্রাংশ নেয় না, আর যে সারানোর বই একসময় বাক্সেই থাকত, তাকে এখন বলা হয় ব্যবসার গোপন তথ্য।
The best known victims are not owners of coffee machines but farmers. A modern tractor is a computer on large wheels. When it stops in the middle of the harvest, its owner may have all the skill and all the spare parts in the world, and still have to wait two days for a man with a laptop who is allowed to tell the machine that it has been mended. Some farmers in the American Midwest have begun to buy tractors from the nineteen seventies at auctions, and pay surprisingly high prices for them. They are not sentimental. They simply want something that obeys them. Others have learned to break the electronic lock with programs written by strangers in Eastern Europe, and become, in order to bring in their own wheat, a sort of criminal. | সবচেয়ে পরিচিত ভুক্তভোগী কফি machine-এর মালিক নয়, কৃষক। আধুনিক tractor হলো বড় চাকার ওপর computer। ফসল তোলার মাঝখানে থেমে গেলে মালিকের হাতে দুনিয়ার সব দক্ষতা আর যন্ত্রাংশ থাকলেও দুদিন অপেক্ষা করতে হয় laptop হাতে এমন একজনের জন্য, যার machine-কে জানানোর অনুমতি আছে যে তাকে সারানো হয়েছে। America-র Midwest-এর কিছু কৃষক নিলামে সত্তরের দশকের tractor কিনতে শুরু করেছেন, আশ্চর্য রকম বেশি দামে। তাঁরা আবেগপ্রবণ নন। শুধু এমন কিছু চান যা কথা শোনে। অন্যরা পূর্ব Europe-এর অচেনা মানুষের লেখা program দিয়ে electronic তালা ভাঙতে শিখেছেন, আর নিজের গম ঘরে তুলতে গিয়ে একরকমের অপরাধী হয়ে গেছেন।
The makers have their reasons, and not all of them are bad ones. A telephone that keeps out water is hard to open for the same reason that it keeps out water. An amateur who pierces a battery may set his kitchen on fire. And it is true that many of us, if we are honest, do not want to repair things at all: we have been waiting for the old one to break, so that we may buy the new one with a clear conscience. A law cannot give people patience or love for what they own. | নির্মাতাদেরও যুক্তি আছে, আর সবগুলো খারাপ নয়। যে phone-এ পানি ঢোকে না তা খোলাও কঠিন, একই কারণে। আনাড়ি কেউ battery ফুটো করলে রান্নাঘরে আগুন লাগতে পারে। আর সত্যি বলতে, আমাদের অনেকে জিনিস সারাতেই চাই না: অপেক্ষা করি কবে পুরোনোটা ভাঙবে, যাতে পরিষ্কার বিবেকে নতুনটা কিনতে পারি। আইন মানুষকে ধৈর্য বা নিজের জিনিসের প্রতি ভালোবাসা দিতে পারে না।
But it can give them a choice. Since 2021, shops in France have had to show a mark from nought to ten beside every washing machine, telephone and laptop, which tells the customer how easily it can be mended. Nobody is forced to do anything, and yet several firms have quietly improved their products, because a three looks bad beside a competitor's eight. The European Union has gone further and obliges the makers of certain machines to supply spare parts for seven to ten years. I am told that this will make everything more expensive. It may do so. A chair that lasts for thirty years also costs more than one that lasts for three, and it is by far the cheaper chair. | কিন্তু বেছে নেওয়ার সুযোগ দিতে পারে। ২০২১ থেকে France-এর দোকানকে প্রতিটা washing machine, phone আর laptop-এর পাশে শূন্য থেকে দশের একটা নম্বর দেখাতে হয়, যা বলে কত সহজে সারানো যায়। কাউকে কিছু করতে বাধ্য করা হয় না, তবু কয়েকটা firm চুপচাপ পণ্য ভালো করেছে, কারণ প্রতিযোগীর আটের পাশে তিন খারাপ দেখায়। European Union আরও এগিয়ে কিছু যন্ত্রের নির্মাতাকে সাত থেকে দশ বছর যন্ত্রাংশ দিতে বাধ্য করে। আমাকে বলা হয়, এতে সবকিছুর দাম বাড়বে। হতে পারে। যে চেয়ার ত্রিশ বছর টেকে তার দামও তিন বছর টেকা চেয়ারের চেয়ে বেশি, অথচ সেটাই অনেক সস্তা চেয়ার।
There is a further loss that does not appear in any account. People who mend things understand them. My father was no engineer, but he knew what went on behind the doors of his house, from the bell to the boiler, and the knowledge made him calm. I press buttons, and hope. When every object around us is a closed box, we slowly become guests in our own homes, polite, helpless, and always ready to pay. | আরও একটা ক্ষতি আছে যা কোনো হিসাবে আসে না। যারা জিনিস সারায় তারা সেগুলো বোঝে। আমার বাবা প্রকৌশলী ছিলেন না, কিন্তু নিজের বাড়ির দরজার পেছনে কী হয় জানতেন, ঘণ্টা থেকে boiler পর্যন্ত, আর সেই জানা তাঁকে শান্ত রাখত। আমি button টিপি, আর আশা করি। চারপাশের প্রতিটা জিনিস যখন বন্ধ বাক্স, তখন ধীরে ধীরে নিজের বাড়িতেই অতিথি হয়ে যাই, ভদ্র, অসহায়, আর সবসময় টাকা দিতে তৈরি।
By the way, the coffee machine works again. A watchmaker two streets away looked at the screws, laughed, and made me a key out of a nail. It took him ten minutes. He would not take any money, but he asked for a coffee. | ও হ্যাঁ, কফি machine আবার চলছে। দুই রাস্তা পরের এক ঘড়ি-মিস্ত্রি screw দেখে হাসলেন, আর একটা পেরেক থেকে চাবি বানিয়ে দিলেন। দশ মিনিট লাগল। টাকা নিলেন না, কিন্তু এক কাপ কফি চাইলেন।
`,
  [
    mcq(`
27 Why could the writer not repair the coffee machine at first? / The right part was too expensive. / The machine could not be opened. / The instructions on the internet were wrong. / The fault was hard to find. | B | the machine was closed with five-sided screws for which no shop in my town could sell me a tool | The writer had the part, but no way in. | যন্ত্রাংশ ছিল, ঢোকার উপায় ছিল না।
28 What does the writer say about the makers of light bulbs in 1924? / They wanted to save electricity. / They could not build a bulb that lasted longer. / They punished those who made bulbs last. / They kept their meeting secret. | C | Whoever made a better one had to pay a fine. | A fine is a punishment. | জরিমানা একটা শাস্তি।
29 Why do some farmers buy old tractors? / They are cheap. / They remind them of their youth. / They are stronger than new ones. / They can be repaired without permission. | D | They simply want something that obeys them. | A modern tractor waits for a man who is allowed to start it again. | আধুনিক tractor অপেক্ষা করে অনুমতিওয়ালা একজনের জন্য।
30 The writer mentions the two chairs to show that / a higher price can be worth paying. / furniture has become worse. / most people prefer cheap goods. / wood is better than metal. | A | A chair that lasts for thirty years also costs more than one that lasts for three, and it is by far the cheaper chair. | It costs more at first, but lasts ten times longer. | প্রথমে দাম বেশি, কিন্তু দশ গুণ টেকে।
`),
    ynng(`
31 All the arguments of the makers are weak. | NO | The makers have their reasons, and not all of them are bad ones. | Not all of them are bad: some are good. | সবগুলো খারাপ নয়: কিছু ভালো।
32 Some people are pleased when an old thing breaks. | YES | we have been waiting for the old one to break | Then they can buy a new one without feeling bad. | তখন মন খারাপ না করে নতুন কেনা যায়।
33 The French mark has had an effect on some firms. | YES | several firms have quietly improved their products | A low number looks bad beside a high one. | বেশি নম্বরের পাশে কম নম্বর খারাপ দেখায়।
34 Other countries should copy the French mark. | NOT GIVEN | shops in France have had to show a mark from nought to ten | The writer likes the mark, but does not say what other countries should do. | লেখকের নম্বরটা ভালো লাগে, কিন্তু অন্য দেশের কী করা উচিত বলেননি।
35 Repairing things is only a question of money. | NO | There is a further loss that does not appear in any account. | People who mend things also understand them, and that makes them calm. | যারা সারায় তারা জিনিস বোঝেও, আর তাতে শান্ত থাকে।
`),
    endings(
      `
have to be available for several years.
may cause an accident.
was given something to drink.
are no longer given to the buyer.
had to be imported from abroad.
felt at home with the things around him.
are checked once a year.
`,
      `
36 Instructions for repairs | D | the repair manual, which once came in the box, is described as a trade secret | It once came in the box, so now it does not. | একসময় বাক্সে থাকত, মানে এখন থাকে না।
37 Somebody without experience | B | An amateur who pierces a battery may set his kitchen on fire. | An amateur is somebody without training. | Amateur মানে অনভিজ্ঞ কেউ।
38 For some machines, spare parts | A | obliges the makers of certain machines to supply spare parts for seven to ten years | Seven to ten years are several years. | সাত থেকে দশ বছর মানে কয়েক বছর।
39 The writer's father | F | the knowledge made him calm | He knew how everything in his house worked. | বাড়ির সবকিছু কীভাবে চলে জানতেন।
40 The watchmaker | C | He would not take any money, but he asked for a coffee. | He asked for a coffee, and the machine was working again. | কফি চেয়েছিলেন, আর machine তখন চলছে।
`,
    ),
  ],
);

export const reading4: ReadingSection[] = [gardens, names, repair];

export const general4: ReadingSection[] = [
  reading(
    1,
    "Out and about",
    `
[[Where to eat in Port Ellis]] Six places that our readers like. | আমাদের পাঠকদের পছন্দের ছয়টা জায়গা।
A: The Blue Boat. Fish that was still swimming this morning, grilled in front of you. There are only nine tables and you cannot reserve one, so come before seven or be ready to wait. Cash only. Closed on Mondays. | আজ সকালেও সাঁতার কাটছিল এমন মাছ, আপনার সামনেই grill করা। মাত্র নয়টা table, আগে থেকে রাখা যায় না, তাই সাতটার আগে আসুন, নয়তো অপেক্ষার জন্য তৈরি থাকুন। শুধু নগদ টাকা। সোমবার বন্ধ।
B: Nonna's. Three generations of one family cook the pasta of southern Italy. On Sundays there is a long lunch at one big table, and by the end of it you will know everybody. Children under six eat free of charge. | এক পরিবারের তিন প্রজন্ম দক্ষিণ Italy-র pasta রাঁধে। রবিবারে বড় এক table-এ লম্বা দুপুরের খাবার, শেষ হতে হতে সবাইকে চিনে যাবেন। ছয় বছরের কম বয়সীদের খাবার বিনা পয়সায়।
C: The Green Room. No meat, no fish and no compromise. Everything comes from farms within twenty miles, and the menu changes with the weather. Ask for the tomato soup in August. Live music on Fridays. | মাংস নেই, মাছ নেই, আপসও নেই। সবকিছু আসে বিশ মাইলের ভেতরের খামার থেকে, আর menu বদলায় আবহাওয়ার সাথে। আগস্টে টমেটো soup চাইবেন। শুক্রবারে সরাসরি গান।
D: Station Café. Breakfast from half past five, for those who have to catch the early train, and for those who have not been to bed. The eggs are good, the coffee is strong and the bill is small. | ভোর সাড়ে পাঁচটা থেকে নাশতা, যাদের ভোরের train ধরতে হবে আর যারা ঘুমাতেই যায়নি তাদের জন্য। ডিম ভালো, কফি কড়া, বিল ছোট।
E: Spice Market. Dishes from Dhaka to Bangkok. Little peppers on the menu show how hot each of them is, and the cook takes this seriously, so begin with one pepper. They also deliver to your door until eleven at night. | ঢাকা থেকে Bangkok পর্যন্ত খাবার। Menu-তে ছোট মরিচ দেখায় কোনটা কত ঝাল, আর রাঁধুনি এটাকে গুরুত্ব দেন, তাই এক মরিচ দিয়ে শুরু করুন। রাত এগারোটা পর্যন্ত বাসায়ও পৌঁছে দেয়।
F: The Lighthouse. You come for the view from the top floor, and you pay for it. Book at least two weeks ahead for a table at the window. Jackets are expected, trainers are not. Perfect for a proposal of marriage, as eleven couples proved last year. | আসবেন সবচেয়ে ওপরের তলার দৃশ্যের জন্য, দামও দেবেন তার। জানালার পাশের table-এর জন্য কমপক্ষে দুই সপ্তাহ আগে booking করুন। Jacket আশা করা হয়, trainer নয়। বিয়ের প্রস্তাবের জন্য দারুণ, গত বছর এগারোটা জুটি তার প্রমাণ।
[[Ellis Bus: lost property]] Have you left something on one of our buses? Drivers hand in everything that they find at the end of the day, so please do not ring before the following morning. Most things reach our office at the bus station by ten o'clock. | আমাদের bus-এ কিছু ফেলে গেছেন? চালকরা যা পান দিনের শেষে সব জমা দেন, তাই পরদিন সকালের আগে ফোন করবেন না। বেশির ভাগ জিনিস দশটার মধ্যে bus station-এর অফিসে পৌঁছায়।
You can also report a loss on our website at any time. Describe the object as exactly as you can, and tell us the number of the bus and the time of your journey. We will send you a message if something similar is found, whether or not it turns out to be yours. | যেকোনো সময় website-এও হারানোর খবর দিতে পারেন। জিনিসটার যত নিখুঁত পারেন বর্ণনা দিন, আর bus-এর নম্বর ও যাত্রার সময় জানান। কাছাকাছি কিছু পাওয়া গেলে বার্তা পাঠাব, সেটা আপনার হোক বা না হোক।
When you collect your property, please bring something with your name and photograph on it. There is a charge of £3, which goes to the children's hospital. We do not send things by post, but a friend may come for you if you give him a letter with your signature. | জিনিস নিতে এলে নাম আর ছবি আছে এমন কিছু আনবেন। £3 লাগে, যা শিশু হাসপাতালে যায়। ডাকে জিনিস পাঠাই না, তবে আপনার সই করা চিঠি দিলে বন্ধু এসে নিয়ে যেতে পারে।
We keep most things for two months. Food is thrown away on the same day, and wet clothes after a week. Bank cards are destroyed at once, so tell your bank as soon as you notice that yours is missing. Whatever nobody has asked for after two months is given to charity shops in the town. Last year this included forty-one umbrellas, two violins and a wedding dress. | বেশির ভাগ জিনিস দুই মাস রাখি। খাবার সেদিনই ফেলে দেওয়া হয়, ভেজা কাপড় এক সপ্তাহ পরে। Bank card সাথে সাথে নষ্ট করা হয়, তাই হারিয়েছে টের পেলেই bank-কে জানান। দুই মাসেও কেউ না চাইলে শহরের দাতব্য দোকানে দিয়ে দিই। গত বছর তাতে ছিল একচল্লিশটা ছাতা, দুটো বেহালা আর একটা বিয়ের পোশাক।
`,
    [
      whichText(
        ["Look at the six places to eat, A to F. Which place would you choose for the following reasons?", "খাওয়ার ছয়টা জায়গা দেখুন, A থেকে F। নিচের কারণে কোনটা বাছবেন?"],
        "F",
        `
1 You would like to meet new people. | B | by the end of it you will know everybody | Everybody sits at one big table. | সবাই বড় এক table-এ বসে।
2 You want to eat at home. | E | They also deliver to your door until eleven at night. | To your door: they bring the food to you. | দরজায় পৌঁছে দেয়।
3 You have to leave the town very early. | D | for those who have to catch the early train | Breakfast begins at half past five. | নাশতা শুরু সাড়ে পাঁচটায়।
4 You want to celebrate something special and do not mind the price. | F | You come for the view from the top floor, and you pay for it. | "You pay for it" means that it is expensive. | "You pay for it" মানে দাম বেশি।
5 You want to hear music while you eat. | C | Live music on Fridays. | Every Friday there are musicians. | প্রতি শুক্রবার গান হয়।
6 You are going out with a small child and want to save money. | B | Children under six eat free of charge. | Free of charge means that you pay nothing for them. | Free of charge মানে টাকা লাগে না।
7 You have cash with you, but you have not booked. | A | There are only nine tables and you cannot reserve one | Nobody can book there, and they take only cash. | ওখানে কেউ booking করতে পারে না, আর নেয় শুধু নগদ।
`,
      ),
      tfng(`
8 The office asks people to telephone as soon as they have lost something. | FALSE | please do not ring before the following morning | Not before the next morning. | পরদিন সকালের আগে নয়।
9 You may receive a message about something that does not belong to you. | TRUE | if something similar is found, whether or not it turns out to be yours | Whether or not it is yours. | আপনার হোক বা না হোক।
10 The bus company keeps the money that people pay for their things. | FALSE | There is a charge of £3, which goes to the children's hospital. | The hospital gets the money. | টাকাটা হাসপাতাল পায়।
11 Somebody else can collect your property for you. | TRUE | a friend may come for you if you give him a letter with your signature | With a letter that you have signed. | আপনার সই করা চিঠি নিয়ে।
12 Wet clothes are washed before they are returned. | NOT GIVEN | Food is thrown away on the same day, and wet clothes after a week. | They are thrown away after a week. Washing is not mentioned. | এক সপ্তাহ পরে ফেলে দেওয়া হয়। ধোয়ার কথা নেই।
13 Bank cards are sent back to the bank. | FALSE | Bank cards are destroyed at once | They are destroyed, not sent. | নষ্ট করা হয়, পাঠানো হয় না।
14 More umbrellas were lost last year than in the year before. | NOT GIVEN | Last year this included forty-one umbrellas, two violins and a wedding dress. | There is no number for the year before. | আগের বছরের সংখ্যা নেই।
`),
    ],
  ),
  reading(
    2,
    "Jobs and safety",
    `
[[Wanted: weekend assistant at Marlow Garden Centre]] We are a family business on the edge of the town, with thirty thousand plants, a café and eleven members of staff. From March to October we need somebody to help us on Saturdays and Sundays, from eight to five, with an hour for lunch. | আমরা শহরের প্রান্তে এক পারিবারিক ব্যবসা, ত্রিশ হাজার গাছ, একটা café আর এগারোজন কর্মী। মার্চ থেকে অক্টোবর শনি ও রবিবার আটটা থেকে পাঁচটা সাহায্যের জন্য একজন দরকার, মাঝে দুপুরের খাবারের এক ঘণ্টা।
You will water the plants, unload the lorries and carry heavy bags to the cars of our customers. You should therefore be fit, and you should not mind the rain. Experience is welcome but not necessary. What matters to us is that you like talking to people, because most of them arrive with a question. | গাছে পানি দেবেন, লরি থেকে মাল নামাবেন, আর ভারী বস্তা ক্রেতার গাড়িতে তুলবেন। তাই শরীর ভালো থাকা চাই, বৃষ্টিতে আপত্তি থাকা চলবে না। অভিজ্ঞতা থাকলে ভালো, না থাকলেও চলে। আমাদের কাছে জরুরি হলো মানুষের সাথে কথা বলতে ভালোবাসা, কারণ বেশির ভাগই আসে একটা প্রশ্ন নিয়ে।
We pay £12.60 an hour, and you may buy everything in the shop at a discount of twenty per cent. Boots, gloves and a waterproof jacket are provided. Those who do well are often offered a full-time job in the following spring; our manager, Lucy, began in exactly this way. | ঘণ্টায় £12.60 দিই, আর দোকানের সবকিছু বিশ শতাংশ ছাড়ে কিনতে পারবেন। Boot, দস্তানা আর বৃষ্টির jacket দেওয়া হয়। যারা ভালো করে, পরের বসন্তে প্রায়ই স্থায়ী কাজের প্রস্তাব পায়; আমাদের manager Lucy ঠিক এভাবেই শুরু করেছিলেন।
To apply, please write us a short letter by 10 February. Tell us why you would like to work with plants, and give us the telephone number of somebody who knows you well, such as a teacher or a former employer. If you are under eighteen, one of your parents should sign the letter as well. We do not need a photograph. Interviews will take place on the last Saturday of the month, and will include an hour of practical work, so come in old clothes. | আবেদনের জন্য ১০ ফেব্রুয়ারির মধ্যে ছোট একটা চিঠি লিখুন। কেন গাছ নিয়ে কাজ করতে চান বলুন, আর ভালো চেনে এমন কারও phone নম্বর দিন, যেমন শিক্ষক বা আগের চাকরিদাতা। বয়স আঠারোর কম হলে বাবা বা মায়ের সইও লাগবে। ছবি লাগবে না। সাক্ষাৎকার মাসের শেষ শনিবার, এক ঘণ্টা হাতেকলমে কাজসহ, তাই পুরোনো কাপড় পরে আসবেন।
[[If there is a fire: instructions for all staff]] If you discover a fire, break the glass of the nearest alarm and shout. Do not go and look for your manager first. You will find an alarm beside every staircase. Only then, and only if the fire is no bigger than a waste-paper basket, may you try to put it out with one of the red extinguishers. Never use water on a machine that is connected to electricity. | আগুন দেখলে সবচেয়ে কাছের alarm-এর কাচ ভাঙুন আর চিৎকার করুন। আগে manager-কে খুঁজতে যাবেন না। প্রতিটা সিঁড়ির পাশে alarm আছে। তারপর, আর আগুন ময়লার ঝুড়ির চেয়ে বড় না হলে তবেই, লাল extinguisher দিয়ে নেভানোর চেষ্টা করতে পারেন। বিদ্যুতের সাথে যুক্ত যন্ত্রে কখনো পানি দেবেন না।
When you hear the alarm, leave at once. Close the windows and doors behind you, but do not lock them. Leave your coat and your bag where they are. Use the stairs, never the lift, which may stop between two floors. Help visitors and colleagues who cannot walk well; there is a special chair on each floor for bringing them down. | Alarm শুনলে সাথে সাথে বেরিয়ে যান। পেছনের জানালা-দরজা বন্ধ করুন, তালা দেবেন না। কোট আর ব্যাগ যেখানে আছে থাক। সিঁড়ি ব্যবহার করুন, কখনো lift নয়, ওটা দুই তলার মাঝে থেমে যেতে পারে। যেসব অতিথি বা সহকর্মী ভালো হাঁটতে পারেন না তাঁদের সাহায্য করুন; নামানোর জন্য প্রতি তলায় বিশেষ চেয়ার আছে।
Go to the meeting point in the car park, beside the old oak, and stay there until your name has been called. If you drive away without telling anybody, a firefighter may risk his life looking for you. Nobody may go back into the building before the officer in charge has given permission, even if the alarm has stopped. | গাড়ি রাখার জায়গায় পুরোনো oak গাছের পাশে মিলনস্থলে যান, আর নাম ডাকা পর্যন্ত থাকুন। কাউকে না বলে গাড়ি নিয়ে চলে গেলে আপনাকে খুঁজতে গিয়ে কোনো দমকলকর্মী জীবনের ঝুঁকি নিতে পারেন। দায়িত্বে থাকা অফিসার অনুমতি না দেওয়া পর্যন্ত কেউ building-এ ফিরবেন না, alarm থামলেও না।
The alarm is tested every Wednesday at ten in the morning, for less than a minute. Twice a year we practise leaving the building, and we do not tell you the date. New members of staff are shown the nearest exits on their first day. Please learn two different ways out, since one of them may be full of smoke. | প্রতি বুধবার সকাল দশটায় alarm পরীক্ষা হয়, এক মিনিটের কম। বছরে দুবার building ছাড়ার মহড়া হয়, তারিখ বলি না। নতুন কর্মীদের প্রথম দিনেই কাছের বেরোনোর পথ দেখানো হয়। দুটো আলাদা পথ শিখে রাখুন, কারণ একটা ধোঁয়ায় ভরা থাকতে পারে।
`,
    [
      notes(
        "wordFromPassage",
        "Marlow Garden Centre: weekend job",
        `
Work: give plants {15}, empty lorries, carry bags
Most important: enjoy speaking to {16}
Things in the shop are cheaper: a {17} of twenty per cent
The company gives you {18}, gloves and a jacket
How to apply: write a {19}
Wear old {20} to the interview
`,
        `
15 | water | You will water the plants | Here water is a verb, in the notes it is a noun. | এখানে water হলো verb, notes-এ noun।
16 | people | What matters to us is that you like talking to people | "What matters" shows the most important point. | "What matters" বোঝায় কোনটা সবচেয়ে জরুরি।
17 | discount | at a discount of twenty per cent | Discount: a lower price. | Discount মানে ছাড়।
18 | boots | Boots, gloves and a waterproof jacket are provided. | Provided: the company gives them. | Provided মানে company দেয়।
19 | letter | please write us a short letter by 10 February | A photograph is not needed. | ছবি লাগবে না।
20 | clothes | an hour of practical work, so come in old clothes | You will work with your hands. | হাতেকলমে কাজ করতে হবে।
`,
      ),
      sentences(
        "wordFromPassage",
        `
The first thing to do is to break the {21} of an alarm.
Water must not be used near {22}.
Close the windows and doors, but do not {23} them.
People who have difficulty walking can be brought down in a special {24}.
Everybody meets beside a {25} in the car park.
An officer has to give {26} before anyone goes back.
One of the exits may be blocked by {27}.
`,
        `
21 | glass | break the glass of the nearest alarm and shout | Before you look for a manager. | Manager খোঁজার আগে।
22 | electricity | Never use water on a machine that is connected to electricity. | It could kill you. | এতে মৃত্যু হতে পারে।
23 | lock | Close the windows and doors behind you, but do not lock them. | The firefighters have to be able to get in. | দমকলকর্মীদের ঢুকতে পারতে হবে।
24 | chair | there is a special chair on each floor for bringing them down | One on each floor. | প্রতি তলায় একটা।
25 | oak | in the car park, beside the old oak | An oak is a kind of tree. | Oak এক ধরনের গাছ।
26 | permission | before the officer in charge has given permission | Even if the alarm has stopped. | Alarm থামলেও।
27 | smoke | one of them may be full of smoke | That is why you should know two ways out. | তাই দুটো পথ জানা দরকার।
`,
      ),
    ],
  ),
  moved(names, 3, 14),
];
