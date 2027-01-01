import type { TestSection } from "@/features/tests/types";

import { flow, headings, listening, mcq, notes, plan, reading, sentences, tfng } from "./write";

/* Weekly Test 10: science and discovery. */

export const weekly10: TestSection[] = [
  listening(
    2,
    "An open day at a research station",
    "weekly-10/part-2",
    { G: ["Guide", "bf_isabella"] },
    `
N Weekly Test ten. Listening, Part 2. You will hear a guide talking to visitors at the open day of a marine research station. First you have some time to look at questions 1 to 5.
P 30
N Now listen carefully and answer questions 1 to 5.
G Good morning, everybody, and welcome to the Saltby Research Station. It's wonderful to see so many of you, because last year it rained all day and we had more scientists than visitors. | সুপ্রভাত সবাইকে, Saltby Research Station-এ স্বাগতম। এত মানুষ দেখে দারুণ লাগছে, কারণ গত বছর সারাদিন বৃষ্টি ছিল, দর্শকের চেয়ে বিজ্ঞানী বেশি ছিলেন।
G Let me tell you a little about this place. The building is from nineteen twenty-eight. Most people guess that it was a hotel, because of the view. In fact it was a station for lifeboats, and if you look up, you can still see the bell. The university bought it in the nineteen sixties for one pound. | জায়গাটা নিয়ে একটু বলি। Building-টা উনিশশো আটাশ সালের। দৃশ্যের জন্য বেশির ভাগ মানুষ ভাবেন hotel ছিল। আসলে ছিল lifeboat-এর station, ওপরে তাকালে ঘণ্টাটা এখনও দেখবেন। উনিশশো ষাটের দশকে university এক পাউন্ডে কিনে নেয়।
G People often ask what we do here. Some of our colleagues in the north study whales, and we get a lot of letters about whales! But our subject is much smaller. We look at seaweed: how it grows, what lives in it, and whether it could one day feed a lot of people. | মানুষ প্রায়ই জিজ্ঞেস করেন আমরা কী করি। উত্তরে আমাদের কয়েকজন সহকর্মী তিমি নিয়ে গবেষণা করেন, আর তিমি নিয়ে আমরা প্রচুর চিঠি পাই! কিন্তু আমাদের বিষয় অনেক ছোট। আমরা দেখি সামুদ্রিক শৈবাল: কীভাবে বাড়ে, তাতে কী বাস করে, আর একদিন অনেক মানুষের খাবার হতে পারে কি না।
G Nineteen people work here all year round. In summer that number doubles, when the students arrive, and then it's hard to find a free chair at lunch. | সারা বছর এখানে উনিশজন কাজ করেন। গ্রীষ্মে ছাত্রছাত্রী এলে সংখ্যাটা দ্বিগুণ হয়, তখন দুপুরে খালি চেয়ার পাওয়া কঠিন।
G Now, a few words about today. You may take photographs everywhere, and please do touch the things on the tables. The only thing I have to ask is that you leave your drinks outside. Salt water and computers are trouble enough. | আজকের কথা একটু বলি। সব জায়গায় ছবি তুলতে পারেন, আর table-এর জিনিস ছুঁয়ে দেখুন। শুধু একটা অনুরোধ, পানীয় বাইরে রাখুন। নোনা পানি আর computer মিলেই যথেষ্ট ঝামেলা।
G If you have children with you, don't miss the boat trip at two o'clock. It's free, but there are only twelve places, so write your name on the list at the front desk before you do anything else. | সাথে বাচ্চা থাকলে দুটোর নৌকাভ্রমণ বাদ দেবেন না। বিনা পয়সায়, তবে জায়গা মাত্র বারোটা, তাই সবার আগে সামনের desk-এ তালিকায় নাম লিখুন।
N Before you hear the rest of the talk, look at the plan and at questions 6 to 10.
P 35
N Now listen and answer questions 6 to 10.
G Now please look at the plan in your hand, and I'll explain where everything is. You came in at the bottom, and we're standing in the round hall in the middle of the building. | এবার হাতের plan-টা দেখুন, কোথায় কী আছে বলে দিই। আপনারা ঢুকেছেন নিচ দিয়ে, এখন আছি building-এর মাঝখানের গোল হলে।
G If you go back towards the entrance, there's a room on each side of it. The one on your right as you come in is the shop. All the money goes to our students. The one on the left of the entrance is where we show a short film, and it starts every twenty minutes. | প্রবেশপথের দিকে ফিরে গেলে দুপাশে একটা করে ঘর। ঢোকার সময় ডানে যেটা, সেটা দোকান। সব টাকা যায় ছাত্রছাত্রীদের জন্য। প্রবেশপথের বাঁয়েরটায় আমরা ছোট একটা film দেখাই, প্রতি বিশ মিনিটে শুরু।
G The ship gallery, on the left of the hall, is closed today, I'm afraid. But straight across the hall from it, on the right-hand side, you'll find the tanks with living animals. Please don't knock on the glass. | হলের বাঁয়ের ship gallery দুঃখের বিষয় আজ বন্ধ। কিন্তু হলের ঠিক উল্টো পাশে, ডান দিকে, পাবেন জীবন্ত প্রাণীর tank। কাচে টোকা দেবেন না।
G At the back of the building are the stairs, and there's a room in each corner. In the corner to the left of the stairs you can look through our microscopes, and somebody will help you. And in the other corner, to the right of the stairs, our cook has made seaweed soup. I promise that it tastes better than it sounds. | Building-এর পেছনে সিঁড়ি, আর দুই কোণে দুটো ঘর। সিঁড়ির বাঁ দিকের কোণে আমাদের microscope-এ দেখতে পারবেন, একজন সাহায্য করবেন। আর অন্য কোণে, সিঁড়ির ডানে, আমাদের রাঁধুনি শৈবালের soup বানিয়েছেন। কথা দিচ্ছি, শুনতে যেমন, খেতে তার চেয়ে ভালো।
G That's all from me. Enjoy your day, and please ask us anything you like. | আমার কথা এটুকুই। দিনটা উপভোগ করুন, আর যা খুশি জিজ্ঞেস করুন।
P 5
N That is the end of Part 2. You now have a short time to check your answers.
P 30
`,
    [
      mcq(`
1 The building was first used as / a hotel. / a station for lifeboats. / part of a university. | B | In fact it was a station for lifeboats, and if you look up, you can still see the bell. | "In fact" corrects the guess before it. | "In fact" আগের অনুমানটা ঠিক করে দেয়।
2 The scientists at Saltby study / whales. / seaweed. / salt. | B | We look at seaweed: how it grows, what lives in it | The whales are studied in the north. | তিমি নিয়ে গবেষণা হয় উত্তরে।
3 What does the guide say about the number of workers? / It is twice as high in summer. / It has gone down since last year. / It is too small for the work. | A | In summer that number doubles, when the students arrive | Doubles means twice as high. | Doubles মানে দ্বিগুণ।
4 What must visitors not do? / take photographs / touch the things on the tables / bring in something to drink | C | The only thing I have to ask is that you leave your drinks outside. | Photographs and touching are allowed. | ছবি তোলা আর ছোঁয়া চলবে।
5 What should visitors do first if they want to go on the boat trip? / put their names on a list / pay at the front desk / come back at twelve | A | write your name on the list at the front desk before you do anything else | The trip is free. Twelve is the number of places. | ভ্রমণ বিনা পয়সায়। বারো হলো জায়গার সংখ্যা।
`),
      plan(
        "harbour-museum",
        "E",
        `
6 shop | B | The one on your right as you come in is the shop. | On your right as you come in: the right of the entrance on the plan. | ঢোকার সময় ডানে: plan-এ প্রবেশপথের ডান।
7 film | A | The one on the left of the entrance is where we show a short film | A is the room to the left of the entrance. | A হলো প্রবেশপথের বাঁয়ের ঘর।
8 living animals | C | on the right-hand side, you'll find the tanks with living animals | The ship gallery is on the left of the hall. C is across from it. | Ship gallery হলের বাঁয়ে। তার উল্টো পাশে C।
9 microscopes | D | In the corner to the left of the stairs you can look through our microscopes | The back corner on the left is D. | পেছনের বাঁ কোণটা D।
10 food | E | to the right of the stairs, our cook has made seaweed soup | The other corner is E. | অন্য কোণটা E।
`,
      ),
    ],
  ),
  listening(
    4,
    "The accident that gave us safer glass",
    "weekly-10/part-4",
    { L: ["Lecturer", "bm_fable"] },
    `
N Part 4. You will hear part of a lecture about the history of safety glass. First you have some time to look at questions 11 to 20.
P 45
N Now listen carefully and answer questions 11 to 20.
L Good afternoon. Last week we looked at discoveries that took a lifetime of planning. Today's story begins with somebody dropping a bottle. | শুভ অপরাহ্ন। গত সপ্তাহে দেখেছি এমন আবিষ্কার যাতে সারা জীবনের পরিকল্পনা লেগেছে। আজকের গল্পের শুরু একটা বোতল পড়ে যাওয়া দিয়ে।
L In nineteen oh three, a French chemist called Édouard Bénédictus was working in his laboratory. He knocked a glass flask off a high shelf. It broke, of course, but when he looked down, he was astonished. The pieces were still hanging together, almost in the shape of the flask. | উনিশশো তিন সালে Édouard Bénédictus নামের এক ফরাসি রসায়নবিদ নিজের laboratory-তে কাজ করছিলেন। উঁচু তাক থেকে একটা কাচের flask ফেলে দেন। ভাঙল তো বটেই, কিন্তু নিচে তাকিয়ে তিনি অবাক। টুকরাগুলো তখনও একসাথে ঝুলে আছে, প্রায় flask-এর আকারেই।
L He asked his assistant about it, and the young man admitted that he'd been lazy. The flask had held a liquid plastic. The liquid had dried, and the assistant had put the flask back without washing it. A thin film had stayed on the inside, and that film was now holding the pieces. Bénédictus wrote a note about it, and then, like most of us, he forgot it. | সহকারীকে জিজ্ঞেস করলে তরুণটি স্বীকার করে যে আলসেমি করেছিল। Flask-এ ছিল তরল plastic। তরলটা শুকিয়ে যায়, আর সহকারী না ধুয়েই flask-টা রেখে দেয়। ভেতরে একটা পাতলা পর্দা থেকে গিয়েছিল, সেটাই টুকরাগুলো ধরে রেখেছে। Bénédictus একটা নোট লেখেন, তারপর আমাদের বেশির ভাগের মতোই ভুলে যান।
L Some years later he read in a newspaper about road accidents in Paris. Cars were new, and so was the traffic. What surprised him was that most of the injuries weren't caused by the crash itself. They were caused by the broken windows. | কয়েক বছর পর খবরের কাগজে Paris-এর সড়ক দুর্ঘটনার কথা পড়েন। গাড়ি তখন নতুন, রাস্তার ভিড়ও নতুন। যা তাঁকে অবাক করল: বেশির ভাগ আঘাত ধাক্কার কারণে নয়। আঘাত হচ্ছিল ভাঙা জানালার কাচে।
L He remembered his flask, went back to the laboratory, and worked through the whole night. By the next evening he had made the first sheet of what we now call laminated glass. It's really a sandwich: two sheets of glass with a layer of plastic between them. They're pressed together, and then heated. | তাঁর flask-এর কথা মনে পড়ে, laboratory-তে ফিরে সারা রাত কাজ করেন। পরের সন্ধ্যার মধ্যে বানিয়ে ফেলেন প্রথম পাত, যাকে আজ বলি laminated glass। আসলে এটা একটা sandwich: দুই পাত কাচ, মাঝে plastic-এর স্তর। চেপে এক করা হয়, তারপর গরম করা হয়।
L You'd expect the car makers to welcome it. They didn't. They said that safety was the business of the driver, and that the new glass cost too much. So its first great success came somewhere quite different: in the First World War it was used for the eyepieces of gas masks. Only in the nineteen twenties, after several customers had taken a car maker to court, did it begin to appear in cars. | ভাববেন গাড়ি নির্মাতারা সাদরে নিয়েছিল। নেয়নি। তাদের কথা, নিরাপত্তা চালকের ব্যাপার, আর নতুন কাচের দাম বেশি। তাই প্রথম বড় সাফল্য আসে একেবারে অন্য জায়গায়: প্রথম বিশ্বযুদ্ধে gas mask-এর চোখের কাচে। উনিশশো বিশের দশকে, কয়েকজন ক্রেতা এক গাড়ি নির্মাতাকে আদালতে নেওয়ার পর, গাড়িতে দেখা যেতে শুরু করে।
L The early sheets had a problem, by the way. After two or three years in the sun, the plastic turned yellow, and the driver could hardly see. A clearer material was found in the nineteen thirties, and it's still in use today. | প্রথম দিকের পাতে একটা সমস্যা ছিল। দু-তিন বছর রোদে থাকলে plastic হলুদ হয়ে যেত, চালক প্রায় দেখতেই পেতেন না। উনিশশো ত্রিশের দশকে আরও স্বচ্ছ উপাদান পাওয়া যায়, যা আজও ব্যবহার হয়।
L Where do you find laminated glass now? In the front window of every car, in shop windows, and in the glass floors of tall towers. Museums use it as well, because it takes a thief several minutes to get through it, and there's another reason: the plastic keeps out the light that damages old paintings. | এখন laminated glass কোথায় পাবেন? প্রতিটা গাড়ির সামনের জানালায়, দোকানের জানালায়, আর উঁচু tower-এর কাচের মেঝেতে। Museum-ও ব্যবহার করে, কারণ চোরের ঢুকতে কয়েক মিনিট লাগে, আর আরেকটা কারণ: যে আলো পুরোনো ছবির ক্ষতি করে, plastic তা আটকে দেয়।
L So was it luck? Partly. But thousands of people have broken bottles, and only one of them stopped to ask a question. As another French scientist, Louis Pasteur, liked to say, chance helps the mind that is prepared. | তাহলে কি এটা ভাগ্য? কিছুটা। কিন্তু হাজার হাজার মানুষ বোতল ভেঙেছে, থেমে প্রশ্ন করেছে মাত্র একজন। আরেক ফরাসি বিজ্ঞানী Louis Pasteur যেমন বলতেন, সুযোগ সাহায্য করে সেই মনকে যে তৈরি।
P 5
N That is the end of the recording. You now have a short time to check your answers.
P 30
`,
    [
      flow(
        "word",
        "How the discovery was made",
        `
A flask fell from a {11}
The pieces stayed together, because nobody had cleaned it: a film of {12} was left inside
Years later Bénédictus read about accidents in a {13}
Most injuries were caused by broken {14}
He worked all {15} and made the first sheet of safety glass
`,
        `
11 | shelf | He knocked a glass flask off a high shelf. | "Knocked off" becomes "fell from". | "Knocked off" হয়েছে "fell from"।
12 | plastic | The flask had held a liquid plastic. | The liquid had dried to a thin film. | তরলটা শুকিয়ে পাতলা পর্দা হয়ে গিয়েছিল।
13 | newspaper | he read in a newspaper about road accidents in Paris | News-paper, one word. | News-paper, এক শব্দ।
14 | windows | They were caused by the broken windows. | Not by the crash itself. | ধাক্কার কারণে নয়।
15 | night | worked through the whole night | "Through the whole night" becomes "all night". | "Through the whole night" হয়েছে "all night"।
`,
      ),
      notes(
        "word",
        "Laminated glass in use",
        `
Car makers thought that it was the job of the {16} to be safe
First used widely in the eyepieces of gas {17}
Early problem: the glass went {18} in the sun
Today it is found in car windows and in the {19} of high towers
Museums use it against thieves and against {20} that harms paintings
`,
        `
16 | driver | They said that safety was the business of the driver | "Business" here means job, responsibility. | এখানে "business" মানে দায়িত্ব।
17 | masks | it was used for the eyepieces of gas masks | Plural: masks. | বহুবচন: masks।
18 | yellow | the plastic turned yellow, and the driver could hardly see | "Turned" becomes "went". Both mean became. | "Turned" হয়েছে "went"। দুটোরই অর্থ হয়ে যাওয়া।
19 | floors;floor | in the glass floors of tall towers | The shop windows come first, then the floors. | আগে দোকানের জানালা, তারপর মেঝে।
20 | light | the plastic keeps out the light that damages old paintings | "Damages" becomes "harms". | "Damages" হয়েছে "harms"।
`,
      ),
    ],
  ),
  reading(
    2,
    "The long sleep of seeds",
    `
A: A seed looks like a small dry stone, but it is closer to a parcel packed for a long journey. Inside the hard coat lies a tiny plant, complete with its first leaves, together with enough food to last until it reaches the light. What the parcel does not contain is water. A ripe seed has dried until hardly a tenth of its weight is moisture, and at that point nearly all the chemistry of life comes to a stop. The seed is not dead, but it can hardly be called alive either. It is waiting. | বীজ দেখতে ছোট শুকনো পাথরের মতো, কিন্তু আসলে লম্বা যাত্রার জন্য বাঁধা parcel-এর কাছাকাছি। শক্ত খোসার ভেতরে আছে ছোট্ট একটা গাছ, প্রথম পাতাসহ, আর আলোতে পৌঁছানো পর্যন্ত চলার মতো খাবার। Parcel-এ যা নেই তা হলো পানি। পাকা বীজ শুকিয়ে এমন হয় যে ওজনের বড়জোর দশ ভাগের এক ভাগ থাকে আর্দ্রতা, আর তখন জীবনের প্রায় সব রসায়ন থেমে যায়। বীজটা মৃত নয়, আবার জীবিতও বলা কঠিন। সে অপেক্ষা করছে।
B: How long can it wait? The answer depends on the plant. Onion seeds are seldom any good after two years, while many kinds of grass and clover will last for decades. In 1879 an American professor, William Beal, filled twenty bottles with sand and seeds and buried them on the campus of his college in Michigan. Every few years one of them is dug up, at night and in secret, so that no daylight or curious student can disturb the others. In the spring of 2021 a bottle was opened after 141 years, and some of the seeds began to grow. | কত দিন অপেক্ষা করতে পারে? উত্তর নির্ভর করে গাছের ওপর। পেঁয়াজের বীজ দুই বছর পর কমই কাজের থাকে, অথচ অনেক জাতের ঘাস আর clover কয়েক দশক টেকে। ১৮৭৯-তে মার্কিন অধ্যাপক William Beal বিশটা বোতলে বালু আর বীজ ভরে Michigan-এ নিজের college-এর চত্বরে পুঁতে রাখেন। কয়েক বছর পরপর একটা তোলা হয়, রাতে, গোপনে, যাতে দিনের আলো বা কৌতূহলী ছাত্র বাকিগুলোর ক্ষতি না করে। ২০২১-এর বসন্তে ১৪১ বছর পর একটা বোতল খোলা হয়, আর কিছু বীজ গজাতে শুরু করে।
C: Nature has gone much further than that. In the nineteen sixties, workers who were digging at the ancient fortress of Masada, near the Dead Sea, found a jar of date seeds. They lay in a drawer for forty years, until a researcher called Elaine Solowey was asked whether she would like to plant three of them. She gave them warm water and a little plant food, expecting nothing. Six weeks later the earth in one pot cracked. The seed was about two thousand years old, and the palm that grew from it, named Methuselah after the oldest man in the Bible, is now taller than a person. | প্রকৃতি এর চেয়েও অনেক দূর গেছে। উনিশশো ষাটের দশকে Dead Sea-র কাছে Masada নামের প্রাচীন দুর্গে খোঁড়ার সময় এক পাত্র খেজুরের বীজ পাওয়া যায়। চল্লিশ বছর সেগুলো এক drawer-এ পড়ে ছিল, তারপর Elaine Solowey নামের এক গবেষককে জিজ্ঞেস করা হয় তিনটা লাগিয়ে দেখবেন কি না। কিছু আশা না করেই তিনি গরম পানি আর একটু গাছের খাবার দেন। ছয় সপ্তাহ পর একটা টবের মাটি ফেটে গেল। বীজটার বয়স ছিল প্রায় দুই হাজার বছর, আর তা থেকে যে খেজুরগাছ হলো, Bible-এর সবচেয়ে বয়স্ক মানুষের নামে Methuselah, এখন তা মানুষের চেয়ে লম্বা।
D: What wakes a seed? Water is the first condition, but rarely the only one. A seed that sprouted at the first drop of rain might meet a winter that would kill it. Many plants of cool countries therefore refuse to grow until they have been through several cold weeks. Others need light, a sign that there is no tall neighbour above them. Strangest of all are certain plants of Australia and South Africa which are woken by smoke. After a fire the ground is open and rich in ash, and the smoke tells the seed that its moment has come. | কীসে বীজের ঘুম ভাঙে? পানি প্রথম শর্ত, কিন্তু কমই একমাত্র শর্ত। বৃষ্টির প্রথম ফোঁটায় গজালে সামনে এমন শীত পড়তে পারে যা মেরে ফেলবে। তাই ঠান্ডা দেশের অনেক গাছ কয়েকটা ঠান্ডা সপ্তাহ না কাটানো পর্যন্ত গজাতে চায় না। অন্যদের লাগে আলো, যার মানে ওপরে লম্বা কোনো প্রতিবেশী নেই। সবচেয়ে অদ্ভুত Australia আর দক্ষিণ আফ্রিকার কিছু গাছ, যাদের জাগায় ধোঁয়া। আগুনের পর মাটি খোলা আর ছাইয়ে সমৃদ্ধ, আর ধোঁয়া বীজকে বলে তার সময় এসেছে।
E: People have learned to use this patience. About 1,700 seed banks now exist, and the best known lies inside a mountain on the Norwegian island of Spitsbergen, far beyond the Arctic Circle. Its rooms are kept at minus eighteen degrees, and if the electricity failed, the frozen rock around them would keep the seeds cold for a long time. It holds copies, not originals: countries send a second set of what they have at home. In 2015 researchers from Syria became the first to ask for some of theirs back, because war had cut them off from their own collection in Aleppo. | মানুষ এই ধৈর্যকে কাজে লাগাতে শিখেছে। এখন প্রায় ১,৭০০ বীজ bank আছে, সবচেয়ে পরিচিতটা Arctic Circle-এর অনেক ওপরে নরওয়ের Spitsbergen দ্বীপের এক পাহাড়ের ভেতরে। ঘরগুলো রাখা হয় মাইনাস আঠারো ডিগ্রিতে, আর বিদ্যুৎ গেলেও চারপাশের জমাট পাথর অনেক দিন বীজ ঠান্ডা রাখবে। এখানে থাকে copy, আসলটা নয়: দেশগুলো নিজেদের যা আছে তার দ্বিতীয় একটা set পাঠায়। ২০১৫-তে সিরিয়ার গবেষকরা প্রথম নিজেদের কিছু বীজ ফেরত চান, কারণ যুদ্ধে Aleppo-র নিজেদের সংগ্রহে তাঁরা আর যেতে পারছিলেন না।
F: Even so, a bank is not a garden. A seed that sleeps does not change, while the world outside does: new diseases appear, and summers grow hotter. Many scientists argue that old kinds of rice and wheat should also be kept in the fields of farmers, where they can slowly adapt. A frozen seed can save what we had yesterday. Only a growing one can learn to live with tomorrow. | তবু bank আর বাগান এক নয়। ঘুমন্ত বীজ বদলায় না, অথচ বাইরের দুনিয়া বদলায়: নতুন রোগ আসে, গ্রীষ্ম আরও গরম হয়। অনেক বিজ্ঞানী বলেন, পুরোনো জাতের ধান আর গম কৃষকের মাঠেও রাখা উচিত, যেখানে তারা ধীরে ধীরে মানিয়ে নিতে পারে। জমাট বীজ বাঁচাতে পারে গতকাল যা ছিল। আগামীকালের সাথে বাঁচতে শিখতে পারে শুধু সেই বীজ যে বাড়ছে।
`,
    [
      headings(
        "F",
        `
A test that began long ago and is still going on
Why frozen seeds are not enough
What is inside, and what is missing
How to choose seeds for a garden
Signals that tell a seed to begin
A very old seed that surprised everybody
A safe place for second copies
Plants that grow without water
`,
        `
1 Paragraph A | iii | What the parcel does not contain is water. | The paragraph describes the tiny plant, its food, and the missing water. | Paragraph-টা ছোট্ট গাছ, তার খাবার আর অনুপস্থিত পানি নিয়ে।
2 Paragraph B | i | Every few years one of them is dug up, at night and in secret | The test began in 1879, and there are still bottles in the ground. | পরীক্ষা শুরু ১৮৭৯-তে, মাটিতে এখনও বোতল আছে।
3 Paragraph C | vi | The seed was about two thousand years old | She expected nothing, and it grew. | কিছুই আশা করেননি, তবু গজাল।
4 Paragraph D | v | What wakes a seed? | Water, cold, light and smoke are the signals. | পানি, ঠান্ডা, আলো আর ধোঁয়া হলো সংকেত।
5 Paragraph E | vii | It holds copies, not originals | Countries send a second set to the mountain. | দেশগুলো দ্বিতীয় একটা set পাহাড়ে পাঠায়।
6 Paragraph F | ii | Even so, a bank is not a garden. | A sleeping seed does not change, but the world does. | ঘুমন্ত বীজ বদলায় না, কিন্তু দুনিয়া বদলায়।
`,
      ),
      tfng(`
7 Seeds of onions usually live longer than those of clover. | FALSE | Onion seeds are seldom any good after two years, while many kinds of grass and clover will last for decades. | It is the other way round. | ব্যাপারটা উল্টো।
8 Beal's bottles are taken out of the ground in the dark. | TRUE | Every few years one of them is dug up, at night and in secret | At night, so that daylight does not reach the others. | রাতে, যাতে দিনের আলো বাকিগুলোতে না পড়ে।
9 All three of the seeds that Elaine Solowey planted began to grow. | NOT GIVEN | Six weeks later the earth in one pot cracked. | We hear about one pot. The text says nothing about the other two. | একটা টবের কথা আছে। বাকি দুটোর কথা লেখা নেই।
10 The seeds in Spitsbergen would quickly become warm without electricity. | FALSE | the frozen rock around them would keep the seeds cold for a long time | The rock would keep them cold. | পাথরই ঠান্ডা রাখত।
`),
      sentences(
        "wordFromPassage",
        `
Some plants in Australia begin to grow after there has been {11}.
Researchers from Syria could not reach their seeds because of {12}.
Old kinds of rice should also grow with farmers, so that they can {13} to new conditions.
`,
        `
11 | smoke | certain plants of Australia and South Africa which are woken by smoke | "Woken by" becomes "begin to grow after". | "Woken by" হয়েছে "begin to grow after"।
12 | war | war had cut them off from their own collection in Aleppo | "Cut off from" means could not reach. | "Cut off from" মানে পৌঁছাতে না পারা।
13 | adapt | where they can slowly adapt | Adapt: change so that one fits new conditions. | Adapt মানে নতুন অবস্থার সাথে মানিয়ে নেওয়া।
`,
      ),
    ],
  ),
];
