import type { ListeningSection } from "@/features/tests/types";

import { flow, form, listening, matching, mcq, notes, two } from "./write";

/* Full Test 5, Listening. */

export const listening5: ListeningSection[] = [
  listening(
    1,
    "A week in a cottage",
    "full-5/part-1",
    { M: ["Mr Dale", "bm_fable"], C: ["Carla", "bf_emma"] },
    `
N Part 1. You will hear a woman called Carla telephoning the owner of a holiday cottage. First, you have some time to look at questions 1 to 5.
P 30
N Now listen carefully, and answer questions 1 to 5.
P 1.5
M Hello, Dale Cottages. | হ্যালো, Dale Cottages।
C Hello. I saw your advertisement for a cottage by the sea. Is it still free in August? | হ্যালো। সাগরের পাশের একটা cottage-এর বিজ্ঞাপন দেখলাম। আগস্টে কি এখনও খালি আছে?
M Which one do you mean? We've got three. | কোনটা বলছেন? আমাদের তিনটা আছে।
C Let me see. It was called Heron Cottage. | দেখি। নাম ছিল Heron Cottage।
M Ah, that one's taken all summer, I'm afraid. But there's Willow Cottage, which is almost the same, only a little further from the beach. Ten minutes on foot. | আহা, ওটা পুরো গরমে ভাড়া হয়ে গেছে। তবে Willow Cottage আছে, প্রায় একই, শুধু সৈকত থেকে একটু দূরে। হেঁটে দশ মিনিট।
C That's all right. We're four people, two adults and two children. | সমস্যা নেই। আমরা চারজন, দুজন বড় আর দুটো বাচ্চা।
M It has beds for five, so you'd be comfortable. When would you like to come? | পাঁচজনের বিছানা আছে, আরামেই থাকবেন। কবে আসতে চান?
C We were thinking of the first week, but my husband can't get away before the twelfth. Could we have it from the fourteenth? | প্রথম সপ্তাহের কথা ভাবছিলাম, কিন্তু আমার স্বামী বারোর আগে ছুটি পাচ্ছেন না। চৌদ্দ তারিখ থেকে পাওয়া যাবে?
M The fourteenth is a Saturday, so that works perfectly. We always change over on Saturdays. For one week? | চৌদ্দ তারিখ শনিবার, তাই একদম ঠিক আছে। আমরা সবসময় শনিবারেই বদলাই। এক সপ্তাহ?
C Yes, please. How much would that be? | হ্যাঁ। কত পড়বে?
M In August it's four hundred and eighty pounds. That was the price on the website, wasn't it? | আগস্টে চারশো আশি পাউন্ড। Website-এ ওটাই ছিল, তাই না?
C The website said four hundred and thirty. | Website-এ লেখা ছিল চারশো ত্রিশ।
M Did it? Oh, that's the price for June. I should have changed that. Well, it's my mistake, so let's say four hundred and thirty. | তাই? ওহ, ওটা জুনের দাম। বদলানো উচিত ছিল। আমারই ভুল, তাই চারশো ত্রিশই থাক।
C That's very kind of you! | আপনি খুব ভালো!
M Is anybody in your family allergic to animals? The last guests brought a dog. | আপনার পরিবারে কারও পশুতে allergy আছে? আগের অতিথিরা কুকুর এনেছিলেন।
C Not to animals, no. My son can't eat nuts, but that won't matter in the cottage, will it? | পশুতে নেই। আমার ছেলে বাদাম খেতে পারে না, তবে cottage-এ তো তাতে কিছু আসে যায় না?
M I'm glad you told me. We leave a cake on the table for our guests, and it's full of almonds. I'll make sure that you get some fruit instead. | বলে ভালো করেছেন। অতিথিদের জন্য table-এ একটা কেক রাখি, ওটা কাঠবাদামে ভরা। আপনাদের জন্য তার বদলে ফল রাখব।
N Before you hear the rest of the conversation, you have some time to look at questions 6 to 10.
P 30
N Now listen, and answer questions 6 to 10.
P 1.5
C What do we have to bring with us? Are there towels? | কী কী আনতে হবে? তোয়ালে আছে?
M Sheets are on the beds, but I have to ask you to bring your own towels. We used to have them, but they all ended up on the beach. | বিছানায় চাদর আছে, কিন্তু তোয়ালে নিজেদের আনতে হবে। আগে রাখতাম, সব সৈকতে গিয়ে ঠেকত।
C I understand. And what about the heating? I know it's August, but one never knows. | বুঝতে পারছি। আর ঘর গরম করার ব্যবস্থা? জানি আগস্ট, তবু বলা তো যায় না।
M There's a stove in the living room, and the wood for it is behind the house, in the shed. Take as much as you like. | বসার ঘরে একটা চুলা আছে, কাঠ বাসার পেছনে shed-এ। যত খুশি নেবেন।
C Lovely. Is there a shop nearby? | চমৎকার। কাছে দোকান আছে?
M The village shop closed last winter, sadly. But a van comes on Tuesdays and Fridays, with bread and milk and so on. It stops in front of the church at about ten. | দুঃখের কথা, গ্রামের দোকানটা গত শীতে বন্ধ হয়ে গেছে। তবে মঙ্গল আর শুক্রবার একটা van আসে, রুটি, দুধ এসব নিয়ে। দশটার দিকে গির্জার সামনে থামে।
C And is there anything special to do with the children? | আর বাচ্চাদের নিয়ে বিশেষ কিছু করার আছে?
M Everybody goes to the castle, and it's nice enough, but it's expensive and always crowded. If you ask me, take them to the harbour early in the morning, when the boats come in. The fishermen let the children help them sort the crabs. | সবাই দুর্গে যায়, মন্দ নয়, কিন্তু দামি আর সবসময় ভিড়। আমাকে জিজ্ঞেস করলে বলব, ভোরে ওদের বন্দরে নিয়ে যান, যখন নৌকা ফেরে। জেলেরা বাচ্চাদের কাঁকড়া বাছতে দেয়।
C They'll love that. So how do I pay? | ওদের খুব ভালো লাগবে। টাকা কীভাবে দেব?
M I need a hundred pounds now, and the rest when you arrive. I'll send you an email with everything. And when you get here, you'll find the key in a blue box beside the front door. The code is in the email too. | এখন একশো পাউন্ড, বাকিটা এসে। সবকিছু দিয়ে একটা email পাঠাব। এখানে পৌঁছে সদর দরজার পাশে নীল বাক্সে চাবি পাবেন। Code-ও email-এ থাকবে।
C One last thing. Will my telephone work there? | শেষ একটা কথা। ওখানে আমার phone চলবে?
M In the village, yes. In the cottage, only if you stand in the garden. Some people say that's the best thing about it. | গ্রামে চলবে। Cottage-এ শুধু বাগানে দাঁড়ালে। কেউ কেউ বলে ওটাই সবচেয়ে ভালো দিক।
C I think I'll be one of them. Thank you, Mr Dale. | আমিও মনে হয় তাদের একজন হব। ধন্যবাদ, Mr Dale।
P 5
N That is the end of Part 1. You now have a short time to check your answers.
P 30
`,
    [
      form(
        "wordOrNumber",
        "Dale Cottages: booking",
        `
Name of the cottage | {1} Cottage
Number of beds | {2}
First day | {3} August
Price for the week | £ {4}
Please note | the son must not eat {5}
`,
        `
1 | Willow | But there's Willow Cottage, which is almost the same | Heron Cottage is taken all summer. | Heron Cottage পুরো গরমে ভাড়া হয়ে গেছে।
2 | 5;five | It has beds for five, so you'd be comfortable. | Four people are coming, but the question is about beds. | আসছেন চারজন, কিন্তু প্রশ্নটা বিছানা নিয়ে।
3 | 14;14th | Could we have it from the fourteenth? | The husband cannot get away before the twelfth. | বারোর আগে স্বামী ছুটি পাচ্ছেন না।
4 | 430 | Well, it's my mistake, so let's say four hundred and thirty. | 480 is the real price for August, but he keeps the one from the website. | আগস্টের আসল দাম 480, কিন্তু website-এর দামটাই রাখেন।
5 | nuts | My son can't eat nuts | Almonds are nuts, so the cake is changed for fruit. | কাঠবাদামও nuts, তাই কেকের বদলে ফল।
`,
      ),
      notes(
        "word",
        "Information for the guests",
        `
Guests have to bring their own {6}
Wood for the stove is in the {7} behind the house
On Tuesdays and Fridays, food is sold from a {8} in front of the church
Mr Dale's tip for children: go to the {9} early in the morning
The key is in a box next to the {10}
`,
        `
6 | towels | I have to ask you to bring your own towels | The sheets are already there. | চাদর আগে থেকেই আছে।
7 | shed | the wood for it is behind the house, in the shed | A shed is a small wooden building. | Shed মানে কাঠের ছোট ঘর।
8 | van | But a van comes on Tuesdays and Fridays | The village shop has closed. | গ্রামের দোকান বন্ধ হয়ে গেছে।
9 | harbour;harbor | take them to the harbour early in the morning | He does not recommend the castle. | দুর্গের কথা তিনি সুপারিশ করেন না।
10 | door | you'll find the key in a blue box beside the front door | "Beside" becomes "next to". | "Beside" হয়েছে "next to"।
`,
      ),
    ],
  ),
  listening(
    2,
    "Behind the scenes of a theatre",
    "full-5/part-2",
    { G: ["Guide", "am_michael"] },
    `
N Part 2. You will hear a guide talking to visitors before a tour of a theatre. First, you have some time to look at questions 11 to 15.
P 35
N Now listen carefully, and answer questions 11 to 15.
P 1.5
G Good afternoon, everybody, and welcome to the Alhambra. My name's Martin. I've worked here for nineteen years, first as an electrician, and now I look after the building. Before we go in, let me tell you a little about the place. | শুভ অপরাহ্ন, সবাইকে Alhambra-য় স্বাগতম। আমি Martin। এখানে উনিশ বছর ধরে আছি, আগে electrician ছিলাম, এখন building-টা দেখাশোনা করি। ভেতরে যাওয়ার আগে জায়গাটা নিয়ে একটু বলি।
G A lot of people think it was always a theatre, because of the golden ceiling. In fact it was built as a market hall, in eighteen eighty-two. Farmers sold butter and eggs where you'll soon be sitting. It became a theatre thirty years later, after a fire had destroyed the old one in King Street. | সোনালি ছাদ দেখে অনেকে ভাবেন এটা সবসময় theatre ছিল। আসলে আঠারোশো বিরাশিতে বানানো হয় বাজার হিসেবে। একটু পরে যেখানে বসবেন, সেখানে কৃষকরা মাখন আর ডিম বিক্রি করতেন। ত্রিশ বছর পরে theatre হয়, King Street-এর পুরোনোটা আগুনে পুড়ে যাওয়ার পর।
G Ten years ago the council wanted to sell it, since the roof was leaking and there was no money for repairs. What saved it wasn't a rich man or a famous actor. The people of this town bought the seats. I mean that literally. For two hundred pounds you could have your name on a seat, and within six weeks all eight hundred and forty were gone. | দশ বছর আগে council এটা বেচে দিতে চায়, কারণ ছাদ দিয়ে পানি পড়ছিল আর সারানোর টাকা ছিল না। কোনো ধনী লোক বা বিখ্যাত অভিনেতা এটা বাঁচাননি। এই শহরের মানুষ আসনগুলো কিনে নেন। আক্ষরিক অর্থেই। দুইশো পাউন্ডে একটা আসনে নিজের নাম লেখানো যেত, আর ছয় সপ্তাহে আটশো চল্লিশটাই শেষ।
G Now, people always ask me about the ghost. There is a story about a lady in grey, but I've been here at every hour of the night and never met her. What I can show you is something better: our machine for thunder. It's a wooden channel under the roof, and we roll iron balls down it. Most theatres use a recording today. We still use the balls, not because we're old-fashioned, but because you can feel them in your stomach. No loudspeaker can do that. | সবাই আমাকে ভূতের কথা জিজ্ঞেস করেন। ধূসর পোশাকের এক মহিলার গল্প আছে, কিন্তু রাতের সব প্রহরে এখানে থেকেও তাঁর দেখা পাইনি। তবে আরও ভালো কিছু দেখাতে পারি: আমাদের বজ্রের যন্ত্র। ছাদের নিচে কাঠের একটা নালা, তাতে লোহার গোলা গড়িয়ে দিই। আজকাল বেশির ভাগ theatre recording চালায়। আমরা এখনও গোলা ব্যবহার করি, সেকেলে বলে নয়, বরং পেটে সেটা টের পাওয়া যায় বলে। কোনো loudspeaker তা পারে না।
G The tour takes about an hour and a half. There are a hundred and twelve stairs, and no lift behind the stage, so if that's too much for you, please tell me now. You can wait in the café, and I'll take you to see the stage at the end. You may take photographs everywhere, by the way, except in the workshop, because the designs for the next play are on the wall, and they're still a secret. | ঘুরে দেখতে দেড় ঘণ্টার মতো লাগে। একশো বারোটা সিঁড়ি, আর মঞ্চের পেছনে lift নেই, তাই আপনার জন্য বেশি হলে এখনই বলুন। Café-তে অপেক্ষা করতে পারেন, শেষে আমি মঞ্চ দেখাতে নিয়ে যাব। ছবি সবখানে তুলতে পারেন, শুধু workshop-এ নয়, কারণ পরের নাটকের নকশা দেয়ালে টাঙানো, আর সেগুলো এখনও গোপন।
N Before you hear the rest of the talk, you have some time to look at questions 16 to 20.
P 30
N Now listen, and answer questions 16 to 20.
P 1.5
G On the way you'll meet some of the people who work here. In the first room, that's Grace. She makes the wigs, and every one of them takes her about forty hours. She's the quiet one. Please don't be hurt if she doesn't look up. She counts the hairs. | পথে এখানকার কয়েকজন কর্মীর সাথে দেখা হবে। প্রথম ঘরে Grace। পরচুলা বানান, প্রতিটায় চল্লিশ ঘণ্টার মতো লাগে। উনি চুপচাপ মানুষ। মুখ তুলে না তাকালে কষ্ট পাবেন না। চুল গোনেন।
G Next door there's Omar, who's responsible for the costumes. Omar came to us from a hospital, believe it or not. He was a nurse for ten years and sewed in the evenings. He says that the two jobs have a lot in common: you help nervous people to get dressed. | পাশের ঘরে Omar, পোশাকের দায়িত্বে। বিশ্বাস করুন আর না করুন, Omar এসেছেন হাসপাতাল থেকে। দশ বছর nurse ছিলেন আর সন্ধ্যায় সেলাই করতেন। বলেন দুটো কাজে অনেক মিল: ঘাবড়ে যাওয়া মানুষকে পোশাক পরতে সাহায্য করা।
G In the workshop you'll find Helen. Everything you see on the stage has been through her hands: walls, trees, once even half an aeroplane. She never throws anything away. The door in our new play was a table last year, and before that it was a boat. | Workshop-এ পাবেন Helen-কে। মঞ্চে যা দেখেন সব তাঁর হাত দিয়ে গেছে: দেয়াল, গাছ, একবার আধখানা বিমানও। কিছুই ফেলে দেন না। নতুন নাটকের দরজাটা গত বছর ছিল table, তার আগে নৌকা।
G Then there's Dev, up in the little box with the lights. He's only twenty-two, and he's the newest of us all. He started in March. Ask him anything you like. He loves to explain, and he'll let one or two of you press a button. | তারপর Dev, ওপরে ছোট ঘরটায় আলোর সাথে। বয়স মাত্র বাইশ, আমাদের মধ্যে সবচেয়ে নতুন। মার্চে শুরু করেছেন। যা খুশি জিজ্ঞেস করবেন। বোঝাতে ভালোবাসেন, আর আপনাদের দু-একজনকে বোতামও টিপতে দেবেন।
G And finally Rosa. You won't see her name in any programme. She sits at the side of the stage with the book and tells everybody when it's their turn: the actors, the lights, the curtain. If Rosa's ill, we have a problem. Nobody else can do it. We found that out in January, when we had to send eight hundred people home. | সবশেষে Rosa। কোনো programme-এ তাঁর নাম দেখবেন না। মঞ্চের পাশে বই নিয়ে বসেন আর সবাইকে বলেন কখন কার পালা: অভিনেতা, আলো, পর্দা। Rosa অসুস্থ হলে আমরা বিপদে। আর কেউ পারে না। জানুয়ারিতে সেটা টের পাই, যখন আটশো মানুষকে বাড়ি পাঠাতে হয়েছিল।
G Right. If you're ready, please follow me, and mind your heads. | আচ্ছা। তৈরি থাকলে আসুন আমার সাথে, মাথা সাবধান।
P 5
N That is the end of Part 2. You now have a short time to check your answers.
P 30
`,
    [
      mcq(`
11 What was the building first used for? / a theatre / a market / a fire station | B | In fact it was built as a market hall | The fire was in the old theatre in King Street. | আগুন লেগেছিল King Street-এর পুরোনো theatre-এ।
12 How was the theatre saved? / The council paid for a new roof. / A famous actor gave money. / People in the town paid to have their names on seats. | C | For two hundred pounds you could have your name on a seat | The guide says that it was not a rich man or a famous actor. | Guide বলেন, কোনো ধনী লোক বা বিখ্যাত অভিনেতা নন।
13 Why does the theatre still use iron balls for thunder? / The effect on the audience is stronger. / They are cheaper than a recording. / It is an old tradition that people like. | A | because you can feel them in your stomach | He says it is not because they are old-fashioned. | তিনি বলেন, সেকেলে বলে নয়।
14 What should visitors do who have difficulty with stairs? / use the lift behind the stage / come back on another day / wait in the café | C | You can wait in the café, and I'll take you to see the stage at the end. | There is no lift behind the stage. | মঞ্চের পেছনে lift নেই।
15 Why must visitors not take photographs in the workshop? / The light could disturb the workers. / The plans for a new play are on show there. / The machines are dangerous. | B | the designs for the next play are on the wall, and they're still a secret | Designs are plans, and they are on the wall. | Designs মানে নকশা, দেয়ালে টাঙানো।
`),
      matching(
        ["What does the guide say about each of these people?", "Guide প্রত্যেকের সম্পর্কে কী বলেন?"],
        `
uses old things again
used to work in a hospital
is the only person who can do this job
does not like to talk about the ghost
concentrates so much that visitors may be ignored
enjoys answering questions
is leaving the theatre soon
`,
        `
16 Grace | E | Please don't be hurt if she doesn't look up. | She is counting and does not look up. | তিনি গুনছেন, মুখ তোলেন না।
17 Omar | B | He was a nurse for ten years | A nurse works in a hospital. | Nurse হাসপাতালে কাজ করেন।
18 Helen | A | The door in our new play was a table last year | She never throws anything away. | তিনি কিছুই ফেলে দেন না।
19 Dev | F | He loves to explain | He also lets visitors press a button. | দর্শকদের বোতামও টিপতে দেন।
20 Rosa | C | Nobody else can do it. | When she was ill, the play could not take place. | তিনি অসুস্থ থাকায় নাটক হতে পারেনি।
`,
      ),
    ],
  ),
  listening(
    3,
    "An experiment about handwriting",
    "full-5/part-3",
    { T: ["Tutor", "bf_isabella"], L: ["Leo", "am_puck"], N2: ["Nadia", "af_bella"] },
    `
N Part 3. You will hear two students, Leo and Nadia, talking to their tutor about a project on handwriting. First, you have some time to look at questions 21 to 24.
P 35
N Now listen carefully, and answer questions 21 to 24.
P 1.5
T Come in, both of you. So, you want to find out whether children still need to learn handwriting. That's a big question. | এসো দুজনেই। তাহলে তোমরা জানতে চাও বাচ্চাদের এখনও হাতের লেখা শেখার দরকার আছে কি না। বড় প্রশ্ন।
L It was Nadia's idea. Her little brother's school has stopped teaching joined writing. | ভাবনাটা Nadia-র। ওর ছোট ভাইয়ের স্কুলে জোড়া হাতের লেখা শেখানো বন্ধ করে দিয়েছে।
N2 And my mother was furious. But when I asked the teacher, she said that they needed the time for reading. I thought that was a fair point, actually. So I wanted to see what the research says. | আর মা খুব রেগে যান। কিন্তু শিক্ষককে জিজ্ঞেস করলে বলেন, সময়টা পড়ার জন্য দরকার। আসলে যুক্তিটা আমার ঠিকই লেগেছে। তাই দেখতে চেয়েছি গবেষণা কী বলে।
T And what does it say? | কী বলে?
L Well, there's a famous study with children of five who couldn't read yet. Some of them learned letters by typing them, and some by drawing them with a pencil. Afterwards they looked at the letters, and the researchers watched their brains. It was only in the second group that the parts for reading were active. | বিখ্যাত একটা গবেষণা আছে পাঁচ বছরের বাচ্চাদের নিয়ে, যারা তখনও পড়তে পারত না। কেউ অক্ষর শিখেছে type করে, কেউ pencil দিয়ে এঁকে। পরে ওরা অক্ষরগুলো দেখে, আর গবেষকরা ওদের মস্তিষ্ক দেখেন। শুধু দ্বিতীয় দলে পড়ার অংশগুলো সক্রিয় ছিল।
T Yes, I know it. It's a good study, but what would you say against it? | হ্যাঁ, জানি। ভালো গবেষণা, কিন্তু এর বিপক্ষে কী বলবে?
N2 There were only fifteen children in it. That's what worries me. And everybody quotes it, as if it had been fifteen hundred. | মাত্র পনেরোটা বাচ্চা ছিল। এটাই আমাকে ভাবায়। আর সবাই এমনভাবে এর কথা বলে যেন পনেরোশো ছিল।
T Exactly. So don't build your whole project on it. Now, whom are you going to test? I hope it's not children. You'd need permission from the parents and the school, and you've only got ten weeks. | ঠিক তাই। পুরো project এর ওপর দাঁড় করিও না। এখন, কাদের পরীক্ষা করবে? আশা করি বাচ্চাদের নয়। অভিভাবক আর স্কুলের অনুমতি লাগবে, আর হাতে মাত্র দশ সপ্তাহ।
L No, we thought of adults who are learning a new alphabet. There's a beginners' course in Arabic on Monday evenings. They're in the same position as the children, really: the letters are just shapes to them. | না, ভেবেছি এমন বড়দের কথা যারা নতুন বর্ণমালা শিখছেন। সোমবার সন্ধ্যায় Arabic-এর একটা শুরুর course আছে। ওঁরা আসলে বাচ্চাদের মতোই অবস্থায়: অক্ষরগুলো ওঁদের কাছে শুধু আকৃতি।
T Now that's clever. I hadn't thought of that. | এটা তো বুদ্ধির কাজ। আমার মাথায় আসেনি।
N Now you have some time to look at questions 25 and 26.
P 20
N Now listen, and answer questions 25 and 26.
P 1.5
T Have you talked to the teacher of the course? | Course-এর শিক্ষকের সাথে কথা বলেছ?
N2 Yesterday. He's happy to help, but he has two conditions. We can't use more than twenty minutes of his lesson. | গতকাল। উনি সাহায্য করতে রাজি, তবে দুটো শর্ত। ওঁর ক্লাসের বিশ মিনিটের বেশি নেওয়া যাবে না।
L I asked if we could pay the people who take part, and he said that he'd rather we didn't. | জিজ্ঞেস করেছিলাম, যাঁরা অংশ নেবেন তাঁদের টাকা দিতে পারি কি না, বললেন না দিলেই ভালো।
N2 That wasn't a condition, though, Leo. He just thought it was unnecessary. What he insisted on was that everybody should learn the same letters in the end. He doesn't want half of his class to fall behind. | ওটা কিন্তু শর্ত ছিল না, Leo। ওঁর শুধু দরকার মনে হয়নি। উনি যেটায় জোর দিয়েছেন তা হলো শেষে সবাই যেন একই অক্ষর শেখে। ওঁর ক্লাসের অর্ধেক পিছিয়ে পড়ুক, তা চান না।
L Right. So after the experiment, we teach each group what the other one has done. | ঠিক। তাই পরীক্ষার পর এক দলকে অন্য দলেরটা শেখাব।
T That's only fair. | এটাই ন্যায্য।
N Before you hear the rest of the discussion, you have some time to look at questions 27 to 30.
P 25
N Now listen, and answer questions 27 to 30.
P 1.5
T Talk me through it, then. What happens in those twenty minutes? | তাহলে ধাপে ধাপে বলো। ওই বিশ মিনিটে কী হবে?
N2 First we show everybody ten letters on a screen, and they hear the sound of each one. | প্রথমে সবাইকে screen-এ দশটা অক্ষর দেখাব, সাথে প্রতিটার ধ্বনি শুনবে।
L Then we divide them into two groups. We wanted to let them choose, but then all the young ones would go for the computers. So we'll use a coin. | তারপর দুই দলে ভাগ করব। ভেবেছিলাম ওঁরাই বেছে নিক, কিন্তু তাহলে তরুণরা সব computer-এ যাবে। তাই পয়সা দিয়ে ঠিক করব।
T Good. And then? | ভালো। তারপর?
N2 For ten minutes one group copies the letters with a pen, and the other one finds them on a keyboard. Then comes the test. They see thirty shapes, one after the other. Some are the letters they've learned, some are the same letters in a mirror, and they have to say which ones are right. | দশ মিনিট ধরে এক দল কলম দিয়ে অক্ষরগুলো নকল করবে, আরেক দল keyboard-এ খুঁজবে। তারপর পরীক্ষা। একটার পর একটা ত্রিশটা আকৃতি দেখবে। কিছু শেখা অক্ষর, কিছু আয়নায় উল্টো একই অক্ষর, আর বলতে হবে কোনগুলো ঠিক।
T In a mirror! That's nice. And will you test them only once? It's easy to remember something for five minutes. | আয়নায়! দারুণ। আর একবারই পরীক্ষা নেবে? পাঁচ মিনিট মনে রাখা তো সহজ।
L We did think about that. We'll do the same test again a week later, without telling them beforehand. | ভেবেছি ওটা। এক সপ্তাহ পরে একই পরীক্ষা আবার নেব, আগে থেকে না জানিয়ে।
T Otherwise they'd practise at home. Yes. Well, I'm impressed. Write it up in two pages, and send it to me by Thursday. Then we can apply to the committee. | নইলে বাসায় অনুশীলন করবে। হ্যাঁ। আমি মুগ্ধ। দুই পাতায় লিখে বৃহস্পতিবারের মধ্যে পাঠাও। তারপর committee-তে আবেদন করা যাবে।
N2 Do you think they'll say yes? | ওরা হ্যাঁ বলবে মনে হয়?
T Nobody gets hurt by the Arabic alphabet. They'll say yes. | Arabic বর্ণমালায় কারও ক্ষতি হয় না। হ্যাঁ-ই বলবে।
P 5
N That is the end of Part 3. You now have a short time to check your answers.
P 30
`,
    [
      mcq(`
21 What did Nadia think of the teacher's explanation? / It made her angry. / It seemed reasonable to her. / She did not believe it. | B | I thought that was a fair point, actually. | It was her mother who was furious. | রেগেছিলেন ওর মা।
22 What worries Nadia about the famous study? / The children were too young. / Nobody has repeated it. / Too few children took part. | C | There were only fifteen children in it. | Everybody quotes it as if it had been 1,500. | সবাই এমনভাবে বলে যেন ১,৫০০ ছিল।
23 Why does the tutor advise against testing children? / It would take too long to get permission. / Children cannot concentrate. / It has been done too often. | A | You'd need permission from the parents and the school, and you've only got ten weeks. | There is not enough time for that. | অত সময় নেই।
24 Why did the students choose people who are learning Arabic? / They know the teacher well. / The letters are as new to them as letters are to children. / Arabic is written from right to left. | B | They're in the same position as the children, really | For both, the letters are only shapes. | দুজনের কাছেই অক্ষর শুধু আকৃতি।
`),
      two(
        "Which TWO conditions did the teacher of the course make?",
        `
The students must not pay the people who take part.
The whole class has to learn the same things in the end.
He must be present during the experiment.
The results have to stay secret.
The experiment may only take a short time.
`,
        `
25 | B | What he insisted on was that everybody should learn the same letters in the end. | To insist on something is to make it a condition. | Insist on মানে শর্ত হিসেবে জোর দেওয়া।
26 | E | We can't use more than twenty minutes of his lesson. | Paying was only unnecessary, not forbidden. | টাকা দেওয়াটা শুধু অদরকারি মনে হয়েছে, নিষেধ নয়।
`,
      ),
      flow(
        "word",
        "How the experiment works",
        `
Everybody sees ten letters and hears their sounds
The students use a {27} to divide the class into two groups
One group copies the letters with a pen, the other finds them on a {28}
Test: thirty shapes, some of them turned round as in a {29}
The same test is repeated after a {30}
`,
        `
27 | coin | So we'll use a coin. | They do not let people choose. | নিজেদের বেছে নিতে দেবে না।
28 | keyboard | the other one finds them on a keyboard | Key-board, one word. | Key-board, এক শব্দ।
29 | mirror | some are the same letters in a mirror | Letters in a mirror are the wrong way round. | আয়নায় অক্ষর উল্টো দেখায়।
30 | week | We'll do the same test again a week later | The people will not be told beforehand. | আগে থেকে জানানো হবে না।
`,
      ),
    ],
  ),
  listening(
    4,
    "Lines that changed the shop",
    "full-5/part-4",
    { L: ["Lecturer", "bm_fable"] },
    `
N Part 4. You will hear part of a lecture about the history of the barcode. First, you have some time to look at questions 31 to 40.
P 45
N Now listen carefully, and answer questions 31 to 40.
P 1.5
L Good morning. Today's lecture is about something you've all touched today without looking at it: the barcode, that little pattern of black lines on everything we buy. | সুপ্রভাত। আজকের আলোচনা এমন কিছু নিয়ে যা আজ আপনারা সবাই না দেখেই ছুঁয়েছেন: barcode, কেনা সব জিনিসের গায়ের কালো দাগের ছোট নকশা।
L The story begins in nineteen forty-eight in Philadelphia. The head of a chain of food shops visited a technical college and begged for a system that would read prices by itself. Everything was typed in by hand then. It was slow, and the queues were long. The college wasn't interested. But a student called Bernard Silver had overheard the conversation, and he told his friend, Joseph Woodland. | গল্পের শুরু উনিশশো আটচল্লিশে, Philadelphia-য়। খাবারের দোকানের এক chain-এর প্রধান এক কারিগরি college-এ এসে অনুরোধ করেন এমন ব্যবস্থার, যা নিজে দাম পড়বে। তখন সব হাতে type করা হতো। ধীর কাজ, লম্বা লাইন। College আগ্রহ দেখায়নি। কিন্তু Bernard Silver নামের এক ছাত্র কথাগুলো শুনে ফেলে বন্ধু Joseph Woodland-কে বলেন।
L Woodland couldn't stop thinking about it. He left the college, moved to his grandfather's flat in Florida, and spent that winter on the beach. And there, one day, he had his idea. As a boy he'd learned Morse code, where every letter is made of dots and dashes. He put his fingers into the sand and pulled them towards him, and the dots became long lines, some thin and some thick. | Woodland ভাবনাটা মাথা থেকে তাড়াতে পারেননি। College ছেড়ে Florida-য় দাদার flat-এ চলে যান, শীতটা কাটান সৈকতে। আর সেখানেই একদিন মাথায় আসে। ছোটবেলায় Morse code শিখেছিলেন, যাতে প্রতিটা অক্ষর বিন্দু আর দাগ দিয়ে তৈরি। বালিতে আঙুল ঢুকিয়ে নিজের দিকে টানেন, আর বিন্দুগুলো হয়ে যায় লম্বা রেখা, কিছু সরু, কিছু মোটা।
L The two friends were given a patent in nineteen fifty-two. Their first design, by the way, wasn't a square with lines but a circle, like the target of an archer, so that it could be read from any direction. But there was no good way to read it. They needed a very strong light, and the lamp in their first machine was so hot that the paper began to smoke. The invention had come too early. They sold it for fifteen thousand dollars, and that was all they ever earned from it. | উনিশশো বায়ান্নয় দুই বন্ধু patent পান। প্রথম নকশাটা কিন্তু দাগওয়ালা চারকোনা ছিল না, ছিল বৃত্ত, তিরন্দাজের নিশানার মতো, যাতে যেকোনো দিক থেকে পড়া যায়। কিন্তু পড়ার ভালো উপায় ছিল না। খুব জোরালো আলো দরকার ছিল, আর প্রথম যন্ত্রের বাতি এত গরম যে কাগজ থেকে ধোঁয়া উঠতে শুরু করে। আবিষ্কারটা সময়ের আগে এসেছিল। পনেরো হাজার ডলারে বেচে দেন, এর বেশি কখনো আয় হয়নি।
L What was missing was the laser. It arrived in the nineteen sixties, and with small computers the idea came back to life. The first people to use barcodes in daily business weren't shopkeepers at all. They were the railways, who put coloured lines on the sides of their wagons. That ended badly, because the lines got dirty, and the machines couldn't read them. | যা ছিল না তা হলো laser। উনিশশো ষাটের দশকে তা আসে, আর ছোট computer-এর সাথে ভাবনাটা আবার প্রাণ পায়। রোজকার কাজে প্রথম barcode ব্যবহার করে কিন্তু দোকানদাররা নন। করে রেল, wagon-এর পাশে রঙিন দাগ দিয়ে। শেষটা ভালো হয়নি, কারণ দাগগুলো ময়লা হয়ে যেত, যন্ত্র পড়তে পারত না।
L Then the food shops of America agreed on one system for all of them. That was the real step forward, and it was a human one, not a technical one. They chose a design by George Laurer of IBM, with straight lines, because circles became unclear when the printing machine smeared the ink. | তারপর America-র খাবারের দোকানগুলো সবার জন্য এক ব্যবস্থায় একমত হয়। সত্যিকারের অগ্রগতি ওটাই, আর সেটা ছিল মানুষের, প্রযুক্তির নয়। তারা বেছে নেয় IBM-এর George Laurer-এর নকশা, সোজা দাগের, কারণ ছাপার যন্ত্রে কালি লেপ্টে গেলে বৃত্ত অস্পষ্ট হয়ে যেত।
L On the twenty-sixth of June, nineteen seventy-four, in a small town in Ohio, a shop assistant pulled the first product over a scanner. It was a packet of chewing gum. People had doubted that lines could be printed on something so small, so it was chosen on purpose. One of those packets is in a museum in Washington now. | উনিশশো চুয়াত্তরের ছাব্বিশে জুন, Ohio-র এক ছোট শহরে এক দোকানকর্মী প্রথম পণ্যটা scanner-এর ওপর দিয়ে টানেন। সেটা ছিল এক প্যাকেট chewing gum। এত ছোট জিনিসে দাগ ছাপা যাবে কি না তা নিয়ে সন্দেহ ছিল, তাই ইচ্ছে করেই ওটা বাছা হয়। তেমন একটা প্যাকেট এখন Washington-এর এক museum-এ।
L Not everybody was pleased. Customers were afraid that they'd be cheated if there was no price on the goods any more, and in some states a law was passed that every single tin had to carry one. Shop owners hesitated too, because the machines were expensive. Two years later a magazine announced that the scanner had failed. | সবাই খুশি হয়নি। ক্রেতাদের ভয় ছিল, জিনিসের গায়ে দাম না থাকলে ঠকানো হবে, আর কয়েকটা অঙ্গরাজ্যে আইন হয় যে প্রতিটা কৌটায় দাম থাকতে হবে। দোকানের মালিকরাও দ্বিধায় ছিলেন, কারণ যন্ত্রগুলো দামি। দুই বছর পরে এক magazine ঘোষণা করে, scanner ব্যর্থ।
L It hadn't, of course. And its greatest effect wasn't at the till. What the owners discovered was that they now knew exactly what they'd sold, every evening. They no longer had to close the shop to count the goods. They could order less and keep less, and the big chains, who understood this first, grew much faster than the small family shops. So a tool that was meant to make queues shorter changed who owns our streets. | অবশ্যই ব্যর্থ হয়নি। আর সবচেয়ে বড় প্রভাবটা টাকা নেওয়ার জায়গায় ছিল না। মালিকরা আবিষ্কার করেন, এখন প্রতি সন্ধ্যায় তাঁরা ঠিক জানেন কী বিক্রি হয়েছে। মাল গুনতে আর দোকান বন্ধ করতে হয় না। কম অর্ডার দেওয়া, কম জমা রাখা যায়, আর যে বড় chain-গুলো আগে এটা বোঝে, তারা ছোট পারিবারিক দোকানের চেয়ে অনেক দ্রুত বাড়ে। তাই যে যন্ত্রের উদ্দেশ্য ছিল লাইন ছোট করা, তা বদলে দিল আমাদের রাস্তার মালিক কারা।
L Next week we'll look at what comes after it. Thank you. | আগামী সপ্তাহে দেখব এর পরে কী আসছে। ধন্যবাদ।
P 5
N That is the end of the recording. You now have a short time to check your answers.
P 30
`,
    [
      notes(
        "word",
        "The history of the barcode",
        `
# The idea
1948: the owner of food shops asks a {31} for help
Woodland draws lines in the {32}, based on Morse code
The first design has the form of a {33}
Their machine fails, because its {34} is too hot
# The return
The idea becomes practical when the {35} has been invented
The first users are the {36}, but dirt on the lines causes problems
Straight lines are chosen because {37} could make circles unclear
First product to be scanned: a packet of {38}
# The effects
Customers fear that they will be {39}
Owners always know what they have sold, and do not have to {40} their goods any more
`,
        `
31 | college | visited a technical college and begged for a system | The college itself was not interested. | College নিজে আগ্রহ দেখায়নি।
32 | sand | He put his fingers into the sand and pulled them towards him | He spent the winter on the beach. | শীতটা কাটান সৈকতে।
33 | circle | wasn't a square with lines but a circle | It could be read from any direction. | যেকোনো দিক থেকে পড়া যেত।
34 | lamp | the lamp in their first machine was so hot that the paper began to smoke | They needed a very strong light. | খুব জোরালো আলো দরকার ছিল।
35 | laser | What was missing was the laser. | It arrived in the 1960s. | আসে ১৯৬০-এর দশকে।
36 | railways;railway | They were the railways, who put coloured lines on the sides of their wagons. | Not the shops, as one would expect. | দোকান নয়, যা মনে হওয়া স্বাভাবিক।
37 | ink | circles became unclear when the printing machine smeared the ink | To smear is to spread a wet colour by mistake. | Smear মানে ভেজা রং লেপ্টে যাওয়া।
38 | gum | It was a packet of chewing gum. | "Chewing gum" is two words, so only the last one is needed: a packet of gum. | "Chewing gum" দুই শব্দ, তাই শুধু শেষেরটা লাগে: a packet of gum।
39 | cheated | Customers were afraid that they'd be cheated | After will be comes the third form: cheated. | Will be-র পরে তৃতীয় রূপ: cheated।
40 | count | They no longer had to close the shop to count the goods. | After have to comes the plain form. | Have to-র পরে মূল রূপ।
`,
      ),
    ],
  ),
];
