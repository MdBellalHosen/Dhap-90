import type { TestSection } from "@/features/tests/types";

import { listening, matching, mcq, notes, reading, sentences, two, wordBank, ynng } from "./write";

/* Weekly Test 11: culture and the arts. */

export const weekly11: TestSection[] = [
  listening(
    3,
    "A short film about a street",
    "weekly-11/part-3",
    { M: ["Mina", "bf_emma"], J: ["Josh", "am_michael"], T: ["Tutor", "bf_isabella"] },
    `
N Weekly Test eleven. Listening, Part 3. You will hear two students, Mina and Josh, talking to their tutor about a short film. First you have some time to look at questions 1 to 5.
P 35
N Now listen carefully and answer questions 1 to 5.
T Come in, both of you. I've watched the first version of your film twice. So, tell me, why did you choose Carver Street? | দুজনেই এসো। তোমাদের film-এর প্রথম version দুবার দেখেছি। বলো তো, Carver Street বাছলে কেন?
M Well, I grew up near there, so people think that's the reason. But actually it was the painted walls. We saw a wall one morning, and the next day somebody had painted over it. We thought, somebody should keep a record of this. | আমি ওর কাছেই বড় হয়েছি, তাই সবাই ভাবে সেটাই কারণ। আসলে কারণ ছিল আঁকা দেয়ালগুলো। এক সকালে একটা দেয়াল দেখলাম, পরের দিন কেউ তার ওপরে এঁকে ফেলেছে। ভাবলাম, কারও এটা ধরে রাখা উচিত।
T And it was difficult, I suppose, to find the painters? | আর শিল্পীদের খুঁজে পাওয়া নিশ্চয়ই কঠিন ছিল?
J Finding them was easy. They all know each other. The hard part was that none of them wanted to show their faces. Some of those walls are painted without permission, you see. | খুঁজে পাওয়া সহজ ছিল। সবাই সবাইকে চেনে। কঠিন হলো কেউ মুখ দেখাতে চায়নি। কয়েকটা দেয়াল তো অনুমতি ছাড়াই আঁকা।
T So you filmed only their hands. I have to say that I liked that very much. You see the work and not the person. | তাই শুধু হাত দেখিয়েছ। বলতেই হয়, আমার খুব ভালো লেগেছে। কাজটা দেখা যায়, মানুষটা নয়।
M Oh, good. We were afraid that you'd find it boring. | বাঁচলাম। ভয় ছিল আপনার একঘেয়ে লাগবে।
T Not at all. What I did find difficult was the sound. In the middle there's traffic, and I had to read the man's lips. Could you record him again? | একদম না। আমার যেটা কষ্ট হয়েছে তা হলো শব্দ। মাঝখানে গাড়ির আওয়াজ, লোকটার ঠোঁট দেখে বুঝতে হয়েছে। আবার record করা যায়?
J He's moved to Spain. But we've still got everything he said on paper, so we could put his words at the bottom of the picture. | সে Spain-এ চলে গেছে। তবে যা বলেছিল সব কাগজে লেখা আছে, ছবির নিচে কথাগুলো দিতে পারি।
T Yes, do that. Now, it's eleven minutes long, and the competition only accepts films of up to eight. | হ্যাঁ, তাই করো। এটা এগারো মিনিট, আর প্রতিযোগিতা নেয় সর্বোচ্চ আট মিনিটের film।
M We know. I wanted to cut the part about the history of the street. But Josh says that without it nobody understands why the walls matter. | জানি। আমি রাস্তার ইতিহাসের অংশটা বাদ দিতে চেয়েছিলাম। কিন্তু Josh বলে ওটা ছাড়া কেউ বুঝবে না দেয়ালগুলো কেন গুরুত্বপূর্ণ।
T He's right, I think. Look at the beginning instead. We see the sky, the roofs, a cat, and more sky. It's beautiful, but it's three minutes before anything happens. | আমার মনে হয় ও ঠিক। বরং শুরুটা দেখো। আকাশ, ছাদ, বিড়াল, আবার আকাশ। সুন্দর, কিন্তু কিছু ঘটতে তিন মিনিট লেগে যায়।
J The cat was my idea. All right, the cat goes. | বিড়ালটা আমার ভাবনা ছিল। আচ্ছা, বিড়াল বাদ।
N Before you hear the rest of the conversation, look at questions 6 to 10.
P 35
N Now listen and answer questions 6 to 10.
T Let's make a list, then, of who does what before the twentieth. First, you need written permission from the owner of the music. | তাহলে বিশ তারিখের আগে কে কী করবে তার তালিকা করি। প্রথমত, গানের মালিকের লিখিত অনুমতি লাগবে।
J I'll write to her. She's a friend of my sister's, so it shouldn't be a problem. | আমি লিখব। উনি আমার বোনের বন্ধু, অসুবিধা হওয়ার কথা নয়।
T Good. Then there's the poster. The competition asks for one. | ভালো। তারপর poster। প্রতিযোগিতায় একটা চায়।
M Josh, you draw so much better than I do. | Josh, তুমি আমার চেয়ে অনেক ভালো আঁকো।
J Maybe, but I'll be busy with the cutting. That's going to take days. What about a photograph, Mina? You took that lovely one of the red door. | হতে পারে, কিন্তু আমি কাটাকাটি নিয়ে ব্যস্ত থাকব। ওতে কয়েক দিন লাগবে। একটা ছবি দিলে কেমন হয়, Mina? লাল দরজার ওই সুন্দর ছবিটা তো তুমিই তুলেছ।
M True. Then I can make the poster from that. Leave it to me. | তা ঠিক। তাহলে ওটা দিয়ে poster বানিয়ে ফেলি। আমার ওপর ছেড়ে দাও।
T And so the cutting is yours, Josh. Show me the new version on Friday, please, both of you. What about the text that explains the film? A hundred words, in simple language. | তাহলে কাটাকাটি তোমার, Josh। শুক্রবার দুজনে নতুন version-টা দেখিও। আর film-টা বোঝানোর লেখাটা? একশো শব্দ, সহজ ভাষায়।
M We'd better sit down and do that together. When I write alone, it always becomes three pages. | ওটা একসাথে বসে করাই ভালো। একা লিখলে সবসময় তিন পৃষ্ঠা হয়ে যায়।
T Fine. Somebody also has to send the whole thing off, and the university has to sign the form. Give it to me when it's ready, and I'll take care of that. | বেশ। কাউকে পুরো জিনিসটা পাঠাতেও হবে, আর form-এ university-র সই লাগে। তৈরি হলে আমাকে দিও, আমি দেখে নেব।
J Thank you. That's a great help. | ধন্যবাদ। অনেক উপকার হলো।
P 5
N That is the end of Part 3. You now have a short time to check your answers.
P 30
`,
    [
      mcq(`
1 Why did the students make a film about Carver Street? / Mina used to live there. / The paintings there keep changing. / The street is going to be pulled down. | B | We saw a wall one morning, and the next day somebody had painted over it. | Mina says that people think it is because she grew up there, but it is not. | Mina বলে, সবাই ভাবে সে ওখানে বড় হয়েছে বলে, আসলে তা নয়।
2 What was the problem with the painters? / They did not want to be recognised. / They were hard to find. / They asked for money. | A | none of them wanted to show their faces | Finding them was easy. | খুঁজে পাওয়া সহজ ছিল।
3 What will the students do about the bad sound? / record the man again / cut out what he says / show his words in writing | C | we could put his words at the bottom of the picture | The man has moved to Spain, so they cannot record him again. | লোকটা Spain-এ চলে গেছে, তাই আবার record করা যাবে না।
`),
      two(
        "Which TWO things does the tutor say about the film?",
        `
It is right to show only hands.
The part about history should go.
It is long enough for the competition.
The music does not fit the pictures.
It starts too slowly.
`,
        `
4 | A | I have to say that I liked that very much. | She likes that one sees the work and not the person. | তাঁর ভালো লেগেছে যে কাজ দেখা যায়, মানুষ নয়।
5 | E | it's three minutes before anything happens | The history should stay, and the film is too long. | ইতিহাস থাকবে, আর film-টা বেশি লম্বা।
`,
      ),
      matching(
        ["Who will do each job?", "কোন কাজটা কে করবে?"],
        `
Mina
Josh
Mina and Josh together
the tutor
`,
        `
6 ask about the music | B | I'll write to her. She's a friend of my sister's | Josh knows the owner of the music through his sister. | বোনের মাধ্যমে Josh গানের মালিককে চেনে।
7 make the poster | A | Then I can make the poster from that. | Josh draws better, but Mina has the photograph. | Josh ভালো আঁকে, কিন্তু ছবিটা Mina-র কাছে।
8 make the film shorter | B | And so the cutting is yours, Josh. | Cutting a film makes it shorter. | Film কাটা মানে ছোট করা।
9 write about the film | C | We'd better sit down and do that together. | Alone, Mina writes too much. | একা লিখলে Mina বেশি লিখে ফেলে।
10 send the film to the competition | D | Give it to me when it's ready, and I'll take care of that. | The university has to sign the form, so the tutor does it. | Form-এ university-র সই লাগে, তাই tutor করবেন।
`,
      ),
    ],
  ),
  listening(
    4,
    "The cloth that was called woven air",
    "weekly-11/part-4",
    { L: ["Lecturer", "af_bella"] },
    `
N Part 4. You will hear part of a lecture about a famous cloth from Bengal. First you have some time to look at questions 11 to 20.
P 45
N Now listen carefully and answer questions 11 to 20.
L In this series about craft and memory, we've come to a cloth that people wrote poems about, and that disappeared completely. I mean the muslin of Dhaka. Visitors from Rome to China described it. Some of them called it woven air, and there's a story that six layers of it were still so thin that an emperor told his daughter to go and put some clothes on. | কারুশিল্প আর স্মৃতি নিয়ে এই ধারাবাহিকে এসেছি এমন এক কাপড়ে, যা নিয়ে মানুষ কবিতা লিখেছে, আর যা একেবারে হারিয়ে গিয়েছিল। বলছি ঢাকার মসলিনের কথা। Rome থেকে চীন পর্যন্ত ভ্রমণকারীরা এর বর্ণনা দিয়েছেন। কেউ কেউ বলেছেন বোনা বাতাস, আর গল্প আছে, ছয় স্তর পরেও এত পাতলা ছিল যে এক সম্রাট মেয়েকে বলেছিলেন গিয়ে কাপড় পরতে।
L So what made it so special? It began with a plant. This cotton grew only along the banks of one river, the Meghna, and its fibres were short and weak. Anywhere else in the world, people would have thrown it away. But the spinners of Dhaka had learned something surprising: when this cotton is washed in river water, the fibres don't swell. They shrink, and that makes them stronger. | কী এটাকে এত বিশেষ করেছিল? শুরু একটা গাছ দিয়ে। এই তুলা জন্মাত শুধু একটা নদীর পাড়ে, মেঘনা, আর এর আঁশ ছিল ছোট ও দুর্বল। পৃথিবীর অন্য কোথাও হলে মানুষ ফেলে দিত। কিন্তু ঢাকার কাটুনিরা অবাক করা একটা জিনিস শিখেছিলেন: নদীর পানিতে ধুলে এই তুলার আঁশ ফোলে না। সংকুচিত হয়, আর তাতে আরও শক্ত হয়।
L The thread broke very easily in dry air. So the women who spun it worked early in the morning and late in the afternoon, often sitting near the water, when the air was full of moisture. It was work for young people, by the way. By the age of thirty, most of them no longer had the eyesight for it. | শুকনো বাতাসে সুতা খুব সহজে ছিঁড়ত। তাই যে নারীরা সুতা কাটতেন, কাজ করতেন ভোরে আর বিকেলের শেষে, প্রায়ই পানির কাছে বসে, যখন বাতাস আর্দ্রতায় ভরা। কাজটা ছিল তরুণদের। ত্রিশ বছর বয়সের মধ্যে বেশির ভাগই চোখের দৃষ্টি আর এর জন্য যথেষ্ট থাকত না।
L Then came the weaving. Two people sat at a loom, and a single piece, long enough for a sari, could take them half a year. You can understand why so much of it went straight to the palace. | তারপর বোনা। একটা তাঁতে বসতেন দুজন, আর এক শাড়ির সমান একটা টুকরায় ছয় মাস লেগে যেতে পারত। বোঝাই যায় কেন এর এত বেশি সোজা প্রাসাদে যেত।
L Why did it die? Three things happened at about the same time. The courts that had bought the finest pieces lost their money and their power. The East India Company forced the weavers to sell at prices which they couldn't live on. And from the seventeen eighties, factories in Britain produced cheap cloth that looked similar. Families gave up the loom and went to work in the fields. By about nineteen hundred nobody grew the plant any more, and even its seeds were lost. | কেন এটা মরে গেল? প্রায় একই সময়ে তিনটা ঘটনা ঘটে। যে রাজদরবারগুলো সেরা টুকরা কিনত, তারা টাকা আর ক্ষমতা হারায়। East India Company তাঁতিদের এমন দামে বিক্রি করতে বাধ্য করে যাতে বাঁচা যায় না। আর সতেরোশো আশির দশক থেকে Britain-এর কারখানা দেখতে একই রকম সস্তা কাপড় বানাতে থাকে। পরিবারগুলো তাঁত ছেড়ে মাঠের কাজে যায়। উনিশশো সালের দিকে আর কেউ গাছটা চাষ করত না, বীজও হারিয়ে যায়।
L But that isn't the end. About ten years ago, a small team in Bangladesh decided to look for the plant. They had two things to go by: an old drawing of its leaves, and a few pieces of cloth in museums in London. They took boats along the river and compared every wild cotton they saw with the drawing. Finally they found one that was very close to it. They mixed its fibres with ordinary cotton, asked some weavers to try, and bought hundreds of combs made of bamboo, because the modern ones of steel cut the thread. | কিন্তু এখানেই শেষ নয়। প্রায় দশ বছর আগে বাংলাদেশের ছোট একটা দল গাছটা খোঁজার সিদ্ধান্ত নেয়। হাতে ছিল দুটো জিনিস: পাতার একটা পুরোনো আঁকা ছবি, আর London-এর museum-এ কয়েক টুকরা কাপড়। তাঁরা নৌকায় নদী ধরে যান, আর যত বুনো তুলা দেখেন ছবির সাথে মেলান। শেষে খুব কাছাকাছি একটা পান। এর আঁশ সাধারণ তুলার সাথে মেশান, কয়েকজন তাঁতিকে চেষ্টা করতে বলেন, আর বাঁশের শত শত শানা কেনেন, কারণ আজকালকার steel-এর শানা সুতা কেটে ফেলে।
L The new cloth isn't yet as fine as the old one. But it can be pulled through a ring, just as in the stories. And I find it moving that the knowledge was never in a book. It was in the hands of people whose names nobody wrote down. | নতুন কাপড় এখনও পুরোনোটার মতো মিহি নয়। কিন্তু আংটির ভেতর দিয়ে টেনে নেওয়া যায়, ঠিক গল্পের মতো। আর আমার মন ছুঁয়ে যায় যে এই জ্ঞান কখনো কোনো বইয়ে ছিল না। ছিল এমন মানুষদের হাতে, যাদের নাম কেউ লিখে রাখেনি।
P 5
N That is the end of the recording. You now have a short time to check your answers.
P 30
`,
    [
      notes(
        "word",
        "The muslin of Dhaka",
        `
# How it was made
The cotton grew only beside one {11}
Washing the fibres made them {12}
Spinners worked at times when there was {13} in the air
They were young, because the work needed good {14}
Two people could need six months for a piece that was enough for a {15}
# Why it disappeared
Rich courts could no longer buy it
Weavers could not live on the {16} that they were given
In Britain, {17} made something similar more cheaply
# How it came back
A team compared wild plants with an old {18} of the leaves
The thread was made from a mix of two kinds of {19}
Steel combs cut the thread, so combs of {20} were used
`,
        `
11 | river | This cotton grew only along the banks of one river, the Meghna | Beside a river: along its banks. | নদীর পাশে মানে তার পাড়ে।
12 | stronger | They shrink, and that makes them stronger. | The comparative form is needed: stronger. | Comparative লাগবে: stronger।
13 | moisture | when the air was full of moisture | Dry air broke the thread. | শুকনো বাতাসে সুতা ছিঁড়ত।
14 | eyesight;sight | most of them no longer had the eyesight for it | One word: eyesight. Sight is right too. | এক শব্দ: eyesight। Sight লিখলেও ঠিক।
15 | sari;saree | a single piece, long enough for a sari, could take them half a year | Half a year is six months. Both spellings of sari are right. | Half a year মানে ছয় মাস। Sari বা saree, দুই বানানই ঠিক।
16 | prices;price | forced the weavers to sell at prices which they couldn't live on | The Company set the prices. | দাম ঠিক করত Company।
17 | factories | factories in Britain produced cheap cloth that looked similar | Plural, because of "made something". | একাধিক কারখানা, তাই বহুবচন।
18 | drawing | an old drawing of its leaves | The pieces of cloth were in museums. | কাপড়ের টুকরা ছিল museum-এ।
19 | cotton | They mixed its fibres with ordinary cotton | Wild cotton and ordinary cotton. | বুনো তুলা আর সাধারণ তুলা।
20 | bamboo | bought hundreds of combs made of bamboo | A comb here is part of the loom. | এখানে comb মানে তাঁতের শানা।
`,
      ),
    ],
  ),
  reading(
    3,
    "In praise of copies",
    `
In the Victoria and Albert Museum in London there are two very large rooms in which nothing is real. Trajan's Column stands there, the great pillar that a Roman emperor put up in the year 113, but it is made of plaster, and it has been cut in half because the roof was too low. Around it stand doors from Italy, tombs from France and a tall cross from the north of England. Every one is a copy. The rooms were opened in 1873, when few people could afford to travel, and the museum was proud of them. | London-এর Victoria and Albert Museum-এ দুটো বিরাট ঘর আছে যেখানে কিছুই আসল নয়। সেখানে দাঁড়িয়ে আছে Trajan's Column, ১১৩ সালে এক রোমান সম্রাটের বসানো বিশাল স্তম্ভ, কিন্তু এটা plaster-এর, আর ছাদ নিচু বলে মাঝখান দিয়ে কাটা। চারপাশে Italy-র দরজা, France-এর সমাধি, উত্তর England-এর লম্বা এক ক্রুশ। প্রতিটাই copy। ঘরগুলো খোলা হয় ১৮৭৩-এ, যখন অল্প মানুষেরই ভ্রমণের সামর্থ্য ছিল, আর museum এগুলো নিয়ে গর্ব করত।
Fifty years later the fashion had changed. An original, people now felt, has something that no copy can have: the artist's hand has touched it. All over Europe and America, museums carried their plaster casts to the cellar, gave them to schools or broke them up. It was considered bad taste to show them. I have always thought that this was a mistake, and time has begun to agree with me. | পঞ্চাশ বছর পর রুচি বদলে যায়। মানুষের তখন মনে হলো, আসলের এমন কিছু আছে যা কোনো copy-র থাকতে পারে না: শিল্পীর হাত ওটা ছুঁয়েছে। সারা Europe আর America-র museum তাদের plaster-এর ছাঁচ মাটির নিচের ঘরে নিয়ে গেল, স্কুলে দিয়ে দিল, বা ভেঙে ফেলল। ওগুলো দেখানোকে বাজে রুচি ধরা হতো। আমার সবসময় মনে হয়েছে এটা ভুল ছিল, আর সময় আমার সাথে একমত হতে শুরু করেছে।
Consider the real Trajan's Column. It has stood in the open air of Rome for nineteen centuries, and the fumes of modern traffic have eaten away many of its faces. Anyone who wants to study them today is better off in London, where the plaster shows the stone as it was in the 1860s. The copy has become a better witness than the original. The same is true of carvings that were later destroyed by bombs, or by people who hated what they stood for. | আসল Trajan's Column-এর কথা ভাবুন। উনিশ শতক ধরে Rome-এর খোলা বাতাসে দাঁড়িয়ে, আর আজকের গাড়ির ধোঁয়া এর অনেক মুখ খেয়ে ফেলেছে। আজ যে এগুলো নিয়ে পড়াশোনা করতে চায়, তার জন্য London-ই ভালো, যেখানে plaster-এ পাথরটা ১৮৬০-এর দশকে যেমন ছিল তেমনই দেখা যায়। Copy-টা আসলের চেয়ে ভালো সাক্ষী হয়ে গেছে। একই কথা সেই খোদাইগুলোর বেলায়, যা পরে বোমায় ধ্বংস হয়েছে, বা যারা সেগুলোর অর্থ ঘৃণা করত তাদের হাতে।
Copies also protect. The painted cave of Lascaux in the south-west of France was opened to the public in 1948. Within fifteen years the breath of a thousand visitors a day had begun to turn the walls green, and the cave was closed. Since 1983 people have walked through a copy beside it instead. When I went, a guide told us at the start that nothing was original, and I expected to feel cheated. Ten minutes later a child next to me was whispering, and so was I. We were not admiring the paint. We were thinking of the people who had gone down into the dark with a small lamp. | Copy রক্ষাও করে। দক্ষিণ-পশ্চিম France-এর Lascaux-র আঁকা গুহা সাধারণের জন্য খোলা হয় ১৯৪৮-এ। পনেরো বছরের মধ্যে দিনে হাজার দর্শকের নিঃশ্বাসে দেয়াল সবুজ হতে শুরু করে, আর গুহা বন্ধ হয়। ১৯৮৩ থেকে মানুষ তার বদলে পাশের একটা copy-র ভেতরে হাঁটে। আমি যখন যাই, শুরুতেই guide বলেন কিছুই আসল নয়, ভেবেছিলাম ঠকে গেছি মনে হবে। দশ মিনিট পরে পাশের একটা শিশু ফিসফিস করে কথা বলছিল, আমিও। আমরা রং দেখে মুগ্ধ হচ্ছিলাম না। ভাবছিলাম সেই মানুষদের কথা, যারা ছোট একটা বাতি হাতে অন্ধকারে নেমেছিল।
Of course there are limits. A copy that hides what it is tells a lie, and a museum that showed one without a label would deserve our anger. Nor do I believe those who promise that screens and printers will soon make travel unnecessary. A good copy makes most of us want to see the original more, not less, just as a recording of a concert sells tickets. | অবশ্যই সীমা আছে। যে copy নিজের পরিচয় লুকায় সে মিথ্যা বলে, আর label ছাড়া তা দেখালে museum-এর ওপর আমাদের রাগ হওয়াই উচিত। যারা কথা দেন screen আর printer শিগগিরই ভ্রমণকে অপ্রয়োজনীয় করে দেবে, তাদেরও বিশ্বাস করি না। ভালো copy বেশির ভাগ মানুষের আসলটা দেখার ইচ্ছা কমায় না, বাড়ায়, ঠিক যেমন concert-এর recording টিকিট বিক্রি করে।
What should change is the way we use the word. Musicians do not speak of a copy when they play what Bach wrote three hundred years ago. In Japan, the wooden shrine of Ise is taken down and built again every twenty years, and nobody says that it is less than thirteen centuries old. What is handed on there is not the wood but the knowledge of how to cut it. Perhaps a culture is kept alive less by guarding its objects than by making them again. | বদলানো দরকার শব্দটা ব্যবহারের ধরন। তিনশো বছর আগে Bach যা লিখেছেন তা বাজানোর সময় সংগীতশিল্পীরা copy বলেন না। Japan-এ Ise-র কাঠের মন্দির প্রতি বিশ বছরে ভেঙে আবার গড়া হয়, আর কেউ বলে না এর বয়স তেরোশো বছরের কম। ওখানে যা হাতবদল হয় তা কাঠ নয়, কাঠ কাটার জ্ঞান। হয়তো একটা সংস্কৃতি তার জিনিস পাহারা দিয়ে ততটা বাঁচে না, যতটা বাঁচে সেগুলো আবার বানিয়ে।
`,
    [
      ynng(`
1 The museum in London was ashamed of its copies when it first showed them. | NO | the museum was proud of them | Proud is the opposite of ashamed. | Proud হলো ashamed-এর উল্টো।
2 Museums were wrong to get rid of their plaster copies. | YES | I have always thought that this was a mistake | The writer says so directly. | লেখক সরাসরি বলেছেন।
3 The copy of Trajan's Column should be returned to Rome. | NOT GIVEN | Anyone who wants to study them today is better off in London | The writer praises the copy, but says nothing about moving it. | লেখক copy-র প্রশংসা করেন, কিন্তু সরানোর কথা কিছু বলেন না।
4 A museum must tell its visitors when something is a copy. | YES | a museum that showed one without a label would deserve our anger | Without a label it is a lie. | Label ছাড়া সেটা মিথ্যা।
5 New technology will soon take the place of travelling. | NO | Nor do I believe those who promise that screens and printers will soon make travel unnecessary. | "Nor do I believe" shows what the writer thinks. | "Nor do I believe" থেকে লেখকের মত বোঝা যায়।
`),
      mcq(`
6 Why is the copy of the column useful today? / It is larger than the one in Rome. / It shows details that the original has lost. / It is made of stronger material. / It can be moved to other museums. | B | the plaster shows the stone as it was in the 1860s | The original has been damaged by traffic fumes since then. | তারপর গাড়ির ধোঁয়ায় আসলটা নষ্ট হয়েছে।
7 What does the writer say about the visit to Lascaux? / The guide should not have spoken about the copy. / The paint looked newer than expected. / The copy had a stronger effect than the writer had expected. / The children were too loud. | C | I expected to feel cheated ... so was I | The writer soon forgot that it was a copy. | লেখক কিছুক্ষণেই ভুলে যান যে এটা copy।
8 The writer mentions the recording of a concert to show that / copies can increase interest in the real thing. / music is cheaper than it used to be. / most people prefer to stay at home. / musicians dislike being copied. | A | A good copy makes most of us want to see the original more, not less, just as a recording of a concert sells tickets. | The recording sells tickets for the real concert. | Recording শুনে মানুষ আসল concert-এর টিকিট কেনে।
`),
      wordBank(
        "What a copy can keep",
        `
For the writer, the music of Bach and the shrine of Ise show that a work can stay {9} although its material is new. The shrine is rebuilt every twenty years, and the builders pass on their {10} rather than the old wood. In the same way, a culture may depend more on {11} things again than on {12} them.
`,
        `
alive
expensive
skill
making
protecting
buying
tools
forgetting
`,
        `
9 | A | Perhaps a culture is kept alive less by guarding its objects than by making them again. | The writer uses alive for the whole culture. | লেখক পুরো সংস্কৃতির জন্য alive বলেছেন।
10 | C | not the wood but the knowledge of how to cut it | The knowledge of how to do something is a skill. | কিছু করার জ্ঞান হলো skill।
11 | D | than by making them again | Making again is what matters more. | আবার বানানোটাই বেশি জরুরি।
12 | E | less by guarding its objects | Guarding and protecting mean the same here. | এখানে guarding আর protecting একই অর্থ।
`,
      ),
      sentences(
        "wordFromPassage",
        `
Lascaux had to close because of the {13} of its many visitors.
`,
        `
13 | breath | the breath of a thousand visitors a day had begun to turn the walls green | Breath is the noun, breathe the verb. | Breath হলো noun, breathe হলো verb।
`,
      ),
    ],
  ),
];
