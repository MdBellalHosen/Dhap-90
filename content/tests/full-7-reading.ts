import type { ReadingSection } from "@/features/tests/types";

import { headings, mcq, reading, summary, table, tfng, two, wordBank, ynng } from "./write";

/* Full Test 7, Reading (Academic). */

const jute = reading(
  1,
  "The golden fibre",
  `
Along the rivers of Bengal, where the land is flooded for a part of every year, grows a plant that can stand in water up to its neck. Jute shoots up to three or four metres within four months, needs hardly any fertiliser and leaves the soil better than it found it. For centuries its only importance was local. Poor families wove its fibre into mats, ropes and a rough cloth for everyday clothes, and nobody outside the region took any notice. | বাংলার নদীর ধারে, যেখানে বছরের একটা সময় জমি ডুবে থাকে, এমন এক গাছ জন্মায় যা গলা পর্যন্ত পানিতে দাঁড়িয়ে থাকতে পারে। পাট চার মাসে তিন-চার মিটার লম্বা হয়, সার প্রায় লাগে না, আর মাটিকে আগের চেয়ে ভালো রেখে যায়। বহু শতক এর গুরুত্ব ছিল শুধু স্থানীয়। গরিব পরিবার এর আঁশ দিয়ে মাদুর, দড়ি আর রোজ পরার মোটা কাপড় বুনত, অঞ্চলের বাইরে কেউ খেয়াল করেনি।
Its fortune changed in a cold town on the east coast of Scotland. The mills of Dundee made sails and sacks from flax, which they bought in Russia. In the eighteen twenties the East India Company sent them some bales of jute to try. The fibre was so stiff and dry that it broke in the machines. The solution came from another trade altogether. Dundee was also a whaling port, and somebody discovered that jute became soft when it was treated with a mixture of water and whale oil. By 1835 pure jute yarn was being sold, and when the Crimean War cut off the supply of Russian flax in the eighteen fifties, the whole town went over to the new material. | ভাগ্য বদলায় Scotland-এর পূর্ব উপকূলের এক ঠান্ডা শহরে। Dundee-র কলগুলো flax দিয়ে পাল আর বস্তা বানাত, যা কিনত Russia থেকে। আঠারোশো বিশের দশকে East India Company পরীক্ষার জন্য কয়েক গাঁট পাট পাঠায়। আঁশ এত শক্ত আর শুকনো যে যন্ত্রে ভেঙে যেত। সমাধান আসে একেবারে অন্য এক ব্যবসা থেকে। Dundee ছিল তিমি শিকারেরও বন্দর, আর কেউ একজন আবিষ্কার করেন, পানি আর তিমির তেলের মিশ্রণ দিলে পাট নরম হয়। ১৮৩৫-এর মধ্যে খাঁটি পাটের সুতা বিক্রি হচ্ছিল, আর আঠারোশো পঞ্চাশের দশকে Crimea-র যুদ্ধে Russia-র flax আসা বন্ধ হলে পুরো শহর নতুন জিনিসে চলে যায়।
The timing could not have been better. World trade was growing, and almost everything that was traded travelled in a sack: coffee from Brazil, wool from Australia, wheat from the American plains. At the height of the boom some fifty thousand people, half of all those in work in the town, were employed in the jute mills. Most of them were women, who were cheaper than men. The noise of the machines was so great that the workers developed a language of signs, and many were deaf by the age of thirty. The owners, meanwhile, built themselves castles by the sea. | সময়টা এর চেয়ে ভালো হতে পারত না। বিশ্ববাণিজ্য বাড়ছিল, আর প্রায় সব পণ্যই যেত বস্তায়: Brazil-এর কফি, Australia-র পশম, America-র সমতলের গম। রমরমার চূড়ায় পঞ্চাশ হাজারের মতো মানুষ, শহরের কর্মজীবীদের অর্ধেক, পাটকলে কাজ করত। বেশির ভাগ নারী, কারণ পুরুষের চেয়ে সস্তা। যন্ত্রের শব্দ এত বেশি ছিল যে শ্রমিকরা ইশারার ভাষা তৈরি করে নেয়, আর অনেকে ত্রিশেই বধির। মালিকরা ততদিনে সাগরপাড়ে নিজেদের জন্য দুর্গ বানিয়েছেন।
It did not last. In 1855 a mill was opened on the Hooghly near Calcutta, with machines brought from Dundee. It had the raw material at its door and paid its workers a fraction of Scottish wages, and by 1900 Bengal produced more jute goods than Dundee. Many of the managers were men from Dundee who taught their trade to the competition. During the First World War a billion sandbags were sent from Calcutta to the front. In the fields of eastern Bengal, which grew four fifths of the world's jute, the plant had become the crop that paid the rent. People called it the golden fibre, as much for the money as for its colour. | তা টেকেনি। ১৮৫৫ সালে Calcutta-র কাছে হুগলির পাড়ে একটা কল খোলে, যন্ত্র আসে Dundee থেকেই। কাঁচামাল দরজার কাছে, মজুরি Scotland-এর ভগ্নাংশ, আর ১৯০০-র মধ্যে বাংলা Dundee-র চেয়ে বেশি পাটপণ্য বানাত। অনেক ব্যবস্থাপক ছিলেন Dundee-র মানুষ, যাঁরা নিজের পেশা প্রতিযোগীকেই শেখান। প্রথম বিশ্বযুদ্ধে Calcutta থেকে রণাঙ্গনে একশো কোটি বালির বস্তা যায়। পূর্ব বাংলার মাঠে, যেখানে পৃথিবীর পাঁচ ভাগের চার ভাগ পাট হতো, গাছটা হয়ে ওঠে খাজনা মেটানোর ফসল। মানুষ নাম দেয় সোনালি আঁশ, রঙের জন্য যতটা, টাকার জন্যও ততটা।
Gold has its dangers. Farmers who had given up rice for jute could not eat their harvest when the price fell, and it fell often, because it was fixed in London and not in the villages. In 1947 a new border divided the land where jute was grown from the city where it was spun. East Pakistan had the fields and not a single mill. Four years later it opened one at Adamjee, near Dhaka, which grew into the largest in the world. After 1971 jute earned independent Bangladesh more than two thirds of its foreign currency. Then came plastic. A polypropylene bag was lighter, cheaper and did not rot, and one mill after another fell silent. Adamjee closed in 2002, and some 25,000 people lost their work on the same day. | সোনার বিপদও আছে। যে কৃষকরা পাটের জন্য ধান ছেড়েছিলেন, দাম পড়লে তাঁরা নিজের ফসল খেতে পারতেন না, আর দাম প্রায়ই পড়ত, কারণ তা ঠিক হতো London-এ, গ্রামে নয়। ১৯৪৭-এ নতুন এক সীমান্ত পাট জন্মানোর জমিকে আলাদা করে পাট বোনার শহর থেকে। পূর্ব পাকিস্তানের মাঠ ছিল, একটাও কল ছিল না। চার বছর পরে ঢাকার কাছে আদমজীতে একটা খোলে, যা বেড়ে পৃথিবীর সবচেয়ে বড় হয়। ১৯৭১-এর পর স্বাধীন বাংলাদেশের বৈদেশিক মুদ্রার দুই-তৃতীয়াংশের বেশি আসত পাট থেকে। তারপর এলো plastic। Polypropylene-এর বস্তা হালকা, সস্তা, পচে না, আর একটার পর একটা কল চুপ হয়ে যায়। আদমজী বন্ধ হয় ২০০২ সালে, একই দিনে প্রায় ২৫,০০০ মানুষ কাজ হারায়।
What was once the weakness of jute may now be its strength. It rots. A plastic bag will still be there in four hundred years, whereas a jute bag becomes earth within a few months. In the same year in which Adamjee closed, Bangladesh became the first country in the world to ban thin plastic bags, which had blocked the drains of Dhaka and made its floods worse. Car makers now press the fibre into the insides of doors, and engineers lay nets of it on river banks, where they hold the soil until grass has grown. A Bangladeshi scientist, Mubarak Ahmad Khan, has even turned it into a bag that looks and feels like plastic. Whether the gold will return is uncertain. But in the villages along the Brahmaputra, in August, one can still see the long stems lying in the water, and the fibre hanging on bamboo in the sun like hair. | পাটের যা ছিল দুর্বলতা, আজ হয়তো সেটাই শক্তি। এটা পচে। Plastic-এর ব্যাগ চারশো বছর পরেও থাকবে, আর পাটের ব্যাগ কয়েক মাসে মাটি হয়ে যায়। যে বছর আদমজী বন্ধ হয়, সে বছরই বাংলাদেশ পৃথিবীর প্রথম দেশ হিসেবে পাতলা plastic ব্যাগ নিষিদ্ধ করে, যা ঢাকার নালা আটকে বন্যা বাড়িয়েছিল। গাড়ি নির্মাতারা এখন দরজার ভেতরের দিকে এই আঁশ চেপে বসান, আর engineer-রা নদীর পাড়ে এর জাল বিছান, ঘাস না জন্মানো পর্যন্ত যা মাটি ধরে রাখে। বাংলাদেশি বিজ্ঞানী মোবারক আহমদ খান একে এমন ব্যাগেও বদলেছেন যা দেখতে আর ছুঁতে plastic-এর মতো। সোনা ফিরবে কি না, অনিশ্চিত। কিন্তু ব্রহ্মপুত্রের পাড়ের গ্রামে আগস্টে এখনও দেখা যায় লম্বা কাণ্ড পানিতে শুয়ে আছে, আর আঁশ রোদে বাঁশে ঝুলছে চুলের মতো।
`,
  [
    tfng(`
1 Jute is harmful to the soil in which it grows. | FALSE | leaves the soil better than it found it | The soil becomes better. | মাটি আরও ভালো হয়।
2 The first jute that arrived in Dundee was easy to work with. | FALSE | The fibre was so stiff and dry that it broke in the machines. | It had to be treated with oil and water first. | আগে তেল আর পানি দিতে হতো।
3 The workers in the mills of Dundee used signs because talking was impossible. | TRUE | The noise of the machines was so great that the workers developed a language of signs | They could not hear each other. | একে অন্যের কথা শুনতে পেত না।
4 The owners of the mills in Dundee also owned most of the mills near Calcutta. | NOT GIVEN | Many of the managers were men from Dundee who taught their trade to the competition. | Managers came from Dundee, but the owners are not mentioned. | ব্যবস্থাপকরা Dundee-র, মালিকদের কথা বলা নেই।
5 The price of jute was decided far away from the farmers. | TRUE | it was fixed in London and not in the villages | London is far from Bengal. | London বাংলা থেকে বহু দূরে।
6 East Pakistan had several jute mills in 1947. | FALSE | East Pakistan had the fields and not a single mill. | Not a single mill means none. | একটাও কল ছিল না।
7 Bags made of jute are now cheaper than plastic ones. | NOT GIVEN | A plastic bag will still be there in four hundred years | The text compares how long they last, not what they cost today. | কতদিন টেকে তার তুলনা আছে, আজকের দামের নয়।
`),
    table(
      "wordFromPassage",
      "Jute through the years",
      `
Time | Place | What happened
1820s and 1830s | Dundee | jute becomes soft with water and the oil of the {8}
1850s | Dundee | because of a {9}, Russian flax is no longer available
First World War | Calcutta | the mills produce {10} for the soldiers
After 1971 | Bangladesh | jute brings in most of the country's foreign {11}
2002 | Bangladesh | plastic bags are forbidden, as they had blocked the {12}
Today | rivers | nets of jute keep the {13} in place
`,
      `
8 | whale | a mixture of water and whale oil | Whale oil is the oil of the whale. | Whale oil মানে তিমির তেল।
9 | war | when the Crimean War cut off the supply of Russian flax | The war stopped the trade with Russia. | যুদ্ধে Russia-র সাথে ব্যবসা বন্ধ হয়।
10 | sandbags | a billion sandbags were sent from Calcutta to the front | Sand-bags, one word, plural. | Sand-bags, এক শব্দ, বহুবচন।
11 | currency | more than two thirds of its foreign currency | Two thirds are most of it. | দুই-তৃতীয়াংশ মানে বেশির ভাগ।
12 | drains | which had blocked the drains of Dhaka and made its floods worse | A drain carries water away. | Drain মানে পানি যাওয়ার নালা।
13 | soil | where they hold the soil until grass has grown | Keep in place means hold. | Keep in place মানে ধরে রাখা।
`,
    ),
  ],
);

const healing = reading(
  2,
  "A window with a view",
  `
A: Between 1972 and 1981, patients who had had the same operation in a hospital in Pennsylvania were taken to rooms on the same floor. The rooms were alike in every respect but one. Some windows looked out on a group of trees, the others on a brown brick wall. Roger Ulrich, a geographer, compared the records of 23 pairs of patients. Those with the trees went home almost a day earlier, needed fewer strong painkillers and were described less often by the nurses as upset. The paper that he published in 1984 was only two pages long, and it began a revolution. | ১৯৭২ থেকে ১৯৮১ পর্যন্ত Pennsylvania-র এক হাসপাতালে একই অস্ত্রোপচারের রোগীদের একই তলার ঘরে নেওয়া হতো। ঘরগুলো একটা ছাড়া সব দিক থেকে এক রকম। কিছু জানালা দিয়ে একদল গাছ দেখা যেত, বাকিগুলো দিয়ে বাদামি ইটের দেয়াল। ভূগোলবিদ Roger Ulrich ২৩ জোড়া রোগীর নথি মেলান। গাছওয়ালারা প্রায় একদিন আগে বাড়ি যায়, কড়া ব্যথার ওষুধ কম লাগে, আর nurse-রা তাদের কম অস্থির বলে লেখেন। ১৯৮৪ সালে প্রকাশিত তাঁর প্রবন্ধ মাত্র দুই পাতার, আর তা এক বিপ্লব শুরু করে।
B: Until then, hospitals had been planned like factories. What mattered was that doctors had short distances to walk, that floors could be washed easily and that as many beds as possible fitted into a building. Nobody had asked what the building did to those who lay in it. It had not always been so. Florence Nightingale wrote in 1859 that the sick suffered from seeing nothing but the wall opposite, and that variety of form and brightness of colour were a real means of recovery. She had no figures for this, only her eyes, and medicine forgot it as soon as it had antibiotics. | তার আগে হাসপাতাল পরিকল্পনা হতো কারখানার মতো। গুরুত্ব পেত ডাক্তারদের কম হাঁটা, সহজে মেঝে ধোয়া, আর একটা building-এ যত বেশি সম্ভব বিছানা। যারা সেখানে শুয়ে থাকে তাদের ওপর building-এর প্রভাব কী, কেউ জিজ্ঞেস করেনি। সবসময় এমন ছিল না। Florence Nightingale ১৮৫৯ সালে লেখেন, সামনের দেয়াল ছাড়া কিছু না দেখে রোগীরা কষ্ট পায়, আর আকারের বৈচিত্র্য ও রঙের উজ্জ্বলতা সেরে ওঠার সত্যিকারের উপায়। এর জন্য তাঁর হাতে সংখ্যা ছিল না, ছিল শুধু চোখ, আর antibiotic হাতে আসতেই চিকিৎসাবিজ্ঞান এটা ভুলে যায়।
C: Since Ulrich's study, several hundred others have followed, and trees are only a part of the picture. In Edmonton, Canada, patients with severe depression who happened to be given sunny rooms left the hospital after 17 days on average, those in dull rooms after nearly 20. Light from the east seems to work best, because it reaches the sleeper in the morning and sets the inner clock. It costs nothing, and yet in many hospitals the offices of the management face the sun, while the beds stand on the other side of the corridor. Where there is neither garden nor sun, a picture can do a part of the work. Heart patients in Uppsala who looked at a photograph of trees and water were less anxious after their operation than those who looked at a white wall. An abstract painting, on the other hand, made some of them so restless that it had to be taken away. | Ulrich-এর গবেষণার পর আরও কয়েকশো হয়েছে, আর গাছ পুরো ছবির একটা অংশ মাত্র। Canada-র Edmonton-এ গুরুতর বিষণ্নতার যে রোগীরা ঘটনাক্রমে রোদওয়ালা ঘর পেয়েছিলেন তাঁরা গড়ে ১৭ দিনে হাসপাতাল ছাড়েন, অন্ধকার ঘরের রোগীরা প্রায় ২০ দিনে। পূর্বের আলো সবচেয়ে ভালো কাজ করে বলে মনে হয়, কারণ তা সকালে ঘুমন্ত মানুষের কাছে পৌঁছে ভেতরের ঘড়ি মিলিয়ে দেয়। এর দাম নেই, অথচ অনেক হাসপাতালে সূর্যের দিকে থাকে ব্যবস্থাপনার অফিস, আর বিছানা থাকে করিডোরের অন্য পাশে। যেখানে বাগানও নেই, রোদও নেই, সেখানে ছবি কিছুটা কাজ করতে পারে। Uppsala-র যে হৃদরোগীরা গাছ আর পানির ছবি দেখতেন, অস্ত্রোপচারের পর সাদা দেয়াল দেখা রোগীদের চেয়ে তাঁদের উদ্বেগ কম ছিল। উল্টো দিকে একটা বিমূর্ত ছবি কাউকে কাউকে এত অস্থির করে যে সরিয়ে নিতে হয়।
D: The enemy that patients mention most often is noise. The World Health Organization recommends that it should not rise above 35 decibels in a hospital room. In practice it is often twice as loud as a conversation: trolleys rattle, telephones ring, and machines give alarms, more than nine tenths of which have no importance. People who cannot sleep have higher blood pressure and heal more slowly. The remedies are simple. In a Swedish hospital, the hard ceiling of a heart ward was replaced by one that swallows sound, and nothing else was changed. Fewer patients had to come back within three months, and the nurses reported that they were under less stress themselves. | রোগীরা যে শত্রুর কথা সবচেয়ে বেশি বলেন তা হলো শব্দ। World Health Organization-এর পরামর্শ, হাসপাতালের ঘরে তা ৩৫ decibel-এর বেশি হওয়া উচিত নয়। বাস্তবে প্রায়ই তা কথাবার্তার দ্বিগুণ জোরালো: trolley ঝনঝন করে, phone বাজে, যন্ত্র সংকেত দেয়, যার দশ ভাগের নয় ভাগের বেশি গুরুত্বহীন। ঘুমাতে না পারলে রক্তচাপ বাড়ে, সারতে দেরি হয়। প্রতিকার সহজ। Sweden-এর এক হাসপাতালে হৃদরোগ বিভাগের শক্ত ছাদ বদলে শব্দ শুষে নেয় এমন ছাদ দেওয়া হয়, আর কিছু বদলানো হয়নি। তিন মাসে কম রোগীকে ফিরে আসতে হয়, আর nurse-রা জানান তাঁদের নিজেদের চাপও কমেছে।
E: Single rooms were long regarded as a luxury for those who could pay. They cost more to build and to clean, and some patients feel lonely in them. But they are quieter, and above all they are safer. An infection cannot travel through a wall. When the intensive care unit of a hospital in Montreal moved from shared rooms into single ones, the number of patients who caught dangerous bacteria fell by more than half. Seen over thirty years, the extra walls are cheaper than the extra weeks in bed. | একজনের ঘরকে বহুদিন ধরা হতো টাকাওয়ালাদের বিলাসিতা। বানাতে, পরিষ্কার করতে খরচ বেশি, আর কিছু রোগী সেখানে একা বোধ করেন। কিন্তু তা চুপচাপ, আর সবচেয়ে বড় কথা, নিরাপদ। সংক্রমণ দেয়াল ভেদ করতে পারে না। Montreal-এর এক হাসপাতালের নিবিড় পরিচর্যা বিভাগ ভাগাভাগির ঘর থেকে একজনের ঘরে গেলে বিপজ্জনক ব্যাকটেরিয়ায় আক্রান্ত রোগী অর্ধেকের বেশি কমে। ত্রিশ বছরের হিসাবে বাড়তি দেয়াল বাড়তি কয়েক সপ্তাহ বিছানার চেয়ে সস্তা।
F: It would be naive to believe that a garden can replace a surgeon. Some of the studies are small, and it is hard to change only one thing in a hospital at a time. The sceptics also remind us that a badly equipped clinic does not become a good one because its walls have been painted green. All the same, the best new buildings show what is possible when such findings are taken seriously. In Singapore the Khoo Teck Puat Hospital was built around a garden with a pond, where more than sixty kinds of butterflies have been counted. People from the neighbourhood, who are not ill at all, come there in the evening to do their homework. It may be the highest praise that a hospital can receive. | বাগান surgeon-এর জায়গা নিতে পারে, এমন ভাবা সরলতা। কিছু গবেষণা ছোট, আর হাসপাতালে একবারে শুধু একটা জিনিস বদলানো কঠিন। সন্দেহবাদীরা আরও মনে করান, দেয়াল সবুজ রং করলেই খারাপ সরঞ্জামের ক্লিনিক ভালো হয়ে যায় না। তবু এসব ফল গুরুত্ব দিয়ে নিলে কী সম্ভব, সেরা নতুন building-গুলো তা দেখায়। Singapore-এ Khoo Teck Puat Hospital বানানো হয়েছে পুকুরওয়ালা এক বাগান ঘিরে, যেখানে ষাটের বেশি জাতের প্রজাপতি গোনা হয়েছে। পাড়ার মানুষ, যারা মোটেই অসুস্থ নয়, সন্ধ্যায় সেখানে homework করতে আসে। একটা হাসপাতালের জন্য এর চেয়ে বড় প্রশংসা হয়তো হয় না।
`,
  [
    headings(
      "F",
      `
An old truth that was lost
A place where healthy people like to be
How to reduce the cost of a hospital
Peace for patients and staff
A short report with a great effect
The best side of the building
Walls that protect
Why nurses leave their jobs
`,
      `
14 Paragraph A | v | was only two pages long, and it began a revolution | The short report is the paper of 1984. | ছোট প্রতিবেদনটা হলো ১৯৮৪-র প্রবন্ধ।
15 Paragraph B | i | medicine forgot it as soon as it had antibiotics | Florence Nightingale had known it in 1859. | Florence Nightingale ১৮৫৯ সালেই জানতেন।
16 Paragraph C | vi | Light from the east seems to work best | The best side is the sunny one. | সেরা পাশ হলো রোদের পাশ।
17 Paragraph D | iv | the nurses reported that they were under less stress themselves | Less noise helps both groups. | শব্দ কমলে দুই দলেরই লাভ।
18 Paragraph E | vii | An infection cannot travel through a wall. | The walls of single rooms protect from infections. | একজনের ঘরের দেয়াল সংক্রমণ ঠেকায়।
19 Paragraph F | ii | People from the neighbourhood, who are not ill at all, come there in the evening | They come to the garden of the hospital. | তারা হাসপাতালের বাগানে আসে।
`,
    ),
    summary(
      "wordFromPassage",
      "What helps patients to recover",
      `
Patients who could see {20} from their beds left the hospital earlier than those who looked at a wall. In Canada, people with depression recovered sooner in rooms that were {21}. In Sweden, a new {22} that reduced the noise led to better results for people with heart problems. Single rooms are more expensive at first and may make patients feel {23}, but they lower the risk of an {24}.
`,
      `
20 | trees | Some windows looked out on a group of trees | The others saw a brown brick wall. | বাকিরা দেখত বাদামি ইটের দেয়াল।
21 | sunny | who happened to be given sunny rooms left the hospital after 17 days on average | Those in dull rooms needed nearly 20 days. | অন্ধকার ঘরে লেগেছে প্রায় ২০ দিন।
22 | ceiling | the hard ceiling of a heart ward was replaced by one that swallows sound | The ceiling is the top of a room. | Ceiling মানে ঘরের ভেতরের ছাদ।
23 | lonely | some patients feel lonely in them | Lonely, not alone: it is a feeling. | Lonely, alone নয়: এটা অনুভূতি।
24 | infection | the number of patients who caught dangerous bacteria fell by more than half | After "an" comes one word with a vowel: infection. | "An"-এর পরে স্বরধ্বনি দিয়ে শুরু শব্দ: infection।
`,
    ),
    two(
      "Which TWO problems of hospitals does the writer mention?",
      `
Offices often have better light than patients' rooms.
There are too few doctors at night.
Gardens are difficult to keep clean.
Most of the alarms from machines are not necessary.
Visitors make too much noise.
`,
      `
25 | A | the offices of the management face the sun, while the beds stand on the other side | The sun goes to the offices. | রোদ যায় অফিসে।
26 | D | more than nine tenths of which have no importance | Nine tenths are 90 per cent. | দশ ভাগের নয় ভাগ মানে ৯০%।
`,
    ),
  ],
);

const words = reading(
  3,
  "Does our language think for us?",
  `
There is a story that the Inuit have hundreds of words for snow. It is told at dinner parties, usually by somebody who has never met one, and it is meant to prove that people who speak differently live in a different world. The story is not true, or rather, it is true in a way that makes it worthless. The languages of the Arctic build long words out of short ones, so that "snow that is good for a sledge" may become a single word, and in this manner one can make as many as one likes. English skiers, for their part, get along very well with powder, slush and crust. | একটা গল্প আছে যে Inuit-দের বরফের জন্য কয়েকশো শব্দ। রাতের দাওয়াতে এটা বলা হয়, সাধারণত এমন কেউ বলেন যিনি কখনো তাদের একজনেরও দেখা পাননি, আর উদ্দেশ্য এটা প্রমাণ করা যে যারা আলাদা ভাষায় কথা বলে তারা আলাদা জগতে বাস করে। গল্পটা সত্যি নয়, বরং এমনভাবে সত্যি যাতে এর কোনো দাম থাকে না। সুমেরুর ভাষাগুলো ছোট শব্দ জুড়ে লম্বা শব্দ বানায়, তাই "sledge-এর জন্য ভালো বরফ" একটা শব্দ হতে পারে, আর এভাবে যত খুশি বানানো যায়। English skier-রাও powder, slush আর crust দিয়ে দিব্যি চালিয়ে নেয়।
The idea behind the story is an old one. In its strong form, which was popular in the nineteen thirties, it says that we are prisoners of our grammar: what our language has no word for, we cannot think. This is easily refuted. We have all had the experience of searching for a word and rejecting one after another, and with what should we reject them, if not with a thought that is already there? Babies can count to three before they can say "three". And if the strong form were right, no book could ever be translated, and nobody could explain to us what we are supposed to be unable to understand. | গল্পের পেছনের ভাবনাটা পুরোনো। এর কড়া রূপ, উনিশশো ত্রিশের দশকে যা জনপ্রিয় ছিল, বলে আমরা নিজেদের ব্যাকরণের বন্দি: আমাদের ভাষায় যার শব্দ নেই তা আমরা ভাবতে পারি না। এটা সহজেই খণ্ডন করা যায়। সবারই অভিজ্ঞতা আছে একটা শব্দ খুঁজতে খুঁজতে একটার পর একটা বাতিল করার, আর আগে থেকে থাকা ভাবনা ছাড়া কী দিয়ে বাতিল করি? শিশুরা "তিন" বলার আগেই তিন পর্যন্ত গুনতে পারে। আর কড়া রূপটা ঠিক হলে কোনো বই কখনো অনুবাদ করা যেত না, আর যা আমাদের বোঝার সাধ্য নেই বলে ধরা হয় তা কেউ বুঝিয়েও দিতে পারত না।
For a long time most linguists therefore considered the matter closed, and a young researcher who took it up again was risking her career. In my opinion they were too hasty. Between the claim that language is a prison and the claim that it is only a coat which thoughts put on before they leave the house, there is a great deal of room, and it is there that the interesting discoveries of the past twenty years have been made. | তাই বহুদিন বেশির ভাগ ভাষাবিদ ব্যাপারটা শেষ বলে ধরতেন, আর যে তরুণ গবেষক এটা আবার ধরতেন তিনি নিজের পেশাজীবন ঝুঁকিতে ফেলতেন। আমার মতে তাঁরা বেশি তাড়াহুড়ো করেছেন। ভাষা একটা কারাগার, আর ভাষা শুধু একটা কোট যা ভাবনা বাড়ি থেকে বেরোনোর আগে পরে নেয়, এই দুই দাবির মাঝে অনেক জায়গা আছে, আর গত বিশ বছরের মজার আবিষ্কারগুলো সেখানেই।
Consider the people of Pormpuraaw in the north of Australia. Their language, Kuuk Thaayorre, has no everyday use for "left" and "right". One says that there is an ant on your south-east leg. In order to say so much as hello, one has to know where north is, and they do know it, in the dark, in a strange house and even at the age of five. Lera Boroditsky asked some of them to lay out pictures of a man at different ages in the right order. English speakers begin on the left, and speakers of Hebrew on the right. The people of Pormpuraaw laid them from east to west, whichever way they happened to be sitting. Nobody had told them in which direction they were facing. | উত্তর Australia-র Pormpuraaw-এর মানুষের কথা ধরুন। তাদের ভাষা Kuuk Thaayorre-তে রোজকার কথায় "বাম" আর "ডান"-এর ব্যবহার নেই। বলতে হয়, তোমার দক্ষিণ-পূর্ব পায়ে একটা পিঁপড়া। হ্যালো বলতে গেলেও জানতে হয় উত্তর কোন দিকে, আর তারা জানে, অন্ধকারে, অচেনা বাড়িতে, এমনকি পাঁচ বছর বয়সেও। Lera Boroditsky কয়েকজনকে বিভিন্ন বয়সের এক মানুষের ছবি ঠিক ক্রমে সাজাতে বলেন। English-ভাষীরা শুরু করে বাঁ থেকে, Hebrew-ভাষীরা ডান থেকে। Pormpuraaw-এর মানুষ সাজায় পূর্ব থেকে পশ্চিমে, যেদিকে মুখ করেই বসে থাকুক। কোন দিকে মুখ করে আছে তা কেউ তাদের বলে দেয়নি।
Or take the colour blue. Russian has no single word for it. A light blue is "goluboy" and a dark one "siniy", and a Russian child would no more confuse them than an English child would confuse pink and red. In 2007 a team of psychologists showed that Russians are a little faster than Americans at telling two blues apart if the one is goluboy and the other siniy. The difference is about a tenth of a second. It disappears if they have to repeat a number silently during the task, which keeps the language part of the brain busy. That detail delights me, for it shows that the words were really at work. | কিংবা নীল রঙের কথা ধরুন। Russian ভাষায় এর একটা শব্দ নেই। হালকা নীল "goluboy", গাঢ় নীল "siniy", আর English শিশু যেমন pink আর red গুলিয়ে ফেলে না, Russian শিশুও এ দুটো গুলিয়ে ফেলে না। ২০০৭ সালে একদল মনোবিজ্ঞানী দেখান, দুটো নীলের একটা goluboy আর অন্যটা siniy হলে Russian-রা মার্কিনদের চেয়ে একটু তাড়াতাড়ি আলাদা করতে পারে। পার্থক্য সেকেন্ডের দশ ভাগের এক ভাগের মতো। কাজের সময় মনে মনে একটা সংখ্যা আওড়াতে হলে, যা মস্তিষ্কের ভাষার অংশকে ব্যস্ত রাখে, পার্থক্যটা মিলিয়ে যায়। এই খুঁটিনাটিটা আমাকে আনন্দ দেয়, কারণ এতে বোঝা যায় শব্দগুলো সত্যিই কাজ করছিল।
A tenth of a second, some will say, is not a different world. I agree, and I wish that those who write headlines would agree as well. Nobody has shown that Russians love the sky more than we do. What a language does is to direct attention. It obliges its speakers to notice certain things again and again, a thousand times a day, whether it is the north, the age of the person one is talking to or the question of who was responsible when a vase was broken. A habit of this kind is not a prison. One can step out of it at any moment. But most of the time we do not, because we do not know that we are in it. | কেউ বলবেন, সেকেন্ডের দশ ভাগের এক ভাগ তো আলাদা জগৎ নয়। আমি একমত, আর চাই যাঁরা শিরোনাম লেখেন তাঁরাও একমত হোন। কেউ দেখায়নি যে Russian-রা আমাদের চেয়ে আকাশ বেশি ভালোবাসে। ভাষা যা করে তা হলো মনোযোগের দিক ঠিক করা। কিছু জিনিস বারবার, দিনে হাজারবার খেয়াল করতে বাধ্য করে, হোক তা উত্তর দিক, যার সাথে কথা বলছি তার বয়স, বা ফুলদানি ভাঙলে দায়টা কার সেই প্রশ্ন। এমন অভ্যাস কারাগার নয়। যেকোনো মুহূর্তে বেরিয়ে আসা যায়। কিন্তু বেশির ভাগ সময় আমরা বেরোই না, কারণ জানিই না যে এর ভেতরে আছি।
Here, it seems to me, lies the best reason for learning a foreign language in an age in which a telephone can translate for us. The machine will tell us what the others say. It will not show us what we ourselves have overlooked all our lives. Roughly seven thousand languages are spoken today, and one of them falls silent every few weeks. With each of them goes a collection of things that somebody once thought worth noticing. | আমার মনে হয়, যে যুগে phone আমাদের হয়ে অনুবাদ করতে পারে সে যুগে বিদেশি ভাষা শেখার সেরা কারণ এখানেই। যন্ত্র বলে দেবে অন্যরা কী বলছে। সারা জীবন আমরা নিজেরা কী এড়িয়ে গেছি তা দেখাবে না। আজ মোটামুটি সাত হাজার ভাষা চলে, আর কয়েক সপ্তাহ পরপর তার একটা চুপ হয়ে যায়। প্রতিটার সাথে চলে যায় একগুচ্ছ জিনিস, যা কেউ একদিন খেয়াল করার যোগ্য ভেবেছিল।
`,
  [
    mcq(`
27 What does the writer say about the story of the words for snow? / It has been proved by skiers. / It is often told by people without knowledge. / It shows that the Arctic is a different world. / It was invented by linguists. | B | usually by somebody who has never met one | The people who tell it have never met an Inuit. | যাঁরা বলেন তাঁরা কখনো কোনো Inuit মানুষ দেখেননি।
28 Why does the writer mention the search for a word? / to show that thoughts exist without words / to explain why translation is difficult / to prove that babies can think / to show how large our vocabulary is | A | if not with a thought that is already there | We reject words with a thought that we already have. | আগে থেকে থাকা ভাবনা দিয়ে শব্দ বাতিল করি।
29 What is special about the people of Pormpuraaw? / They cannot tell left from right. / They write from east to west. / They always know the directions. / They greet each other in the dark. | C | In order to say so much as hello, one has to know where north is, and they do know it | Even children of five know it. | পাঁচ বছরের শিশুও জানে।
30 What pleases the writer about the experiment with the two blues? / The Russians were much faster than the Americans. / It was easy to carry out. / The result was printed in many newspapers. / One detail proves that language was the cause. | D | That detail delights me, for it shows that the words were really at work. | When the language part is busy, the difference disappears. | ভাষার অংশ ব্যস্ত থাকলে পার্থক্য মিলিয়ে যায়।
31 According to the writer, why should we still learn foreign languages? / Machines make too many mistakes. / We learn to see what we have missed. / There will soon be fewer languages. / It helps us to find better work. | B | It will not show us what we ourselves have overlooked all our lives. | To overlook something is not to notice it. | Overlook মানে খেয়াল না করা।
`),
    ynng(`
32 The strong form of the theory can be proved wrong without difficulty. | YES | This is easily refuted. | To refute is to prove wrong. | Refute মানে ভুল প্রমাণ করা।
33 Linguists were right to lose interest in the question. | NO | In my opinion they were too hasty. | Too hasty means that they decided too quickly. | Too hasty মানে বেশি তাড়াহুড়ো।
34 Russian is harder to learn than English. | NOT GIVEN | Russian has no single word for it. | Nothing is said about learning Russian. | Russian শেখা নিয়ে কিছু বলা নেই।
35 Newspapers describe the results of such studies correctly. | NO | I wish that those who write headlines would agree as well | He wishes it, so it is not so. | তিনি চান, মানে এখন তেমন নয়।
36 People are usually not aware of the habits that their language gives them. | YES | because we do not know that we are in it | We do not know that we are in the habit. | অভ্যাসের ভেতরে আছি তা জানি না।
`),
    wordBank(
      "The writer's view",
      `
Language is neither a prison nor only a coat for our thoughts. It tells us what to pay {37} to. Speakers of one language have to notice directions, others the {38} of the person they speak to. We are {39} to leave such habits at any time. When a language dies, we lose a special way of {40} the world.
`,
      `
afraid
age
attention
free
money
name
observing
saving
`,
      `
37 | C | What a language does is to direct attention. | To pay attention is a fixed phrase. | Pay attention একটা বাঁধা phrase।
38 | B | the age of the person one is talking to | In Bangla, too, one says apni or tumi. | বাংলাতেও আপনি বা তুমি বলতে হয়।
39 | D | One can step out of it at any moment. | We can, so we are free to do it. | পারি, মানে স্বাধীন।
40 | G | a collection of things that somebody once thought worth noticing | To notice and to observe are close in meaning. | Notice আর observe-এর অর্থ কাছাকাছি।
`,
    ),
  ],
);

export const reading7: ReadingSection[] = [jute, healing, words];
