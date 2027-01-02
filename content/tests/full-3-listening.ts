import type { ListeningSection } from "@/features/tests/types";

import { listening, matching, mcq, notes, plan, table, two } from "./write";

/* Full Test 3, Listening. */

export const listening3: ListeningSection[] = [
  listening(
    1,
    "Hiring bicycles",
    "full-3/part-1",
    { A: ["Assistant", "bf_isabella"], M: ["Mr Lowe", "bm_fable"] },
    `
N Part 1. You will hear a man telephoning a shop to ask about hiring bicycles for his family. First, you have some time to look at questions 1 to 6.
P 30
N Now listen carefully, and answer questions 1 to 6.
P 1.5
A Coastline Cycles, good morning. | Coastline Cycles, সুপ্রভাত।
M Good morning. We're coming to the island for a week in July, and we'd like to hire some bicycles. There are four of us. Could you tell me what you have? | সুপ্রভাত। জুলাইয়ে এক সপ্তাহের জন্য দ্বীপে আসছি, কয়েকটা সাইকেল ভাড়া নিতে চাই। আমরা চারজন। কী কী আছে বলবেন?
A Of course. How old are the children? | অবশ্যই। বাচ্চাদের বয়স কত?
M Our son is twelve, and our daughter's only three. | ছেলের বারো, মেয়ের মাত্র তিন।
A Right. Well, for you and your son I'd suggest our touring bike. It's light, and it has twenty-one gears, so the hills are no problem. That's fourteen pounds a day. | আচ্ছা। আপনার আর ছেলের জন্য আমাদের touring bike-এর কথা বলব। হালকা, একুশটা gear, তাই পাহাড়ে অসুবিধা নেই। দিনে চৌদ্দ পাউন্ড।
M Is that the price for a child as well? | বাচ্চার জন্যও কি একই দাম?
A Under sixteen it's half price. So seven pounds. | ষোলোর নিচে অর্ধেক। তাই সাত পাউন্ড।
M Oh, good. My wife isn't very sporty, I should say. She had a bad knee last winter. | বাহ। বলে রাখি, আমার স্ত্রী তেমন খেলাধুলার মানুষ নন। গত শীতে হাঁটুতে ব্যথা ছিল।
A Then she might like an electric one. It has a motor that helps when you push the pedals. It's twenty-six pounds a day, and it comes with a basket at the front, which is nice for shopping. | তাহলে electric-টা তাঁর ভালো লাগতে পারে। Pedal চাপলে motor সাহায্য করে। দিনে ছাব্বিশ পাউন্ড, সামনে একটা ঝুড়ি থাকে, বাজারের জন্য ভালো।
M She'll love that. How far does it go before it's empty? | ওর খুব পছন্দ হবে। Charge শেষ হওয়ার আগে কত দূর যায়?
A About sixty kilometres. You can't ride further than that in a day here, the island isn't big enough. But you have to charge the battery every night. Most hotels let you do that. | প্রায় ষাট কিলোমিটার। এখানে দিনে তার বেশি চালানোও যায় না, দ্বীপ অত বড় নয়। তবে প্রতি রাতে battery charge দিতে হয়। বেশির ভাগ hotel-এ করতে দেয়।
M We're staying on a camp site, but I think they have electricity. And what about our daughter? She can't ride yet. | আমরা camp site-এ থাকব, তবে মনে হয় বিদ্যুৎ আছে। আর মেয়েটা? ও এখনও চালাতে পারে না।
A You can have a child's seat behind you, that's four pounds. Or a trailer, a little wagon that you pull along. It costs nine, but it has a roof, so she stays dry when it rains. | আপনার পেছনে বাচ্চার সিট নিতে পারেন, চার পাউন্ড। অথবা trailer, ছোট একটা গাড়ি, টেনে নেওয়া যায়। নয় পাউন্ড, তবে ছাদ আছে, বৃষ্টিতে ও শুকনো থাকবে।
M And she could sleep in it. I think we'll take the trailer. | আর ভেতরে ঘুমাতেও পারবে। Trailer-টাই নেব।
N Before you hear the rest of the conversation, you have some time to look at questions 7 to 10.
P 25
N Now listen, and answer questions 7 to 10.
P 1.5
M Is there anything else that we have to pay for? | আর কিছুর জন্য টাকা দিতে হবে?
A Locks and lights are free. Helmets are two pounds each for the whole week. Children have to wear one here, by the way. It's the law on the island. | তালা আর বাতি বিনা পয়সায়। Helmet পুরো সপ্তাহের জন্য দুই পাউন্ড করে। এখানে বাচ্চাদের পরতেই হয়। দ্বীপের আইন।
M We've got our own, thank you. What happens if something breaks? | আমাদের নিজেদের আছে, ধন্যবাদ। কিছু ভেঙে গেলে?
A You ring us, and somebody comes out with a van. It usually takes less than an hour. You'll find the number on a sticker under the saddle. | আমাদের ফোন করবেন, কেউ van নিয়ে চলে আসবে। সাধারণত এক ঘণ্টাও লাগে না। Saddle-এর নিচে sticker-এ নম্বর পাবেন।
M That sounds good. Can we pick them up when we get off the boat? | ভালো শোনাচ্ছে। নৌকা থেকে নেমেই নিতে পারব?
A Yes, our shop is right at the harbour, next to the bank. We open at nine. In July it gets very full, though, so I'd book now if I were you. I need your name and ten per cent of the price. | হ্যাঁ, দোকানটা একদম বন্দরেই, bank-এর পাশে। নয়টায় খুলি। তবে জুলাইয়ে খুব ভিড়, আপনার জায়গায় হলে এখনই booking করতাম। নাম আর দামের দশ শতাংশ লাগবে।
M Fine. And is there a route that you'd recommend for the first day? Something easy? | বেশ। প্রথম দিনের জন্য কোনো পথ বলবেন? সহজ কিছু?
A Take the old railway line. There are no cars on it, it's completely flat, and it ends at a lighthouse with a café. The ice cream there is famous. | পুরোনো রেললাইনটা নিন। গাড়ি নেই, একদম সমতল, আর শেষ হয় একটা বাতিঘরে, সাথে café। ওখানকার ice cream বিখ্যাত।
M Perfect. Well, my name's David Lowe, that's L, O, W, E. | দারুণ। আমার নাম David Lowe, L, O, W, E।
P 5
N That is the end of Part 1. You now have a short time to check your answers.
P 30
`,
    [
      table(
        "wordOrNumber",
        "Coastline Cycles: prices and information",
        `
What | Price for a day | Good to know
touring bike | £{1}, half price for children | easy on the {2}
electric bike | £{3} | has a {4} at the front; charge the {5} at night
trailer for a small child | £9 | has a {6}
`,
        `
1 | 14 | That's fourteen pounds a day. | Fourteen, not forty. Listen to the end of the word. | Fourteen, forty নয়। শব্দের শেষটা শুনুন।
2 | hills;hill | so the hills are no problem | "No problem" becomes "easy". | "No problem" হয়েছে "easy"।
3 | 26 | It's twenty-six pounds a day | Seven pounds is the price for the boy. | সাত পাউন্ড ছেলের সাইকেলের দাম।
4 | basket | it comes with a basket at the front | It is useful for shopping. | বাজারের জন্য কাজে লাগে।
5 | battery | you have to charge the battery every night | Two t's in battery. | Battery-তে দুটো t।
6 | roof | It costs nine, but it has a roof | The child stays dry under it. | এর নিচে বাচ্চা শুকনো থাকে।
`,
      ),
      notes(
        "word",
        "Before you start",
        `
Children must wear a {7} on the island
The telephone number for help is under the {8}
The shop is at the harbour, beside the {9}
An easy route follows an old {10} and ends at a lighthouse
`,
        `
7 | helmet | Helmets are two pounds each for the whole week. | It is the law on the island. | দ্বীপের আইন।
8 | saddle | You'll find the number on a sticker under the saddle. | The saddle is the seat of a bicycle. | Saddle মানে সাইকেলের সিট।
9 | bank | our shop is right at the harbour, next to the bank | "Next to" becomes "beside". | "Next to" হয়েছে "beside"।
10 | railway;railroad | Take the old railway line. | There are no cars and no hills. | গাড়ি নেই, পাহাড়ও নেই।
`,
      ),
    ],
  ),
  listening(
    2,
    "A day at Kingsmoor Farm",
    "full-3/part-2",
    { F: ["Farmer", "am_michael"] },
    `
N Part 2. You will hear a farmer talking to a group of visitors at a farm museum. First, you have some time to look at questions 11 to 14.
P 30
N Now listen carefully, and answer questions 11 to 14.
P 1.5
F Morning, everyone, and welcome to Kingsmoor Farm. My name's Jack Prior. My family has worked this land for five generations, and eleven years ago we opened the gate to visitors. | সুপ্রভাত সবাইকে, Kingsmoor Farm-এ স্বাগতম। আমি Jack Prior। পাঁচ প্রজন্ম ধরে আমার পরিবার এই জমিতে কাজ করছে, আর এগারো বছর আগে দর্শকদের জন্য gate খুলে দিই।
F People think we did it for the money, and I won't say that the money doesn't help. But it started with a school class. A little girl stood in our field and asked me which tree the potatoes grew on. I went home and told my wife that we had to do something. | মানুষ ভাবে টাকার জন্য করেছি, আর টাকা কাজে লাগে না তা বলব না। কিন্তু শুরু একটা স্কুলের class দিয়ে। ছোট্ট এক মেয়ে আমাদের মাঠে দাঁড়িয়ে জিজ্ঞেস করল আলু কোন গাছে ধরে। বাড়ি গিয়ে স্ত্রীকে বললাম, কিছু একটা করতেই হবে।
F So this isn't a zoo, and it isn't a museum behind glass either. It's a farm where we work as people did in the nineteen thirties. We have no tractors. Everything heavy is pulled by horses, and if you come in August, you can help us to bring in the wheat. | তাই এটা চিড়িয়াখানা নয়, কাচের পেছনের museum-ও নয়। এটা এমন খামার যেখানে আমরা উনিশশো ত্রিশের দশকের মতো কাজ করি। Tractor নেই। ভারী সব টানে ঘোড়া, আর আগস্টে এলে গম তুলতে সাহায্য করতে পারবেন।
F Now, two things for your safety. You may feed the animals, but only with the food that we sell at the entrance. Last year somebody gave our goat a sandwich, paper and all, and she was ill for a week. And please wash your hands before you eat. There are taps outside every building. | নিরাপত্তার জন্য দুটো কথা। প্রাণীদের খাওয়াতে পারেন, তবে শুধু প্রবেশপথে আমরা যা বিক্রি করি তা-ই। গত বছর কেউ আমাদের ছাগলকে কাগজসুদ্ধ sandwich খাইয়েছিল, এক সপ্তাহ অসুস্থ ছিল। আর খাওয়ার আগে হাত ধোবেন। প্রতিটা building-এর বাইরে কল আছে।
F Today is a good day, because at half past eleven our blacksmith is coming to put new shoes on two of the horses. That only happens every six weeks, so don't miss it. The milking is at four, as always, and the bread comes out of the oven at one. | আজ ভালো দিন, কারণ সাড়ে এগারোটায় আমাদের কামার দুটো ঘোড়ার নতুন খুর লাগাতে আসছেন। এটা মাত্র ছয় সপ্তাহে একবার হয়, তাই বাদ দেবেন না। দুধ দোয়ানো চারটায়, বরাবরের মতো, আর একটায় রুটি oven থেকে বেরোয়।
N Before you hear the rest of the talk, look at the plan and at questions 15 to 20.
P 35
N Now listen, and answer questions 15 to 20.
P 1.5
F Let me show you where things are. Have a look at your plan. We're standing at the gate, at the bottom. The path goes straight up from here to the pond in the middle, and around the pond you'll find everything else. | কোথায় কী আছে দেখাই। Plan-টা দেখুন। আমরা আছি gate-এ, নিচে। পথটা এখান থেকে সোজা গেছে মাঝখানের পুকুরে, আর পুকুরের চারপাশেই বাকি সব।
F Before you reach the pond, there's a small building on the left of the path. That's where you can leave your bags. And opposite it, on the right-hand side of the path, is the bakery. Your nose will find it. | পুকুরে পৌঁছানোর আগে পথের বাঁয়ে ছোট একটা building। ওখানে ব্যাগ রাখতে পারেন। তার উল্টো দিকে, পথের ডান পাশে, bakery। নাকই খুঁজে নেবে।
F The horses live on the west side of the pond, in the long building. It's the one closest to the water, because they drink a lot. | ঘোড়ারা থাকে পুকুরের পশ্চিম পাশে, লম্বা building-টায়। পানির সবচেয়ে কাছে ওটাই, কারণ ওরা অনেক পানি খায়।
F If you walk past the horses to the corner at the top on the left, you come to an old cottage with a garden. We've left it as it was when my great-grandmother lived there, with her bed, her stove and her radio. | ঘোড়াদের পার হয়ে ওপরের বাঁ কোণে গেলে বাগানওয়ালা পুরোনো একটা কুটির। আমার প্রপিতামহীর সময়ে যেমন ছিল তেমনই রেখেছি, তাঁর খাট, চুলা আর radio সহ।
F Straight ahead, behind the pond, is the big barn. It's the largest building on the farm. We use it for the film about the year on the farm, every hour on the hour. | সোজা সামনে, পুকুরের পেছনে, বড় গোলাঘর। খামারের সবচেয়ে বড় building। খামারের এক বছর নিয়ে film দেখাই ওখানে, প্রতি ঘণ্টায়।
F And then the children always ask for the baby animals. They're on the east side, but not right by the water. Follow the path to the right of the pond, go through the little gate in the fence, and they're behind it. Please close the gate after you, or we'll be running after lambs all afternoon. | আর বাচ্চারা সবসময় প্রাণীদের ছানা খোঁজে। ওরা পূর্ব পাশে, তবে একদম পানির ধারে নয়। পুকুরের ডানের পথ ধরে যান, বেড়ার ছোট gate পেরোলে তার পেছনে। যাওয়ার পর gate বন্ধ করবেন, নইলে সারা বিকেল ভেড়ার ছানার পেছনে দৌড়াতে হবে।
P 5
N That is the end of Part 2. You now have a short time to check your answers.
P 30
`,
    [
      mcq(`
11 Why did the family open the farm to visitors? / They needed more money. / A school asked them to. / A child knew nothing about food. | C | asked me which tree the potatoes grew on | The girl thought that potatoes grow on trees. | মেয়েটা ভেবেছিল আলু গাছে ধরে।
12 What is special about Kingsmoor Farm? / It uses old ways of working. / It has rare animals. / It is the oldest farm in the area. | A | It's a farm where we work as people did in the nineteen thirties. | Horses do the work of tractors. | Tractor-এর কাজ করে ঘোড়া।
13 Visitors may give the animals / bread from the bakery. / food that is sold at the farm. / nothing at all. | B | only with the food that we sell at the entrance | A goat fell ill after a sandwich. | Sandwich খেয়ে একটা ছাগল অসুস্থ হয়েছিল।
14 Which event does not happen every day? / the milking / the baking / the work with the horses' shoes | C | That only happens every six weeks, so don't miss it. | The blacksmith comes every six weeks. | কামার আসেন ছয় সপ্তাহে একবার।
`),
      plan(
        "kingsmoor-farm",
        "H",
        `
15 place for bags | C | there's a small building on the left of the path | It comes before the pond, on the left. | পুকুরের আগে, বাঁ দিকে।
16 bakery | F | opposite it, on the right-hand side of the path, is the bakery | Opposite the place for bags. | ব্যাগ রাখার জায়গার উল্টো দিকে।
17 horses | A | The horses live on the west side of the pond, in the long building. | West is on the left of the plan. | Plan-এ পশ্চিম মানে বাঁ দিক।
18 old cottage | G | to the corner at the top on the left, you come to an old cottage with a garden | Go past the horses to the top corner. | ঘোড়াদের পার হয়ে ওপরের কোণ।
19 film | B | We use it for the film about the year on the farm | The big barn is straight ahead, behind the pond. | বড় গোলাঘর সোজা সামনে, পুকুরের পেছনে।
20 young animals | H | go through the little gate in the fence, and they're behind it | D and E are before the fence, H is behind it. | D আর E বেড়ার আগে, H পেছনে।
`,
      ),
    ],
  ),
  listening(
    3,
    "A study of an island",
    "full-3/part-3",
    { T: ["Dr Reid", "bf_emma"], L: ["Leo", "am_puck"], N2: ["Nadia", "af_bella"] },
    `
N Part 3. You will hear two geography students, Nadia and Leo, talking to their tutor, Dr Reid, about a study of tourism on an island. First, you have some time to look at questions 21 to 25.
P 35
N Now listen carefully, and answer questions 21 to 25.
P 1.5
T So, you're back from Sanna. Did you enjoy it? | তাহলে Sanna থেকে ফিরলে। ভালো লাগল?
L It was fantastic, although we didn't sleep much. We'd planned to speak to fifty visitors and fifty people who live there. | দারুণ ছিল, যদিও ঘুম হয়নি তেমন। ভেবেছিলাম পঞ্চাশজন পর্যটক আর পঞ্চাশজন বাসিন্দার সাথে কথা বলব।
N2 The visitors were easy. They were sitting in cafés, and they loved to talk. But the islanders were always working. In the end we only got thirty-one. | পর্যটকরা সহজ ছিল। Café-তে বসে থাকত, কথা বলতে ভালোবাসত। কিন্তু দ্বীপের মানুষ সবসময় কাজে। শেষে পেলাম মাত্র একত্রিশজন।
T That's not bad at all. Did you do what I suggested, and go out on the fishing boats? | মোটেই খারাপ নয়। আমার কথামতো মাছ ধরার নৌকায় গিয়েছিলে?
L Nadia did. I get sick on a bus! | Nadia গিয়েছিল। আমার তো bus-এই বমি আসে!
N2 It was the best morning of the trip. The men had nothing else to do while they waited for the nets, so they told me everything. | সফরের সেরা সকাল ছিল। জালের জন্য অপেক্ষায় ওদের আর কোনো কাজ ছিল না, তাই সব বলেছে।
T Good. And what was the biggest surprise? | বেশ। সবচেয়ে বড় চমক কী ছিল?
L Well, we'd expected the islanders to complain about noise and rubbish. They hardly mentioned them. What they talked about was houses. People from the city buy them for the summer, and the young families can't afford to stay. | ভেবেছিলাম দ্বীপের মানুষ শব্দ আর ময়লা নিয়ে অভিযোগ করবে। ওসব প্রায় বলেইনি। বলেছে বাড়ির কথা। শহরের মানুষ গরমের ছুটির জন্য কিনে নেয়, আর তরুণ পরিবারগুলোর থাকার সামর্থ্য থাকে না।
N2 The school had eighty children ten years ago. Now there are twenty-six, and it may have to close. | দশ বছর আগে স্কুলে আশিজন বাচ্চা ছিল। এখন ছাব্বিশ, বন্ধও হয়ে যেতে পারে।
T That's a strong example. Put it at the beginning of your report. Numbers like that make people read on. | জোরালো উদাহরণ। Report-এর শুরুতে দাও। এমন সংখ্যা মানুষকে পড়িয়ে নেয়।
L We were going to begin with the history of the island. | আমরা দ্বীপের ইতিহাস দিয়ে শুরু করতে যাচ্ছিলাম।
T Everybody begins with the history! Keep it to half a page, and move it to the second chapter. | সবাই ইতিহাস দিয়েই শুরু করে! আধা পৃষ্ঠায় রাখো, দ্বিতীয় অধ্যায়ে নিয়ে যাও।
N2 And could we use photographs? I've taken about three hundred. | ছবি দেওয়া যাবে? প্রায় তিনশো তুলেছি।
T Five or six at the most, and only if you've asked the people in them. But you really must include a map. I can't follow you from one village to the next without one. | বড়জোর পাঁচ-ছয়টা, আর ছবির মানুষদের অনুমতি থাকলে। তবে একটা map অবশ্যই দিতে হবে। ওটা ছাড়া এক গ্রাম থেকে আরেক গ্রামে তোমাদের সাথে যেতে পারি না।
L OK, I'll draw one. | আচ্ছা, আমি একটা এঁকে দেব।
N Before you hear the rest of the conversation, you have some time to look at questions 26 to 30.
P 30
N Now listen, and answer questions 26 to 30.
P 1.5
T Now let's talk about the ideas for the future. You've collected some from the islanders, haven't you? What do you think of them? | এবার ভবিষ্যতের ভাবনাগুলো নিয়ে কথা বলি। দ্বীপের মানুষদের কাছ থেকে কিছু জোগাড় করেছ, তাই না? কী মনে হয়?
N2 Five main ones. The first was to limit the number of cars that can come over on the ferry. | প্রধান পাঁচটা। প্রথমটা, ferry-তে কত গাড়ি আসতে পারবে তা সীমিত করা।
L We both think that's sensible. Other islands have done it for years, and the visitors got used to it. | আমাদের দুজনেরই মনে হয় এটা যুক্তিসঙ্গত। অন্য দ্বীপগুলো বহু বছর ধরে করছে, পর্যটকরা মানিয়ে নিয়েছে।
N2 Then a tax for everybody who stays the night. Two euros or so. I was against it at first, but it would pay for the school. | তারপর রাত কাটানো প্রত্যেকের জন্য কর। দুই euro-র মতো। প্রথমে বিরুদ্ধে ছিলাম, কিন্তু এতে স্কুলের খরচ উঠে আসবে।
L But who'd collect it? Half of the rooms aren't even registered. It would cost more than it brings in. | কিন্তু তুলবে কে? অর্ধেক ঘর তো নিবন্ধিতই নয়। যা আসবে তার চেয়ে খরচ বেশি।
T So you disagree about that one. That's fine, say so in the report. What else? | তাহলে এটা নিয়ে তোমাদের মত আলাদা। অসুবিধা নেই, report-এ তাই লেখো। আর কী?
N2 A new harbour for the big cruise ships. The shop owners love the idea. | বড় cruise ship-এর জন্য নতুন বন্দর। দোকানদাররা ভাবনাটা খুব পছন্দ করেন।
L Two thousand people for three hours, who eat on board and buy a postcard? No, thank you. | তিন ঘণ্টার জন্য দুই হাজার মানুষ, যারা জাহাজেই খায় আর একটা postcard কেনে? না, ধন্যবাদ।
N2 For once I'm with Leo. It would spoil the one thing that people come for. | একবারের জন্য আমি Leo-র সাথে। মানুষ যে জিনিসটার জন্য আসে সেটাই নষ্ট হবে।
T And the houses? | আর বাড়িগুলো?
L Somebody suggested a law that says a house can only be sold to people who live there all year. | কেউ একজন এমন আইনের কথা বলেছেন যে বাড়ি শুধু সারা বছর ওখানে থাকে এমন মানুষের কাছেই বিক্রি করা যাবে।
N2 I loved that, until a lawyer told us that the courts would never allow it. | খুব ভালো লেগেছিল, যতক্ষণ না এক উকিল বললেন আদালত কখনো মানবে না।
L Yes, sadly it isn't possible. We've both dropped it. | হ্যাঁ, দুঃখের বিষয়, সম্ভব নয়। দুজনেই বাদ দিয়েছি।
N2 The last idea was a winter festival, to bring visitors when the hotels are empty. I think it would work. There's the music, and the storms are beautiful. | শেষ ভাবনা শীতের একটা উৎসব, যাতে hotel খালি থাকার সময় পর্যটক আসে। আমার মনে হয় চলবে। গান আছে, আর ঝড়গুলোও সুন্দর।
L Hm. We haven't any numbers for the winter, though. I really can't say. | হুম। শীতের তো কোনো সংখ্যা আমাদের নেই। সত্যিই বলতে পারছি না।
T Then find some before you write about it. | তাহলে লেখার আগে কিছু খুঁজে বের করো।
P 5
N That is the end of Part 3. You now have a short time to check your answers.
P 30
`,
    [
      mcq(`
21 What was difficult for the students on the island? / finding a place to sleep / getting enough islanders to speak / talking to the visitors | B | But the islanders were always working. | They wanted fifty and got thirty-one. | চেয়েছিল পঞ্চাশ, পেল একত্রিশ।
22 Why was the morning on the boat useful? / The fishermen had time to talk. / Nadia learned to use a net. / The weather was good for photographs. | A | The men had nothing else to do while they waited for the nets, so they told me everything. | They were waiting, so they had time. | অপেক্ষায় ছিল, তাই সময় ছিল।
23 What worried the islanders most? / noise / rubbish / the price of houses | C | the young families can't afford to stay | City people buy the houses, and young families have to leave. | শহরের মানুষ বাড়ি কেনে, তরুণ পরিবারকে চলে যেতে হয়।
`),
      two(
        "Which TWO things does Dr Reid want the students to do in the report?",
        `
add a map
write more about history
use as many photographs as possible
leave out the second chapter
begin with the school
`,
        `
24 | A | But you really must include a map. | Only five or six photographs, and half a page of history. | ছবি মাত্র পাঁচ-ছয়টা, ইতিহাস আধা পৃষ্ঠা।
25 | E | Put it at the beginning of your report. | "It" is the example of the school with fewer and fewer children. | "It" মানে স্কুলের উদাহরণ, যেখানে বাচ্চা কমছে।
`,
      ),
      matching(
        ["What do the students think of each idea?", "প্রতিটা ভাবনা নিয়ে ছাত্রদের মত কী?"],
        `
They both like it.
They both dislike it.
Only Nadia is in favour.
Only Leo is in favour.
They agree that it cannot be done.
`,
        `
26 fewer cars on the ferry | A | We both think that's sensible. | Both of them find it a good idea. | দুজনেরই ভালো ভাবনা মনে হয়।
27 a tax for every night | C | I was against it at first, but it would pay for the school. | Nadia has changed her mind. Leo thinks that it costs too much. | Nadia মত বদলেছে। Leo-র মতে খরচ বেশি।
28 a harbour for big ships | B | For once I'm with Leo. | Leo says no, and Nadia agrees with him. | Leo না বলে, Nadia একমত।
29 a law about selling houses | E | Yes, sadly it isn't possible. We've both dropped it. | The courts would not allow it. | আদালত মানবে না।
30 a festival in winter | C | I think it would work. | Leo cannot say, because there are no numbers. | সংখ্যা নেই বলে Leo বলতে পারছে না।
`,
      ),
    ],
  ),
  listening(
    4,
    "The mystery of the eel",
    "full-3/part-4",
    { S: ["Lecturer", "bf_isabella"] },
    `
N Part 4. You will hear part of a lecture about the life of the European eel. First, you have some time to look at questions 31 to 40.
P 45
N Now listen carefully, and answer questions 31 to 40.
P 1.5
S Good afternoon. In this course we've met animals from the bottom of the ocean and from the tops of mountains. Today's animal may have crossed your path in a muddy ditch. And yet nobody has ever seen it do the most important thing in its life. I'm speaking of the eel. | শুভ অপরাহ্ন। এই course-এ মহাসাগরের তলা আর পাহাড়ের চূড়ার প্রাণীদের সাথে দেখা হয়েছে। আজকের প্রাণীটা হয়তো কাদাভরা কোনো নালায় আপনার সামনে পড়েছে। অথচ জীবনের সবচেয়ে জরুরি কাজটা করতে কেউ তাকে কখনো দেখেনি। বলছি eel, মানে বাইন মাছের কথা।
S For more than two thousand years people asked the same question. Where do young eels come from? Aristotle cut many of them open and found no eggs, so he decided that they were born from mud. Others believed that they grew from the hairs of horses. As late as the eighteen seventies, a young student in Trieste examined four hundred eels to find the male organs, and gave up. His name was Sigmund Freud, and he then turned to easier subjects, such as the human mind. | দুই হাজার বছরের বেশি সময় ধরে মানুষ একই প্রশ্ন করেছে। বাইনের বাচ্চা আসে কোথা থেকে? Aristotle অনেকগুলো কেটে দেখে ডিম পাননি, তাই ধরে নেন এরা কাদা থেকে জন্মায়। অন্যরা ভাবত ঘোড়ার লোম থেকে। আঠারোশো সত্তরের দশকেও Trieste-এ এক তরুণ ছাত্র পুরুষ অঙ্গ খুঁজতে চারশো বাইন পরীক্ষা করে হাল ছেড়ে দেন। তাঁর নাম Sigmund Freud, এরপর তিনি আরও সহজ বিষয়ে যান, যেমন মানুষের মন।
S The answer came from a Danish scientist, Johannes Schmidt. He knew that a tiny fish, flat and clear like a leaf, was really a baby eel. So he had a simple idea. If I keep looking for smaller and smaller ones, he thought, I'll get closer to the place where they're born. It took him nearly twenty years. He asked the captains of trading ships to pull nets behind them, and in nineteen twenty-two he could draw his conclusion. The smallest eels of all came from the Sargasso Sea, a warm part of the Atlantic that's full of floating seaweed, thousands of kilometres from Europe. | উত্তর আসে Danish বিজ্ঞানী Johannes Schmidt-এর কাছ থেকে। তিনি জানতেন, পাতার মতো চ্যাপ্টা আর স্বচ্ছ ছোট্ট এক মাছ আসলে বাইনের বাচ্চা। তাঁর ভাবনাটা ছিল সহজ। আরও ছোট, আরও ছোট খুঁজতে থাকলে জন্মের জায়গার কাছে পৌঁছাব। প্রায় বিশ বছর লাগে। বাণিজ্য জাহাজের captain-দের পেছনে জাল টানতে বলেন, আর উনিশশো বাইশে সিদ্ধান্তে পৌঁছান। সবচেয়ে ছোট বাইন আসে Sargasso Sea থেকে, Atlantic-এর উষ্ণ এক অংশ, ভাসমান শৈবালে ভরা, Europe থেকে হাজার হাজার কিলোমিটার দূরে।
S So this is the life of an eel, as far as we know it. The eggs open in the Sargasso Sea. The young are carried to Europe by the current, and that takes two years or more. Near the coast they change for the first time. They become long and round, but they're still as clear as glass, and that's why they're called glass eels. Then they swim up the rivers and turn brown. | তাহলে বাইনের জীবন, যতটা জানি। Sargasso Sea-তে ডিম ফোটে। স্রোত বাচ্চাদের Europe-এ নিয়ে আসে, দুই বছর বা তারও বেশি লাগে। উপকূলের কাছে প্রথমবার রূপ বদলায়। লম্বা আর গোল হয়, কিন্তু তখনও কাচের মতো স্বচ্ছ, তাই নাম glass eel। তারপর নদী বেয়ে ওঠে, আর বাদামি হয়ে যায়।
S They may live there for ten, twenty, even fifty years. They hunt at night and hide during the day. An eel can leave the water when it has to, and cross a wet field, because it can breathe through its skin. | সেখানে দশ, বিশ, এমনকি পঞ্চাশ বছর থাকতে পারে। রাতে শিকার করে, দিনে লুকায়। দরকার হলে পানি ছেড়ে ভেজা মাঠ পার হতে পারে, কারণ চামড়া দিয়ে শ্বাস নিতে পারে।
S And then, one autumn night, usually when there's no moon and the rivers are high, something calls it home. Its eyes grow larger, for the darkness of the deep sea. It turns silver. Its stomach disappears, because from now on it won't eat again. It lives on the fat that it has saved, and it swims six thousand kilometres to the place where it was born. There, we suppose, it lays its eggs and dies. We suppose, because no one has ever caught an adult eel on the spot. | তারপর শরতের এক রাতে, সাধারণত যখন চাঁদ নেই আর নদী ভরা, কিছু একটা তাকে ঘরে ডাকে। গভীর সাগরের অন্ধকারের জন্য চোখ বড় হয়। গা রুপালি হয়। পেট মিলিয়ে যায়, কারণ আর সে খাবে না। জমানো চর্বিতে বাঁচে, আর ছয় হাজার কিলোমিটার সাঁতরে যায় জন্মের জায়গায়। সেখানে, আমরা ধরে নিই, ডিম পেড়ে মারা যায়। ধরে নিই, কারণ ওখানে কেউ কখনো পূর্ণবয়স্ক বাইন ধরেনি।
S Sadly, there's another reason why eels are in the news. The number of glass eels that reach Europe has fallen by more than ninety per cent since about nineteen eighty. Nobody is sure why. Dams block their way up the rivers. A worm that came with eels from Asia damages the organ that they need for deep water. And they're worth more by weight than silver, so a great many are smuggled out of Europe in suitcases. | দুঃখের বিষয়, বাইন খবরে আসার আরেকটা কারণ আছে। Europe-এ পৌঁছানো glass eel-এর সংখ্যা উনিশশো আশির দিক থেকে নব্বই শতাংশেরও বেশি কমেছে। কারণ কেউ নিশ্চিত নয়। বাঁধ নদীতে ওঠার পথ আটকায়। এশিয়ার বাইনের সাথে আসা এক কৃমি গভীর পানির জন্য দরকারি অঙ্গটা নষ্ট করে। আর ওজনে এদের দাম রুপার চেয়েও বেশি, তাই প্রচুর বাইন suitcase-এ Europe থেকে পাচার হয়।
S What can be done? In many rivers, dams now have a kind of ladder, a wet slope covered with brushes, and volunteers count the young eels that climb it at night. It's slow work. But I like the thought that we're helping an animal that still hasn't told us its secret. | কী করা যায়? অনেক নদীতে বাঁধে এখন এক ধরনের মই আছে, brush দিয়ে ঢাকা ভেজা ঢাল, আর রাতে সেটা বেয়ে ওঠা বাচ্চা বাইন স্বেচ্ছাসেবকরা গোনেন। ধীর কাজ। তবু ভাবতে ভালো লাগে, এমন এক প্রাণীকে সাহায্য করছি যে এখনও তার রহস্য আমাদের বলেনি।
P 5
N That is the end of the recording. You now have a short time to check your answers.
P 30
`,
    [
      notes(
        "word",
        "The European eel",
        `
# Old ideas
Aristotle thought that eels were born from {31}
# Schmidt's search
A baby eel looks like a {32}
He was helped by the captains of ships with {33}
He found the smallest ones in a part of the Atlantic with a lot of {34}
# Life of an eel
The young are brought to Europe by the {35}
On land, an eel breathes through its {36}
Before the journey back, its {37} become bigger
It no longer eats, and uses the {38} in its body
# Why there are fewer eels
The way is blocked by {39}
Many are taken out of Europe illegally
A kind of {40} helps young eels to climb
`,
        `
31 | mud | so he decided that they were born from mud | Others thought of the hairs of horses. | অন্যরা ভাবত ঘোড়ার লোম।
32 | leaf | flat and clear like a leaf | Leaf, and in the plural leaves. | Leaf, বহুবচনে leaves।
33 | nets | He asked the captains of trading ships to pull nets behind them | Plural: nets. | বহুবচন: nets।
34 | seaweed | a warm part of the Atlantic that's full of floating seaweed | "Full of" becomes "with a lot of". | "Full of" হয়েছে "with a lot of"।
35 | current | The young are carried to Europe by the current | The current is the moving water of the sea. | Current মানে সাগরের স্রোত।
36 | skin | because it can breathe through its skin | So it can cross a wet field. | তাই ভেজা মাঠ পার হতে পারে।
37 | eyes | Its eyes grow larger, for the darkness of the deep sea. | The verb in the notes is plural: become. | Notes-এর verb বহুবচন: become।
38 | fat | It lives on the fat that it has saved | Its stomach disappears. | পেট মিলিয়ে যায়।
39 | dams | Dams block their way up the rivers. | Passive in the notes: is blocked by. | Notes-এ passive: is blocked by।
40 | ladder | dams now have a kind of ladder | "A kind of" stands in both places. | "A kind of" দুই জায়গাতেই আছে।
`,
      ),
    ],
  ),
];
