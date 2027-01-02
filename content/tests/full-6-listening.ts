import type { ListeningSection } from "@/features/tests/types";

import { listening, matching, mcq, notes, plan, table, two } from "./write";

/* Full Test 6, Listening. */

export const listening6: ListeningSection[] = [
  listening(
    1,
    "Driving lessons",
    "full-6/part-1",
    { I: ["Instructor", "am_michael"], P2: ["Priya", "af_bella"] },
    `
N Part 1. You will hear a young woman called Priya telephoning a driving school. First, you have some time to look at questions 1 to 6.
P 30
N Now listen carefully, and answer questions 1 to 6.
P 1.5
I Greenlight Driving School, Tony speaking. | Greenlight Driving School, Tony বলছি।
P2 Hi. I'd like to learn to drive, and I don't know where to begin. What kind of courses do you have? | হাই। গাড়ি চালানো শিখতে চাই, কোথা থেকে শুরু করব জানি না। কী কী course আছে?
I We've got three. Most people take the Standard course. That's one lesson a week, on any day you like, and a lesson is sixty minutes long. It costs thirty-two pounds for each lesson. | তিনটা আছে। বেশির ভাগ মানুষ Standard course নেন। সপ্তাহে একটা lesson, যেদিন খুশি, আর একটা lesson ষাট মিনিটের। প্রতি lesson বত্রিশ পাউন্ড।
P2 And if I'm in a hurry? | আর আমার তাড়া থাকলে?
I Then there's the Fast course. You drive every day for two weeks, and at the end you take the test. That's seven hundred and fifty pounds altogether. But I tell everybody the same thing: it only suits people who aren't nervous. Two weeks can feel very long if you're afraid of the traffic. | তাহলে Fast course। দুই সপ্তাহ রোজ চালাবেন, শেষে পরীক্ষা। সব মিলিয়ে সাতশো পঞ্চাশ পাউন্ড। তবে সবাইকে একই কথা বলি: যারা ঘাবড়ায় না শুধু তাদের জন্য। গাড়ির ভিড়ে ভয় পেলে দুই সপ্তাহ খুব লম্বা লাগে।
P2 I think I might be. What's the third one? | আমি বোধহয় ভয় পাব। তৃতীয়টা কী?
I It's called Share and Drive. Two learners book together. One drives, and the other sits in the back and watches. You'd be surprised how much you learn from somebody else's mistakes. It's on Saturdays only, and you pay twenty pounds. | নাম Share and Drive। দুজন শিক্ষার্থী একসাথে booking দেয়। একজন চালায়, আরেকজন পেছনে বসে দেখে। অন্যের ভুল থেকে কত শেখা যায়, অবাক হবেন। শুধু শনিবারে হয়, দাম বিশ পাউন্ড।
P2 Oh, that sounds good. My cousin wants to learn as well. | বাহ, ভালো শোনাচ্ছে। আমার cousin-ও শিখতে চায়।
I Perfect. The lessons are longer, by the way. Ninety minutes, so that each of you gets enough time. | দারুণ। Lesson-গুলো কিন্তু লম্বা। নব্বই মিনিট, যাতে দুজনেই যথেষ্ট সময় পান।
N Before you hear the rest of the conversation, you have some time to look at questions 7 to 10.
P 25
N Now listen, and answer questions 7 to 10.
P 1.5
P2 What do we need before we can start? | শুরু করার আগে কী কী লাগবে?
I You both need a learner's licence, of course. You can order that online, and it takes about a week. And then we ask everybody for an eye test. We used to do it ourselves, in the car park, but now you have to bring a letter from an optician. | দুজনেরই learner's licence লাগবে। Online-এ চাওয়া যায়, এক সপ্তাহের মতো লাগে। তারপর সবার কাছে চোখের পরীক্ষা চাই। আগে car park-এ নিজেরাই করতাম, এখন চশমার দোকানের একটা চিঠি আনতে হয়।
P2 I've got new glasses, so that's no problem. Can you pick us up? We live in Mill Road. | আমার নতুন চশমা, তাই সমস্যা নেই। আপনারা কি আমাদের তুলে নিতে পারবেন? আমরা Mill Road-এ থাকি।
I I'm afraid Mill Road's closed until the spring. They're building the new bridge. Could you walk to the library? It's only five minutes from there, and it's easy to stop. | Mill Road তো বসন্ত পর্যন্ত বন্ধ। নতুন সেতু হচ্ছে। হেঁটে library পর্যন্ত আসতে পারবেন? ওখান থেকে পাঁচ মিনিট, আর গাড়ি থামানো সহজ।
P2 The library, fine. What should we wear? Is there anything special? | Library, ঠিক আছে। কী পরব? বিশেষ কিছু?
I Just flat shoes, please. You wouldn't believe it, but people turn up in sandals, and then a foot slips off the brake. | শুধু সমান তলার জুতা। বিশ্বাস করবেন না, মানুষ sandal পরে চলে আসে, তারপর brake থেকে পা পিছলে যায়।
P2 Flat shoes. And what happens if one of us is ill? | সমান তলার জুতা। আর আমাদের একজন অসুস্থ হলে?
I Ring me the day before, and it costs you nothing. If it's the same morning, I have to ask for half the price. And if it snows, I'll ring you. We never drive on ice with beginners. | আগের দিন ফোন করলে কিছু লাগবে না। সেদিন সকালে বললে অর্ধেক দাম নিতে হয়। আর বরফ পড়লে আমিই ফোন করব। নতুনদের নিয়ে কখনো বরফে চালাই না।
P2 That's reasonable. Who would teach us? | ঠিক আছে। কে শেখাবেন?
I On Saturdays it's Margaret. She used to drive an ambulance, so nothing frightens her. | শনিবারে Margaret। আগে ambulance চালাতেন, তাই কিছুতেই ভয় পান না।
P2 She sounds just right for us! | আমাদের জন্য একদম ঠিক!
P 5
N That is the end of Part 1. You now have a short time to check your answers.
P 30
`,
    [
      table(
        "wordOrNumber",
        "Greenlight Driving School: courses",
        `
Course | When | Price | Remarks
Standard | once a week, 60 minutes | £ {1} a lesson | the usual choice
Fast | every day for two {2} | £750 altogether | not for people who are {3}
Share and Drive | on {4}, {5} minutes | £20 | one learner drives, the other sits in the {6} and watches
`,
        `
1 | 32 | It costs thirty-two pounds for each lesson. | Thirty-two, not twenty-three. | ৩২, ২৩ নয়।
2 | weeks | You drive every day for two weeks | The test is at the end of this time. | এই সময়ের শেষে পরীক্ষা।
3 | nervous | it only suits people who aren't nervous | "Only suits people who aren't" becomes "not for people who are". | "Only suits people who aren't" হয়েছে "not for people who are"।
4 | Saturdays;Saturday | It's on Saturdays only | Only on this day. | শুধু এই দিনে।
5 | 90;ninety | Ninety minutes, so that each of you gets enough time. | Longer than the usual sixty minutes. | সাধারণ ষাট মিনিটের চেয়ে লম্বা।
6 | back | the other sits in the back and watches | In the back of the car. | গাড়ির পেছনের আসনে।
`,
      ),
      notes(
        "word",
        "Before the first lesson",
        `
Order a learner's licence online
Bring a {7} from an optician about your eyes
The car will wait at the {8}
Wear {9} that are flat
Margaret, the teacher, used to drive an {10}
`,
        `
7 | letter | now you have to bring a letter from an optician | The school does not test the eyes itself any more. | স্কুল এখন আর নিজে চোখ পরীক্ষা করে না।
8 | library | Could you walk to the library? | Mill Road is closed. | Mill Road বন্ধ।
9 | shoes | Just flat shoes, please. | In sandals a foot may slip off the brake. | Sandal পরলে brake থেকে পা পিছলাতে পারে।
10 | ambulance | She used to drive an ambulance | Nothing frightens her. | কিছুতেই ভয় পান না।
`,
      ),
    ],
  ),
  listening(
    2,
    "Helping at Marlow Wetlands",
    "full-6/part-2",
    { H: ["Hannah", "bf_emma"] },
    `
N Part 2. You will hear the manager of a nature reserve talking to new volunteers. First, you have some time to look at questions 11 to 15.
P 35
N Now listen carefully, and answer questions 11 to 15.
P 1.5
H Good morning, and thank you for giving us your Saturday. I'm Hannah, and I run Marlow Wetlands. Seventy years ago, this was the biggest gravel pit in the county. When the company had taken out all the stones it wanted, it stopped the pumps and went away. The water rose, and the birds came by themselves. Nobody planned it. I always find that encouraging. | সুপ্রভাত, শনিবারটা আমাদের দেওয়ার জন্য ধন্যবাদ। আমি Hannah, Marlow Wetlands চালাই। সত্তর বছর আগে এটা ছিল জেলার সবচেয়ে বড় পাথরের খাদান। Company যত পাথর চেয়েছিল তা তোলার পর pump বন্ধ করে চলে যায়। পানি বাড়ে, আর পাখিরা নিজেরাই আসে। কেউ পরিকল্পনা করেনি। ভাবতে আমার ভালো লাগে।
H We have about ninety thousand visitors a year now. You might think that our problem is money, or perhaps the weather. It's bread. Everybody loves to feed the ducks, but bread makes them ill, and what they leave behind turns the water green. So please, if you see somebody with a bag of bread, be friendly, and offer them some of our seeds instead. They're free. | এখন বছরে নব্বই হাজারের মতো দর্শক আসে। ভাবতে পারেন আমাদের সমস্যা টাকা, বা হয়তো আবহাওয়া। সমস্যা হলো পাউরুটি। সবাই হাঁসকে খাওয়াতে ভালোবাসে, কিন্তু পাউরুটিতে ওরা অসুস্থ হয়, আর যা পড়ে থাকে তাতে পানি সবুজ হয়ে যায়। তাই কারও হাতে পাউরুটির থলে দেখলে হাসিমুখে তার বদলে আমাদের বীজ দিতে চাইবেন। ওগুলো বিনামূল্যে।
H Now, today's work. Usually we'd plant reeds at this time of the year, but the ground's still too hard after last night's frost. So this morning we're going to clean the nest boxes. There are sixty of them. We need to have that finished before the end of February, because then the first birds start looking for a home. The reeds can wait until after lunch. | এবার আজকের কাজ। সাধারণত বছরের এই সময়ে নলখাগড়া লাগাতাম, কিন্তু গত রাতের তুষারে মাটি এখনও বেশি শক্ত। তাই আজ সকালে পাখির বাসার বাক্সগুলো পরিষ্কার করব। ষাটটা আছে। ফেব্রুয়ারির শেষের আগে শেষ করতে হবে, কারণ তখন প্রথম পাখিরা বাসা খুঁজতে শুরু করে। নলখাগড়া দুপুরের পর পর্যন্ত অপেক্ষা করতে পারে।
H You'll work in pairs. That isn't because the boxes are heavy. It's a rule near deep water, and I'm strict about it. Nobody goes to the lake alone, not even me. | জোড়ায় জোড়ায় কাজ করবেন। বাক্স ভারী বলে নয়। গভীর পানির কাছে এটাই নিয়ম, আর এ ব্যাপারে আমি কড়া। কেউ একা হ্রদে যায় না, আমিও না।
H Some of you have asked what you get for all this. Well, there's tea, and after ten days you get a card that lets you into every reserve in the country for a year. And in June we have a party for the volunteers, on the island, in the evening, when the visitors have gone. People come back just for that. | কেউ কেউ জিজ্ঞেস করেছেন এসবের বদলে কী পাবেন। চা আছে, আর দশ দিন কাজের পর একটা card, যা দিয়ে এক বছর দেশের সব reserve-এ ঢোকা যায়। আর জুনে স্বেচ্ছাসেবকদের জন্য একটা party, দ্বীপে, সন্ধ্যায়, যখন দর্শকরা চলে গেছে। শুধু ওটার জন্যই মানুষ ফিরে আসে।
N Before you hear the rest of the talk, you have some time to look at the plan and at questions 16 to 20.
P 35
N Now listen, and answer questions 16 to 20.
P 1.5
H Let me show you where everything is. We're here, in the Visitor Centre, at the bottom of your plan. You'll need boots and gloves first. They're in the tool store, which is the small building between us and the car park. Just go out and turn left. | কোথায় কী আছে দেখাই। আমরা এখানে, Visitor Centre-এ, plan-এর নিচে। আগে বুট আর দস্তানা লাগবে। ওগুলো tool store-এ, আমাদের আর car park-এর মাঝের ছোট building-টা। বেরিয়ে বাঁয়ে যাবেন।
H Then take the path in front of the door. It goes straight up to a wooden bridge. Before you cross it, there's a little pond on your right, with a fence around it. That's the children's pond, where the schools come to look for frogs and insects. | তারপর দরজার সামনের পথটা ধরুন। সোজা একটা কাঠের সেতুতে যায়। পার হওয়ার আগে ডানে বেড়া দেওয়া ছোট একটা পুকুর। ওটা বাচ্চাদের পুকুর, স্কুলের ছেলেমেয়েরা ব্যাঙ আর পোকা খুঁজতে আসে।
H When you're over the bridge, the path divides. Go left, along the south side of the lake, and follow it right to the end. There you'll find the tower. It's twelve metres high, and on a clear day you can see the cathedral. | সেতু পেরোলে পথ ভাগ হয়ে যায়। বাঁয়ে যান, হ্রদের দক্ষিণ পাশ দিয়ে, একদম শেষ পর্যন্ত। ওখানে tower। বারো মিটার উঁচু, আর পরিষ্কার দিনে cathedral দেখা যায়।
H If you go right instead, you come to the wood. Just where the trees begin, there's a hut with a green roof. That's the bird hospital. Please be quiet there. We've got two owls at the moment, and they don't like visitors. | তার বদলে ডানে গেলে জঙ্গল। যেখানে গাছ শুরু, ঠিক সেখানেই সবুজ চালের একটা ঘর। ওটা পাখির হাসপাতাল। ওখানে চুপচাপ থাকবেন। এখন দুটো প্যাঁচা আছে, অতিথি পছন্দ করে না।
H And the café? It used to be next to the car park, but everybody wanted to sit by the water. So now it's on the east shore of the lake. Where the path divides, you go neither left nor right, but straight on. You'll smell the coffee. That's where we'll have lunch, at half past twelve. | আর café? আগে car park-এর পাশে ছিল, কিন্তু সবাই পানির ধারে বসতে চাইত। তাই এখন হ্রদের পূর্ব পাড়ে। যেখানে পথ ভাগ হয়, সেখানে বাঁয়েও নয়, ডানেও নয়, সোজা যাবেন। Coffee-র গন্ধ পাবেন। ওখানেই সাড়ে বারোটায় দুপুরের খাবার।
H Right, find a partner, and let's get you some boots. | আচ্ছা, একজন সঙ্গী খুঁজে নিন, চলুন বুট নিই।
P 5
N That is the end of Part 2. You now have a short time to check your answers.
P 30
`,
    [
      mcq(`
11 How did the nature reserve begin? / A company left a hole that filled with water. / Volunteers dug a lake. / The council bought an old farm. | A | it stopped the pumps and went away. The water rose | It was a gravel pit, and nobody planned the lake. | ওটা পাথরের খাদান ছিল, হ্রদ কেউ পরিকল্পনা করেনি।
12 According to Hannah, what is the biggest problem? / There is not enough money. / Visitors give the birds the wrong food. / Too many people come. | B | bread makes them ill | The ducks become ill, and the water turns green. | হাঁস অসুস্থ হয়, পানি সবুজ হয়ে যায়।
13 What will the volunteers do first today? / plant reeds / count the birds / clean nest boxes | C | So this morning we're going to clean the nest boxes. | The ground is too hard for the reeds until after lunch. | দুপুরের আগে মাটি নলখাগড়ার জন্য বেশি শক্ত।
14 Why do volunteers work in pairs? / The boxes are heavy. / It is safer near the water. / They finish sooner. | B | It's a rule near deep water, and I'm strict about it. | She says that it is not because of the weight. | তিনি বলেন, ওজনের কারণে নয়।
15 What do volunteers receive after ten days? / an invitation to a party / free tea / free entry to other reserves | C | after ten days you get a card that lets you into every reserve in the country for a year | The party and the tea are for everybody. | Party আর চা সবার জন্য।
`),
      plan(
        "marlow-wetlands",
        "H",
        `
16 tool store | A | the small building between us and the car park | Go out of the Visitor Centre and turn left. | Visitor Centre থেকে বেরিয়ে বাঁয়ে।
17 children's pond | B | Before you cross it, there's a little pond on your right | Before the bridge, on the right of the path. | সেতুর আগে, পথের ডানে।
18 tower | D | Go left, along the south side of the lake, and follow it right to the end. | At the end of the path to the left. | বাঁয়ের পথের শেষ মাথায়।
19 bird hospital | F | Just where the trees begin, there's a hut with a green roof. | On the right, at the edge of the wood, not in the middle of it. | ডানে, জঙ্গলের কিনারায়, ভেতরে নয়।
20 café | H | So now it's on the east shore of the lake. | Straight on from the place where the path divides. | পথ যেখানে ভাগ হয় সেখান থেকে সোজা।
`,
      ),
    ],
  ),
  listening(
    3,
    "An exhibition about toys",
    "full-6/part-3",
    { S: ["Sofia", "bf_isabella"], B2: ["Ben", "bm_fable"] },
    `
N Part 3. You will hear two students, Sofia and Ben, planning a small exhibition for their museum course. First, you have some time to look at questions 21 to 23.
P 35
N Now listen carefully, and answer questions 21 to 23.
P 1.5
S So, Ben, we've got one room, five glass cases and six weeks. And we've agreed on toys. I still wonder if that isn't too easy. | তাহলে Ben, আমাদের আছে একটা ঘর, পাঁচটা কাচের বাক্স আর ছয় সপ্তাহ। আর খেলনা নিয়ে একমত হয়েছি। তবু ভাবি, বিষয়টা বেশি সহজ হয়ে গেল না তো।
B2 Easy for the visitors, you mean. That's why I like it. Everybody has been a child. Dr Hale said that last year's exhibition was very learned, and that nobody stayed longer than four minutes. | দর্শকদের জন্য সহজ, তাই তো? সেজন্যই আমার পছন্দ। সবাই একসময় শিশু ছিল। Dr Hale বলেছেন গত বছরের প্রদর্শনী খুব পাণ্ডিত্যপূর্ণ ছিল, আর কেউ চার মিনিটের বেশি থাকেনি।
S Ouch. That was my sister's. All right. But it has to have a question, not just nice old things. Something like: what did adults want children to become? | উফ। ওটা আমার বোনের ছিল। ঠিক আছে। কিন্তু একটা প্রশ্ন থাকতে হবে, শুধু সুন্দর পুরোনো জিনিস নয়। যেমন: বড়রা বাচ্চাদের কী বানাতে চাইত?
B2 Oh, I like that. Because a toy is always bought by somebody else. Tin soldiers, little kitchens. They tell you more about the parents than about the children. | বাহ, দারুণ। কারণ খেলনা সবসময় অন্য কেউ কেনে। টিনের সৈন্য, ছোট্ট রান্নাঘর। এগুলো বাচ্চাদের চেয়ে বাবা-মায়ের কথাই বেশি বলে।
S Exactly. Now, how do we stop it from being sad? You can't touch anything in a museum, and toys are made to be touched. | ঠিক তাই। এখন, মন খারাপ করা হওয়া থেকে বাঁচাব কীভাবে? Museum-এ কিছু ছোঁয়া যায় না, অথচ খেলনা ছোঁয়ার জন্যই।
B2 I thought of a film of children playing. But my brother has made copies of old toys out of wood for his school. He'd lend us a box of those. People could sit on the floor and play. | বাচ্চাদের খেলার একটা film ভেবেছিলাম। তবে আমার ভাই স্কুলের জন্য কাঠ দিয়ে পুরোনো খেলনার নকল বানিয়েছে। এক বাক্স ধার দেবে। মানুষ মেঝেতে বসে খেলতে পারবে।
S Then forget the film. That's much better. | তাহলে film বাদ। এটা অনেক ভালো।
N Now you have some time to look at questions 24 and 25.
P 20
N Now listen, and answer questions 24 and 25.
P 1.5
S What about the texts on the wall? We always write too much. | দেয়ালের লেখাগুলো? আমরা সবসময় বেশি লিখি।
B2 Fifty words for each case, and not one more. And I want them low down. | প্রতি বাক্সে পঞ্চাশ শব্দ, একটাও বেশি নয়। আর আমি চাই ওগুলো নিচুতে থাক।
S Low? For the children? | নিচুতে? বাচ্চাদের জন্য?
B2 For the children, and for people in wheelchairs. Last time everything was at the height of a tall man. | বাচ্চাদের জন্য, আর wheelchair-এর মানুষদের জন্য। গতবার সব ছিল লম্বা মানুষের উচ্চতায়।
S Good point. And could we have them in two languages? Half of our visitors are tourists. | ভালো কথা। আর দুই ভাষায় রাখা যায়? আমাদের অর্ধেক দর্শক পর্যটক।
B2 I'd love to, but then it's a hundred words again. Let's put the translations on a sheet of paper that people can take with them. | আমারও ইচ্ছা, কিন্তু তাহলে আবার একশো শব্দ। অনুবাদগুলো একটা কাগজে দিই, যা মানুষ সাথে নিতে পারে।
S Fine. And no dates in the titles. Dates frighten people. | ঠিক আছে। আর শিরোনামে সাল থাকবে না। সালে মানুষ ভয় পায়।
B2 Hm, I'm not so sure. I'd want to know how old a thing is. Let's ask Dr Hale about that. | হুম, নিশ্চিত নই। আমি তো জানতে চাইতাম জিনিসটা কত পুরোনো। ওটা Dr Hale-কে জিজ্ঞেস করি।
N Before you hear the rest of the discussion, you have some time to look at questions 26 to 30.
P 30
N Now listen, and answer questions 26 to 30.
P 1.5
S Let's choose what goes into the five cases, then. What about the doll from Egypt? | তাহলে পাঁচটা বাক্সে কী যাবে বেছে নিই। Egypt-এর পুতুলটা?
B2 I had my heart set on that, but the museum won't let it travel. It's two thousand years old, and it falls apart if you look at it. We can only have a photograph. | ওটার ওপরই মন ছিল, কিন্তু museum বাইরে যেতে দেবে না। দুই হাজার বছরের পুরোনো, তাকালেই ভেঙে যায়। শুধু ছবি পেতে পারি।
S A photograph will do. Then the teddy bear. | ছবিতেই চলবে। তারপর teddy bear।
B2 Everybody thinks it's English or German. But the name comes from an American president, Theodore Roosevelt, who refused to shoot a bear. I think people will enjoy that. They think they know it, and they don't. | সবাই ভাবে ওটা ব্রিটিশ বা জার্মান। কিন্তু নামটা এসেছে মার্কিন president Theodore Roosevelt থেকে, যিনি একটা ভালুককে গুলি করতে রাজি হননি। মানুষের মজা লাগবে। ভাবে চেনে, আসলে চেনে না।
S And I've got my grandfather's train. It's still in the box. He was never allowed to play with it. It was too good, his mother said. | আর আমার কাছে দাদার রেলগাড়ি আছে। এখনও বাক্সে। তাঁকে কখনো ওটা নিয়ে খেলতে দেওয়া হয়নি। তাঁর মা বলতেন, বেশি ভালো জিনিস।
B2 That's almost the best story of all. We must write that down. Then the plastic bricks. I'd put them at the end of the room. They're the first toy that doesn't tell you what to do. | এটাই তো প্রায় সেরা গল্প। লিখে রাখতেই হবে। তারপর plastic-এর ইট। ওগুলো ঘরের শেষে রাখব। এটাই প্রথম খেলনা যা বলে দেয় না কী করতে হবে।
S Which leaves the kite from Dhaka. The paper's so thin. I'm afraid of the light in that room. | বাকি থাকে ঢাকার ঘুড়িটা। কাগজটা এত পাতলা। ওই ঘরের আলো নিয়ে আমার ভয়।
B2 Then it goes into the dark corner, with a small lamp that switches itself off. It'll look beautiful. | তাহলে ওটা অন্ধকার কোণে যাবে, ছোট একটা বাতি থাকবে যা নিজে নিজে নেভে। দারুণ লাগবে।
S Ben, this might actually work. | Ben, এটা সত্যিই জমতে পারে।
P 5
N That is the end of Part 3. You now have a short time to check your answers.
P 30
`,
    [
      mcq(`
21 Why does Ben like the subject of toys? / There are many objects to choose from. / It means something to every visitor. / Dr Hale suggested it. | B | Everybody has been a child. | Everybody has been a child, so it means something to all. | সবাই একসময় শিশু ছিল।
22 What do the students want to show with the toys? / the hopes that parents had / how toys were made / which toys children liked best | A | They tell you more about the parents than about the children. | The question is what adults wanted children to become. | প্রশ্নটা হলো বড়রা বাচ্চাদের কী বানাতে চাইত।
23 What will visitors be able to do? / watch a film / buy old toys / play with copies of old toys | C | People could sit on the floor and play. | The film is no longer needed. | Film আর লাগছে না।
`),
      two(
        "Which TWO things do the students decide about the texts on the wall?",
        `
They will be in two languages.
They will be short.
They will give the age of each toy.
They will hang low on the wall.
They will be written by children.
`,
        `
24 | B | Fifty words for each case, and not one more. | The translations will be on paper. | অনুবাদ থাকবে কাগজে।
25 | D | And I want them low down. | For children and for people in wheelchairs. About dates they will ask Dr Hale. | বাচ্চা আর wheelchair-এর মানুষদের জন্য। সাল নিয়ে Dr Hale-কে জিজ্ঞেস করবে।
`,
      ),
      matching(
        ["What do the students say about each toy?", "প্রতিটা খেলনা নিয়ে ওরা কী বলে?"],
        `
It has to be protected from light.
It was hardly ever used.
It is too expensive to show.
Visitors will only see a picture of it.
It leaves children free to decide.
Its history will surprise people.
It was made by Ben's brother.
`,
        `
26 Egyptian doll | D | We can only have a photograph. | The museum will not let it travel. | Museum বাইরে যেতে দেবে না।
27 teddy bear | F | They think they know it, and they don't. | People think that it is English or German. | মানুষ ভাবে ব্রিটিশ বা জার্মান।
28 toy train | B | He was never allowed to play with it. | It is still in its box. | এখনও বাক্সে।
29 plastic bricks | E | They're the first toy that doesn't tell you what to do. | The child decides what to build. | কী বানাবে তা শিশুই ঠিক করে।
30 kite | A | I'm afraid of the light in that room. | The thin paper goes into a dark corner. | পাতলা কাগজটা অন্ধকার কোণে যাবে।
`,
      ),
    ],
  ),
  listening(
    4,
    "The worm in our soil",
    "full-6/part-4",
    { L: ["Lecturer", "af_bella"] },
    `
N Part 4. You will hear part of a lecture about earthworms. First, you have some time to look at questions 31 to 40.
P 45
N Now listen carefully, and answer questions 31 to 40.
P 1.5
L Good afternoon. When people are asked which animal has changed the world most, they say the horse, or the dog. Charles Darwin had another answer. It was the earthworm. | শুভ অপরাহ্ন। কোন প্রাণী পৃথিবীকে সবচেয়ে বেশি বদলেছে জিজ্ঞেস করলে মানুষ বলে ঘোড়া বা কুকুর। Charles Darwin-এর উত্তর ছিল অন্য। কেঁচো।
L Darwin worked on worms for forty years, longer than on any other subject, and his last book, which came out in eighteen eighty-one, was about them. It sold faster than any of his others. Let me tell you about his experiments, because they're wonderful. He wanted to know if worms can hear. So he put them in pots in his living room. One son played the bassoon to them, his wife played the piano, and somebody blew a whistle. The worms took no notice. But when the pots stood on the piano itself, they disappeared into the earth at the first note. They can't hear, but they can feel a vibration. | Darwin চল্লিশ বছর কেঁচো নিয়ে কাজ করেন, আর কোনো বিষয়ে এতদিন নয়, আর তাঁর শেষ বই, যা আঠারোশো একাশিতে বেরোয়, কেঁচো নিয়েই। তাঁর অন্য সব বইয়ের চেয়ে দ্রুত বিক্রি হয়। ওঁর পরীক্ষাগুলোর কথা বলি, কারণ ওগুলো চমৎকার। জানতে চেয়েছিলেন কেঁচো শুনতে পায় কি না। তাই বসার ঘরে টবে রাখেন। এক ছেলে ওদের bassoon বাজিয়ে শোনায়, স্ত্রী piano বাজান, কেউ বাঁশি ফোঁকে। কেঁচোরা পাত্তাই দেয় না। কিন্তু টবগুলো যখন piano-র ওপরেই রাখা হলো, প্রথম সুরেই মাটির ভেতর উধাও। ওরা শুনতে পায় না, কিন্তু কম্পন টের পায়।
L He also laid a large flat stone in his garden and measured how deep it sank. Worms take earth from below, eat their way through it, and leave it on the surface. So everything that lies on the ground goes down, very slowly, by about two millimetres a year. That, Darwin said, is why Roman floors are found under our fields. We should thank the worms for keeping them safe. | বাগানে একটা বড় সমান পাথরও রাখেন আর মাপেন কতটা ডোবে। কেঁচো নিচ থেকে মাটি নেয়, খেতে খেতে এগোয়, আর ওপরে এনে ফেলে। তাই মাটির ওপর যা পড়ে থাকে সব ধীরে ধীরে নামে, বছরে দুই মিলিমিটারের মতো। Darwin বলেন, এজন্যই আমাদের মাঠের নিচে Roman মেঝে পাওয়া যায়। ওগুলো নিরাপদে রাখার জন্য কেঁচোকে ধন্যবাদ দেওয়া উচিত।
L So what is a worm? It has no eyes, but it has cells in its skin that tell it where the light is. It has no lungs either. It breathes through its skin, and for that the skin must be wet. That's why you see worms after rain, and why the sun kills them. And there's a story that if you cut a worm in two, you get two worms. I'm sorry to say that you get one dead worm, or at best a shorter one. | তাহলে কেঁচো কী? ওর চোখ নেই, তবে চামড়ায় এমন কোষ আছে যা বলে দেয় আলো কোথায়। ফুসফুসও নেই। চামড়া দিয়ে শ্বাস নেয়, আর তার জন্য চামড়া ভেজা থাকতে হয়। এজন্যই বৃষ্টির পরে কেঁচো দেখা যায়, আর এজন্যই রোদে মরে। আর একটা গল্প আছে যে কেঁচো দুই ভাগ করলে দুটো কেঁচো হয়। দুঃখিত, পাবেন একটা মরা কেঁচো, বড়জোর একটা ছোট কেঁচো।
L What do they do for farmers? Their tunnels bring air to the roots and let the rain sink in, so that it doesn't run off and carry the soil away. And they mix dead leaves into the earth. When scientists put the results of many studies together, they found that worms raise the harvest by about a quarter. The effect was greatest where no fertiliser was used. Where a field is ploughed deeply every year, on the other hand, there are far fewer worms, because the plough destroys their tunnels. | কৃষকের জন্য ওরা কী করে? ওদের সুড়ঙ্গ শিকড়ে বাতাস আনে আর বৃষ্টিকে ভেতরে ঢুকতে দেয়, যাতে পানি বয়ে গিয়ে মাটি না নেয়। আর মরা পাতা মাটিতে মেশায়। বিজ্ঞানীরা অনেক গবেষণার ফল একসাথে করে দেখেন, কেঁচো ফলন প্রায় এক-চতুর্থাংশ বাড়ায়। যেখানে সার দেওয়া হয়নি সেখানে প্রভাব সবচেয়ে বেশি। উল্টো দিকে, যে জমি প্রতি বছর গভীর করে চষা হয় সেখানে কেঁচো অনেক কম, কারণ লাঙল ওদের সুড়ঙ্গ নষ্ট করে।
L But I don't want to leave you with the idea that worms are always good. In the north of America there were none for about ten thousand years. The ice had killed them. The forests there grew up without worms, on a thick, soft carpet of old leaves, where wild flowers and small birds have their home. Then Europeans came, with worms in the soil of their plants. Later, fishermen threw away what was left of their bait at the end of the day. The worms are now moving into the forests, and they eat the carpet. In some places it has vanished in a few years, and the flowers with it. | তবে এমন ধারণা দিয়ে ছাড়তে চাই না যে কেঁচো সবসময় ভালো। America-র উত্তরে প্রায় দশ হাজার বছর কোনো কেঁচো ছিল না। বরফে মরে গিয়েছিল। ওখানকার বন কেঁচো ছাড়াই গড়ে ওঠে, পুরোনো পাতার পুরু নরম গালিচার ওপর, যেখানে বুনো ফুল আর ছোট পাখির বাসা। তারপর ইউরোপীয়রা আসে, তাদের গাছের মাটিতে কেঁচো নিয়ে। পরে জেলেরা দিনের শেষে বেঁচে যাওয়া টোপ ফেলে দিত। কেঁচো এখন বনে ঢুকছে আর গালিচাটা খেয়ে ফেলছে। কোথাও কোথাও কয়েক বছরে তা উধাও, সাথে ফুলও।
L Nobody knows how to take them out again. What one can do is to slow them down, and that's why you'll see signs beside some lakes in Minnesota: please put your worms in the bin. Darwin would have smiled at that, I think. But he'd have understood it. | কেউ জানে না কীভাবে ওদের আবার সরাবে। যা করা যায় তা হলো গতি কমানো, তাই Minnesota-র কিছু হ্রদের পাশে সাইনবোর্ড দেখবেন: কেঁচোগুলো দয়া করে bin-এ ফেলুন। Darwin বোধহয় এতে হাসতেন। তবে বুঝতেন ঠিকই।
P 5
N That is the end of the recording. You now have a short time to check your answers.
P 30
`,
    [
      notes(
        "word",
        "Earthworms",
        `
# Darwin's work
He studied worms for forty years
Worms cannot hear music, but they can feel a {31}
A large {32} in his garden sank about 2 mm a year
Worms have protected the {33} of Roman houses
# The body
No eyes, no {34}
The skin has to be {35}, or the worm cannot breathe
# Worms and farming
The tunnels give {36} to the roots and let water in
They increase the harvest by about a {37}
Deep use of the {38} reduces their number
# Worms in North America
They arrived with plants, and later with {39}
In the forests they eat the layer of old {40}
`,
        `
31 | vibration | They can't hear, but they can feel a vibration. | They felt it when the pots stood on the piano. | টব piano-র ওপর থাকলে টের পেত।
32 | stone | He also laid a large flat stone in his garden and measured how deep it sank. | Everything on the ground goes down slowly. | মাটির ওপরের সব ধীরে নামে।
33 | floors | That, Darwin said, is why Roman floors are found under our fields. | Plural: floors. | বহুবচন: floors।
34 | lungs | It has no lungs either. | It breathes through its skin. | চামড়া দিয়ে শ্বাস নেয়।
35 | wet | for that the skin must be wet | That is why the sun kills worms. | এজন্যই রোদে মরে।
36 | air | Their tunnels bring air to the roots and let the rain sink in | "Bring" becomes "give". | "Bring" হয়েছে "give"।
37 | quarter | worms raise the harvest by about a quarter | A quarter is 25 per cent. | এক-চতুর্থাংশ মানে ২৫%।
38 | plough;plow | the plough destroys their tunnels | Plough in British, plow in American English. | British-এ plough, American-এ plow।
39 | fishermen;bait | Later, fishermen threw away what was left of their bait at the end of the day. | The worms were bait for fish. | কেঁচো ছিল মাছের টোপ।
40 | leaves | on a thick, soft carpet of old leaves | The carpet is the home of flowers and birds. | গালিচাটা ফুল আর পাখির বাসা।
`,
      ),
    ],
  ),
];
