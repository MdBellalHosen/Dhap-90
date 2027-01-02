import type { ListeningSection } from "@/features/tests/types";

import { flow, form, listening, matching, mcq, notes, two } from "./write";

/* Full Test 2, Listening. */

export const listening2: ListeningSection[] = [
  listening(
    1,
    "Moving to a new flat",
    "full-2/part-1",
    { S: ["Steve", "am_michael"], H: ["Hannah", "bf_emma"] },
    `
N Part 1. You will hear a woman called Hannah telephoning a removal company to ask about moving her things to a new flat. First, you have some time to look at questions 1 to 5.
P 25
N Now listen carefully, and answer questions 1 to 5.
P 1.5
S Good afternoon, Carter's Removals, Steve speaking. | শুভ অপরাহ্ন, Carter's Removals, Steve বলছি।
H Oh, hello. I'm moving to a new flat next month, and I'd like to know what it would cost. | হ্যালো। আগামী মাসে নতুন flat-এ উঠছি, কত লাগবে জানতে চাই।
S No problem. I'll need to ask you a few questions. Can I have your name first? | অসুবিধা নেই। কয়েকটা প্রশ্ন করতে হবে। আগে নামটা বলবেন?
H It's Hannah Pellow. That's P, E, double L, O, W. | আমার নাম Hannah Pellow। বানান P, E, দুটো L, O, W।
S Pellow. Thank you. And where are you moving from, Hannah? | Pellow। ধন্যবাদ। কোথা থেকে যাচ্ছেন, Hannah?
H I'm at twenty-seven Orchard Road, here in Dunford. | সাতাশ Orchard Road, এখানেই Dunford-এ।
S I know it. Those are the tall houses near the station, aren't they? Which floor are you on? | চিনি। Station-এর কাছের উঁচু বাড়িগুলো, তাই না? কোন তলায়?
H The third, I'm afraid, and there's no lift. The new place is much easier. It's on the ground floor. | দুঃখের বিষয় তৃতীয় তলায়, lift নেই। নতুন জায়গাটা অনেক সহজ। নিচতলায়।
S That helps. And how far away is it? | তাতে সুবিধা। কত দূরে?
H Not far. It's in Milbury, on the other side of the river. About twelve miles, I think. | বেশি না। Milbury-তে, নদীর ওপারে। মনে হয় বারো মাইলের মতো।
S Lovely. Now, what about the date? Most people want the weekend, but it's cheaper in the middle of the week. | চমৎকার। তারিখ? বেশির ভাগ মানুষ সপ্তাহান্ত চান, কিন্তু সপ্তাহের মাঝখানে সস্তা।
H I have to be out by the thirtieth of April. I was thinking of Saturday the twenty-eighth, but if it's cheaper I can take a day off. | ত্রিশে এপ্রিলের মধ্যে ছাড়তে হবে। শনিবার আটাশ তারিখ ভাবছিলাম, কিন্তু সস্তা হলে একদিন ছুটি নিতে পারি।
S I could do Wednesday the twenty-fifth. | পঁচিশ তারিখ বুধবার পারব।
H The twenty-fifth is fine. | পঁচিশ তারিখ ঠিক আছে।
N Before you hear the rest of the conversation, you have some time to look at questions 6 to 10.
P 25
N Now listen, and answer questions 6 to 10.
P 1.5
S So, what have you got? Just tell me the big things. | তাহলে কী কী আছে? শুধু বড় জিনিসগুলো বলুন।
H A double bed, a sofa, a desk and about fifteen boxes of books. And there's a piano. | একটা double bed, sofa, desk, আর প্রায় পনেরো বাক্স বই। আর একটা piano আছে।
S Ah. From the third floor, without a lift. We can do it, but I'd have to send three men instead of two. | আহা। তৃতীয় তলা থেকে, lift ছাড়া। পারব, কিন্তু দুজনের বদলে তিনজন পাঠাতে হবে।
H I thought so. Is there anything that you don't take? | তাই ভেবেছিলাম। এমন কিছু আছে যা আপনারা নেন না?
S Yes. We aren't allowed to carry plants, because our insurance doesn't cover them. People are often surprised about that. You'd have to take those in your own car. | আছে। গাছ নিতে পারি না, কারণ আমাদের বিমায় পড়ে না। শুনে অনেকেই অবাক হন। ওগুলো নিজের গাড়িতে নিতে হবে।
H That's all right, I've only got two. And do I have to pack everything myself? | ঠিক আছে, আমার মাত্র দুটো। সবকিছু কি নিজেকে গোছাতে হবে?
S Everything except the kitchen. Cups and plates are what breaks most often, so we like to pack those ourselves. We'll bring paper for that. | রান্নাঘর ছাড়া সব। কাপ-প্লেটই সবচেয়ে বেশি ভাঙে, তাই ওগুলো নিজেরাই গোছাই। সেজন্য কাগজ নিয়ে আসব।
H Oh, that's good to know. So, what would it cost? | জেনে ভালো লাগল। তাহলে কত লাগবে?
S Let me see. With two men it would be three hundred and ten pounds. With three men it's three hundred and ninety. That's with the insurance. | দেখি। দুজনে হলে তিনশো দশ পাউন্ড। তিনজনে তিনশো নব্বই। বিমাসহ।
H OK. That's a little more than I'd hoped, but I don't want anybody to get hurt. | আচ্ছা। যা ভেবেছিলাম তার চেয়ে একটু বেশি, কিন্তু কেউ ব্যথা পাক চাই না।
S Very wise. Oh, and one more thing. We need a place for the lorry in front of the house. Could you ask the neighbours to move their cars? | বুদ্ধিমানের কথা। আর একটা জিনিস। বাসার সামনে লরির জায়গা লাগবে। প্রতিবেশীদের গাড়ি সরাতে বলতে পারবেন?
H I'll put a note through their doors. What time would you come? | দরজায় একটা চিরকুট দিয়ে দেব। কখন আসবেন?
S At eight, if that isn't too early. Then we'll have finished by two. I'll send you an email with all of this, and you just have to answer it with yes. | আটটায়, যদি খুব সকাল না হয়। তাহলে দুটোর মধ্যে শেষ। সব লিখে একটা email পাঠাব, আপনি শুধু yes লিখে উত্তর দেবেন।
H Great. Thanks for your help, Steve. | দারুণ। সাহায্যের জন্য ধন্যবাদ, Steve।
P 5
N That is the end of Part 1. You now have a short time to check your answers.
P 30
`,
    [
      form(
        "wordOrNumber",
        "Carter's Removals: customer details",
        `
Name | Hannah {1}
From | 27 {2} Road, Dunford
Floor | {3}, without a lift
To | Milbury, about {4} miles away
Date | {5} April
`,
        `
1 | Pellow | That's P, E, double L, O, W. | "Double L" means that you write L twice. | "Double L" মানে L দুবার লিখতে হবে।
2 | Orchard | I'm at twenty-seven Orchard Road | The name of a road begins with a capital letter. | রাস্তার নাম বড় হাতের অক্ষরে শুরু।
3 | third;3rd;3 | The third, I'm afraid, and there's no lift. | The new flat is on the ground floor, not the old one. | নিচতলায় নতুন flat, পুরোনোটা নয়।
4 | 12 | About twelve miles, I think. | Twelve, not twenty. | Twelve, twenty নয়।
5 | 25;25th | I could do Wednesday the twenty-fifth. | First she thinks of the twenty-eighth, and the thirtieth is the last day possible. | আগে আটাশের কথা ভাবেন, আর ত্রিশ হলো শেষ দিন।
`,
      ),
      notes(
        "wordOrNumber",
        "What has been agreed",
        `
Three men are needed because of the {6}
The company does not carry {7}
The workers will pack the things from the {8}
Price with insurance: £{9}
Hannah has to ask her neighbours to move their {10}
`,
        `
6 | piano | And there's a piano. | It has to come down three floors without a lift. | Lift ছাড়া তিন তলা নামাতে হবে।
7 | plants | We aren't allowed to carry plants | The insurance does not cover them. | বিমায় এগুলো পড়ে না।
8 | kitchen | Everything except the kitchen. | Cups and plates break most often. | কাপ-প্লেট সবচেয়ে বেশি ভাঙে।
9 | 390 | With three men it's three hundred and ninety. | Three hundred and ten is the price with two men. | তিনশো দশ হলো দুজনের দাম।
10 | cars | Could you ask the neighbours to move their cars? | The lorry needs the space. | জায়গাটা লরির জন্য দরকার।
`,
      ),
    ],
  ),
  listening(
    2,
    "The Ravensdale Walking Festival",
    "full-2/part-2",
    { D: ["Diana", "bf_isabella"] },
    `
N Part 2. You will hear a woman called Diana talking on local radio about a walking festival. First, you have some time to look at questions 11 to 15.
P 30
N Now listen carefully, and answer questions 11 to 15.
P 1.5
D Thanks, Colin. Yes, the Ravensdale Walking Festival is back, and for the first time it's in September. It used to be in May, which is lovely, but the farmers asked us to change, because their sheep have young ones in spring and don't like visitors. | ধন্যবাদ, Colin। হ্যাঁ, Ravensdale Walking Festival ফিরেছে, আর এই প্রথম সেপ্টেম্বরে। আগে হতো মে মাসে, সুন্দর সময়, কিন্তু কৃষকরা বদলাতে বলেন, কারণ বসন্তে ভেড়ার বাচ্চা হয়, তখন ওরা অতিথি পছন্দ করে না।
D The festival began ten years ago with a very small idea. Our village shop was about to close, and we hoped that some walkers would come and buy a sandwich. In the first year we had forty people. Last year it was nearly two thousand, and the shop now employs three people. | দশ বছর আগে খুব ছোট একটা ভাবনা থেকে শুরু। আমাদের গ্রামের দোকানটা বন্ধ হতে যাচ্ছিল, ভেবেছিলাম কিছু পথিক এসে sandwich কিনবে। প্রথম বছর চল্লিশজন এসেছিল। গত বছর প্রায় দুই হাজার, আর দোকানে এখন তিনজন কাজ করে।
D Now, the walks are free, and they'll stay free. But we do ask everybody to book. That isn't because of money. We simply can't have a hundred people behind one guide on a narrow path. Twenty is the limit for each group. | হাঁটাগুলো বিনা পয়সায়, আর তাই থাকবে। তবে সবাইকে booking করতে বলি। টাকার জন্য নয়। সরু পথে এক guide-এর পেছনে একশো মানুষ সম্ভব নয়। প্রতি দলে সর্বোচ্চ বিশজন।
D What should you bring? Good shoes, of course, and a warm jumper, even if the sun is shining. You don't need a map, because there's always a guide. But please carry enough to drink. There are no shops up there, and we had two people last year who felt ill because they'd brought nothing. | কী আনবেন? অবশ্যই ভালো জুতা, আর রোদ থাকলেও গরম সোয়েটার। Map লাগবে না, কারণ সবসময় guide থাকেন। কিন্তু যথেষ্ট পানীয় রাখুন। ওপরে দোকান নেই, আর গত বছর দুজন অসুস্থ হন কারণ কিছুই আনেননি।
D One more thing. Please leave the car at home if you can. We have a field where you can park, but it was so muddy last year that a tractor had to pull people out. There's a bus from Ravensdale station every half hour, and it takes you straight to the start. | আরেকটা কথা। পারলে গাড়ি বাসায় রেখে আসুন। গাড়ি রাখার মাঠ আছে, কিন্তু গত বছর এত কাদা ছিল যে tractor দিয়ে টেনে বের করতে হয়েছে। Ravensdale station থেকে আধা ঘণ্টা পরপর bus আছে, সোজা শুরুর জায়গায় নিয়ে যায়।
N Before you hear the rest of the talk, you have some time to look at questions 16 to 20.
P 30
N Now listen, and answer questions 16 to 20.
P 1.5
D So let me tell you about some of the walks, because there are fourteen this year, and choosing isn't easy. | কয়েকটা হাঁটার কথা বলি, কারণ এ বছর চৌদ্দটা আছে, আর বাছা সহজ নয়।
D If you have small children, take the Mill Walk. It's only two kilometres, it's flat, and somebody in a costume tells a story at every stop. Last year it was about a dragon. | ছোট বাচ্চা থাকলে Mill Walk নিন। মাত্র দুই কিলোমিটার, সমতল, আর প্রতিটা থামার জায়গায় পোশাক পরা একজন গল্প বলেন। গত বছর ছিল dragon-এর গল্প।
D The High Ridge is quite the opposite. You'll be out for seven hours, and some of the path is so steep that you need your hands. Please only come if you walk a lot. | High Ridge ঠিক উল্টো। সাত ঘণ্টা বাইরে থাকবেন, আর পথের কিছু অংশ এত খাড়া যে হাত লাগাতে হয়। অনেক হাঁটার অভ্যাস থাকলে তবেই আসুন।
D Then there's the Quarry Walk. It doesn't look beautiful at first, but an old man who worked there for forty years comes with us, and he explains how the stone was cut. You won't forget him. | তারপর Quarry Walk। প্রথমে সুন্দর লাগে না, কিন্তু চল্লিশ বছর ওখানে কাজ করা এক বৃদ্ধ সাথে আসেন, আর বোঝান পাথর কীভাবে কাটা হতো। তাঁকে ভুলতে পারবেন না।
D My own favourite is the Owl Walk. It starts when the others finish, at nine in the evening. You walk without lamps, you don't speak, and you'd be amazed how much you can hear. | আমার নিজের প্রিয় Owl Walk। অন্যগুলো শেষ হলে শুরু হয়, রাত নয়টায়। বাতি ছাড়া হাঁটবেন, কথা বলবেন না, আর অবাক হবেন কত কিছু শোনা যায়।
D And finally the Farm Walk. It goes past four farms, and at each of them you can taste something, cheese, apple juice, fresh bread. I have to warn you that people come back heavier than they left. | সবশেষে Farm Walk। চারটা খামারের পাশ দিয়ে যায়, প্রতিটায় কিছু চেখে দেখা যায়: পনির, আপেলের রস, তাজা রুটি। সাবধান করে দিই, মানুষ যাওয়ার চেয়ে ভারী হয়ে ফেরে।
D You'll find all fourteen walks on our website, and you can book from tomorrow morning. | চৌদ্দটা হাঁটাই আমাদের website-এ পাবেন, কাল সকাল থেকে booking করা যাবে।
P 5
N That is the end of Part 2. You now have a short time to check your answers.
P 30
`,
    [
      mcq(`
11 Why is the festival in September this year? / The weather is better then. / It is better for the animals. / More visitors can come. | B | the farmers asked us to change, because their sheep have young ones in spring | The farmers asked for it because of their sheep. | ভেড়ার জন্য কৃষকরা চেয়েছিলেন।
12 The first festival was held in order to / help a shop. / repair the paths. / find new guides. | A | Our village shop was about to close, and we hoped that some walkers would come | The walkers were meant to buy something there. | আশা ছিল পথিকরা ওখানে কিছু কিনবেন।
13 Why do people have to book? / to pay for the guide / to get a discount / to keep the groups small | C | Twenty is the limit for each group. | She says that it is not because of money. | তিনি বলেন, টাকার জন্য নয়।
14 What does Diana say is most important to bring? / a map / a warm jumper / something to drink | C | But please carry enough to drink. | "But please" shows what matters most, and two people fell ill without it. | "But please" বোঝায় কোনটা সবচেয়ে জরুরি, এটা ছাড়া দুজন অসুস্থ হন।
15 How should people travel to the festival? / by bus / by car / by bicycle | A | There's a bus from Ravensdale station every half hour | The field for cars was too muddy last year. | গাড়ির মাঠে গত বছর খুব কাদা ছিল।
`),
      matching(
        ["What is special about each walk?", "প্রতিটা হাঁটার বিশেষত্ব কী?"],
        `
It is done in silence.
It is very hard.
It follows a river.
Visitors can try local food.
It is planned for families.
Somebody talks about his old job.
It ends at a castle.
`,
        `
16 the Mill Walk | E | If you have small children, take the Mill Walk. | It is short and flat, and there is a story. | ছোট আর সমতল, সাথে গল্প।
17 the High Ridge | B | some of the path is so steep that you need your hands | Seven hours and a steep path: very hard. | সাত ঘণ্টা আর খাড়া পথ: খুব কঠিন।
18 the Quarry Walk | F | an old man who worked there for forty years comes with us | He explains how the stone was cut. | তিনি বোঝান পাথর কীভাবে কাটা হতো।
19 the Owl Walk | A | You walk without lamps, you don't speak | No speaking means silence. | কথা না বলা মানে নীরবতা।
20 the Farm Walk | D | at each of them you can taste something, cheese, apple juice, fresh bread | To taste is to try food. | Taste মানে চেখে দেখা।
`,
      ),
    ],
  ),
  listening(
    3,
    "An experiment about notes",
    "full-2/part-3",
    { Y: ["Yusuf", "bm_fable"], C: ["Clare", "af_bella"] },
    `
N Part 3. You will hear two students called Yusuf and Clare discussing a psychology experiment about taking notes. First, you have some time to look at questions 21 to 24.
P 30
N Now listen carefully, and answer questions 21 to 24.
P 1.5
C Hi, Yusuf. Have you looked at the results? I've only seen the first page. | Hi, Yusuf। ফলগুলো দেখেছ? আমি শুধু প্রথম পাতাটা দেখেছি।
Y I have, and I'm still a bit confused. We wanted to know if students remember a lecture better when they write by hand than when they type. | দেখেছি, আর এখনও একটু গুলিয়ে আছি। আমরা জানতে চেয়েছিলাম, type করার চেয়ে হাতে লিখলে ছাত্ররা lecture ভালো মনে রাখে কি না।
C Right. And everybody told us that we'd find nothing new, because it's been done before. | ঠিক। আর সবাই বলেছিল নতুন কিছু পাব না, কারণ এটা আগেই হয়েছে।
Y Well, that's why Professor Lang let us add something. We tested them twice, once on the same day and once a week later. Nobody in our department had done the second part. | সেজন্যই তো Professor Lang আমাদের একটা জিনিস যোগ করতে দিলেন। দুবার পরীক্ষা নিয়েছি, একবার সেদিনই, আরেকবার এক সপ্তাহ পরে। আমাদের বিভাগে দ্বিতীয় অংশটা কেউ করেনি।
C So what came out? I'd guess that the people with the pens won. | তাহলে কী বেরোল? আমার আন্দাজ, কলমওয়ালারা জিতেছে।
Y On the same day there was no difference at all. I was quite disappointed. But after a week, the writers remembered far more of the ideas. | সেদিন কোনো তফাতই ছিল না। বেশ হতাশ হয়েছিলাম। কিন্তু এক সপ্তাহ পরে যারা হাতে লিখেছে তারা ভাবনাগুলো অনেক বেশি মনে রেখেছে।
C And the facts? Names, dates and so on? | আর তথ্য? নাম, তারিখ এসব?
Y There the typists were slightly better a week later. They simply write down more words. | সেখানে এক সপ্তাহ পরে যারা type করেছে তারা একটু ভালো। তারা তো শব্দই বেশি লেখে।
C That makes sense. If you type, you can copy every sentence. With a pen you have to choose, and choosing means thinking. | যুক্তি আছে। Type করলে প্রতিটা sentence তুলে নেওয়া যায়। কলমে বাছতে হয়, আর বাছা মানেই ভাবা।
Y Exactly. That's going to be our main point. | ঠিক তাই। এটাই হবে আমাদের মূল কথা।
C What did Professor Lang say about the number of people? We only had thirty-six. | মানুষের সংখ্যা নিয়ে Professor Lang কী বললেন? আমাদের তো মাত্র ছত্রিশজন ছিল।
Y She said that it's small, but fine for a student project. What she didn't like was that they were all from our own course. They know too much about memory. | বলেছেন, কম, কিন্তু ছাত্রদের project-এর জন্য চলে। যেটা তাঁর পছন্দ হয়নি: সবাই আমাদের নিজেদের course-এর। তারা স্মৃতি নিয়ে বেশি জানে।
N Before you hear the rest of the conversation, you have some time to look at questions 25 to 30.
P 30
N Now listen, and answer questions 25 to 30.
P 1.5
C Oh dear, that's true. We should say that openly in the report. What else should go into the last part, about the problems? | হায়, কথাটা ঠিক। Report-এ সেটা খোলাখুলি বলা উচিত। সমস্যা নিয়ে শেষ অংশে আর কী যাবে?
Y Some of the computers were quite old, I suppose, and a few people complained. | কয়েকটা computer বেশ পুরোনো ছিল, কয়েকজন অভিযোগও করেছে।
C But they all worked. I don't think it matters. What about the lecture itself? It was about the history of salt, and it was only twelve minutes long. | কিন্তু সবগুলোই চলেছে। মনে হয় না ওটা জরুরি। Lecture-টা নিয়ে কী বলো? লবণের ইতিহাস নিয়ে ছিল, মাত্র বারো মিনিটের।
Y Yes, that's a real problem. A real lecture lasts an hour. Your hand gets tired, and you stop listening. We can't say what would happen then. | হ্যাঁ, এটা আসল সমস্যা। সত্যিকারের lecture এক ঘণ্টার। হাত ব্যথা হয়ে যায়, শোনা বন্ধ হয়ে যায়। তখন কী হতো আমরা বলতে পারি না।
C And then there's the break. Between the lecture and the first test they could talk to each other, and I saw two of them comparing their notes! | আর তারপর বিরতিটা। Lecture আর প্রথম পরীক্ষার মাঝখানে তারা কথা বলতে পেরেছে, দুজনকে তো notes মেলাতে দেখেছি!
Y No! Then that has to go in as well. At least nobody left early, and the room was quiet. | না! তাহলে ওটাও লিখতে হবে। অন্তত কেউ আগে চলে যায়নি, আর ঘরটা শান্ত ছিল।
C So let's do it better next time. How would you plan it? | তাহলে পরেরবার ভালো করে করি। তুমি কীভাবে সাজাবে?
Y First, I'd put up a poster in the library, so that we get students from every department. | প্রথমে library-তে একটা poster লাগাব, যাতে সব বিভাগের ছাত্র পাই।
C Good. And then I'd give them a short test before the lecture, to find out how fast they can type. | ভালো। তারপর lecture-এর আগে ছোট একটা পরীক্ষা নেব, কত দ্রুত type করতে পারে জানতে।
Y Oh, nice, we never thought of their speed. Then comes the lecture, a whole hour this time. And straight after it we collect all the notes, so that nobody can look at them at home. | বাহ, তাদের গতির কথা আমরা ভাবিইনি। তারপর lecture, এবার পুরো এক ঘণ্টা। আর শেষ হওয়ার সাথে সাথে সব notes নিয়ে নেব, যাতে কেউ বাসায় দেখতে না পারে।
C Yes. And then only one test, a month later. That's what really counts for an exam. | হ্যাঁ। তারপর একটাই পরীক্ষা, এক মাস পরে। Exam-এর জন্য সেটাই আসলে জরুরি।
Y I like it. Let's suggest it in the last paragraph. | পছন্দ হলো। শেষ paragraph-এ প্রস্তাবটা দিই।
P 5
N That is the end of Part 3. You now have a short time to check your answers.
P 30
`,
    [
      mcq(`
21 What was new about the students' experiment? / It compared pens and computers. / It had a second test later. / It was done with a professor. | B | We tested them twice, once on the same day and once a week later. | The comparison itself had been done before. | তুলনাটা আগেই হয়েছিল।
22 What did the first test show? / The two groups were equal. / The students who wrote by hand were better. / The students who typed were better at ideas. | A | On the same day there was no difference at all. | The difference for ideas came after a week. | ভাবনার তফাতটা আসে এক সপ্তাহ পরে।
23 According to Clare, writing by hand helps because people / write more words. / copy every sentence. / have to decide what matters. | C | With a pen you have to choose, and choosing means thinking. | To choose is to decide what is important. | বাছা মানে কোনটা জরুরি ঠিক করা।
24 What did Professor Lang criticise? / the number of people / the kind of people / the length of the report | B | What she didn't like was that they were all from our own course. | Thirty-six people were fine for a student project. | ছাত্রদের project-এর জন্য ছত্রিশজন ঠিক ছিল।
`),
      two(
        "Which TWO problems will the students mention in their report?",
        `
Some computers were old.
The lecture was too short.
The room was noisy.
People left before the end.
People could speak to each other before the test.
`,
        `
25 | B | Yes, that's a real problem. A real lecture lasts an hour. | Theirs took only twelve minutes. | তাদেরটা ছিল মাত্র বারো মিনিট।
26 | E | Between the lecture and the first test they could talk to each other | The computers worked, the room was quiet, and nobody left early. | Computer চলেছে, ঘর শান্ত ছিল, কেউ আগে যায়নি।
`,
      ),
      flow(
        "word",
        "Plan for the next experiment",
        `
Put up a poster in the {27}
Test how fast the students can {28}
Give a lecture that lasts one {29}
Collect the {30} at once
Test everybody after a month
`,
        `
27 | library | I'd put up a poster in the library | So that students from every department see it. | যাতে সব বিভাগের ছাত্র দেখে।
28 | type | to find out how fast they can type | After can comes the plain form: type. | Can-এর পরে মূল রূপ: type।
29 | hour | Then comes the lecture, a whole hour this time. | The first lecture was only twelve minutes long. | প্রথম lecture ছিল মাত্র বারো মিনিট।
30 | notes | straight after it we collect all the notes | "Straight after it" becomes "at once". | "Straight after it" হয়েছে "at once"।
`,
      ),
    ],
  ),
  listening(
    4,
    "How the lift changed the city",
    "full-2/part-4",
    { L: ["Lecturer", "bm_fable"] },
    `
N Part 4. You will hear part of a lecture about the history of the lift. First, you have some time to look at questions 31 to 40.
P 45
N Now listen carefully, and answer questions 31 to 40.
P 1.5
L Good morning. When people speak about the machines that made the modern city, they mention the car, the train, perhaps the telephone. Hardly anyone thinks of the lift. And yet without it, none of our cities would look as they do. | সুপ্রভাত। আধুনিক শহর গড়া যন্ত্রের কথা উঠলে মানুষ বলে গাড়ি, train, হয়তো telephone। Lift-এর কথা প্রায় কেউ ভাবে না। অথচ এটা ছাড়া আমাদের কোনো শহরই এমন দেখাত না।
L Machines that raise things are very old. In ancient Rome, wild animals were brought up to the arena by lifts that were pulled by slaves. In the Middle Ages, some monks in Greece lived on top of high rocks, and they pulled up their visitors in a net. It's said that a visitor once asked how often the rope was replaced, and a monk answered: when it breaks. | জিনিস ওপরে তোলার যন্ত্র খুব পুরোনো। প্রাচীন Rome-এ দাসদের টানা lift-এ বন্য প্রাণী তোলা হতো মঞ্চে। মধ্যযুগে Greece-এর কিছু সন্ন্যাসী উঁচু পাথরের মাথায় থাকতেন, আর অতিথিদের জালে করে টেনে তুলতেন। কথিত আছে, এক অতিথি জিজ্ঞেস করেন দড়ি কত দিন পরপর বদলানো হয়, আর সন্ন্যাসী বলেন: যখন ছেঁড়ে।
L That story shows the real problem. It wasn't power. By eighteen fifty, steam engines could lift almost anything. It was fear. Factories used lifts for goods, but no sensible person would step into one. | গল্পটা আসল সমস্যাটা দেখায়। সমস্যা শক্তি ছিল না। আঠারোশো পঞ্চাশ সালের মধ্যে steam engine প্রায় সবই তুলতে পারত। সমস্যা ছিল ভয়। কারখানায় মালের জন্য lift ছিল, কিন্তু কোনো বুদ্ধিমান মানুষ তাতে উঠত না।
L The answer came from Elisha Otis, who worked in a bed factory near New York. He had built a spring into his lift. As long as the rope was tight, the spring stayed flat. If the rope broke, it jumped out on both sides and held the platform. In eighteen fifty-four he showed it to the public at a big exhibition. He stood on a platform, high above the crowd, and asked a man with a sword to cut the rope. The platform fell a few centimetres and stopped. All safe, gentlemen, he said, and took off his hat. | উত্তর আসে Elisha Otis-এর কাছ থেকে, যিনি New York-এর কাছে এক খাটের কারখানায় কাজ করতেন। নিজের lift-এ তিনি একটা spring বসান। দড়ি টানটান থাকলে spring চ্যাপ্টা থাকত। দড়ি ছিঁড়লে দুপাশে লাফিয়ে বেরিয়ে মঞ্চটা ধরে ফেলত। আঠারোশো চুয়ান্নতে বড় এক প্রদর্শনীতে জনতাকে দেখান। ভিড়ের অনেক ওপরে একটা মঞ্চে দাঁড়িয়ে এক তলোয়ারওয়ালাকে দড়ি কাটতে বলেন। মঞ্চ কয়েক সেন্টিমিটার নেমে থেমে গেল। সব নিরাপদ, ভদ্রমহোদয়গণ, বলে তিনি টুপি খুললেন।
L Three years later the first lift for passengers opened in a shop on Broadway. It was slow, with a small sofa inside, and many customers came only to ride it. | তিন বছর পর Broadway-র এক দোকানে যাত্রীদের প্রথম lift চালু হয়। ধীর গতির, ভেতরে ছোট একটা sofa, আর অনেক ক্রেতা আসত শুধু চড়তে।
L Now look at what happened to buildings. Until then the best rooms were on the first floor. The higher you lived, the poorer you were, because nobody with money wanted to climb six flights of stairs. Servants slept under the roof. With the lift, everything turned upside down. The top floor was quiet, it had clean air and a wonderful view, and suddenly it was the most expensive of all. Hotels noticed this first. | এবার দেখুন building-এর কী হলো। তখন পর্যন্ত সেরা ঘর ছিল দোতলায়। যত ওপরে থাকতেন তত গরিব, কারণ টাকাওয়ালা কেউ ছয় তলা সিঁড়ি ভাঙতে চাইত না। চাকররা ঘুমাত ছাদের নিচে। Lift আসায় সব উল্টে গেল। সবচেয়ে ওপরের তলা শান্ত, পরিষ্কার বাতাস, চমৎকার দৃশ্য, আর হঠাৎ সেটাই সবচেয়ে দামি। Hotel-গুলো প্রথম এটা খেয়াল করে।
L Of course, tall buildings also needed steel. But steel alone wouldn't have been enough. Nobody would rent an office on the fortieth floor if he had to walk there. | অবশ্য উঁচু building-এর জন্য steel-ও লেগেছে। কিন্তু শুধু steel যথেষ্ট হতো না। হেঁটে উঠতে হলে চল্লিশ তলায় কেউ অফিস ভাড়া নিত না।
L The lift changed the way we behave, too. It put strangers in a small box, very close to each other. In many early lifts there was a mirror on the wall, and not because people were vain. Passengers complained that the ride was too slow, and a mirror gave them something to do. The complaints stopped, although the speed was the same. | Lift আমাদের আচরণও বদলেছে। অচেনা মানুষদের ছোট এক বাক্সে খুব কাছাকাছি এনেছে। অনেক পুরোনো lift-এ দেয়ালে আয়না ছিল, আর তা মানুষ অহংকারী বলে নয়। যাত্রীরা অভিযোগ করত lift ধীর, আর আয়না তাদের একটা কাজ দিল। গতি একই থাকল, অভিযোগ বন্ধ হয়ে গেল।
L What comes next? The problem today is the rope itself. In a very tall tower, a steel rope becomes so heavy that it can hardly carry its own weight, and that's why you have to change lifts half way up. One company now uses ropes of carbon, which are much lighter. Another has built a lift without any rope. It's moved by magnets, like some fast trains, and it can also travel sideways. | এরপর কী? আজকের সমস্যা দড়িটাই। খুব উঁচু tower-এ steel-এর দড়ি এত ভারী হয় যে নিজের ওজনই প্রায় বইতে পারে না, তাই মাঝপথে lift বদলাতে হয়। এক company এখন carbon-এর দড়ি ব্যবহার করে, যা অনেক হালকা। আরেকটা বানিয়েছে দড়ি ছাড়া lift। চলে চুম্বকে, কিছু দ্রুত train-এর মতো, আর পাশেও যেতে পারে।
L So the next time you press a button and wait, annoyed, for thirty seconds, think of the monk and his rope. | তাই পরেরবার button টিপে বিরক্ত হয়ে ত্রিশ সেকেন্ড অপেক্ষা করার সময় ওই সন্ন্যাসী আর তাঁর দড়ির কথা ভাববেন।
P 5
N That is the end of the recording. You now have a short time to check your answers.
P 30
`,
    [
      notes(
        "word",
        "The lift",
        `
# Before 1850
In Rome, lifts carried wild {31} to the arena
Greek monks pulled up their visitors in a {32}
Lifts were used for goods, because people felt {33}
# The invention
Otis put a {34} into his lift, which held it if the rope broke
In 1854 he asked a man to cut the rope with a {35}
The first lift for passengers was in a {36}
# Effects
The top floor became the most {37} one
Lifts had a {38} on the wall, so that people complained less
# The future
Steel ropes are too {39} for the tallest towers
One new lift has no rope and is moved by {40}
`,
        `
31 | animals | wild animals were brought up to the arena by lifts | Plural: animals. | বহুবচন: animals।
32 | net | they pulled up their visitors in a net | The rope is mentioned later. | দড়ির কথা পরে আসে।
33 | fear;afraid | It was fear. | The gap needs a word that fits after felt: fear. Afraid is right too. | Felt-এর পরে বসে fear। Afraid লিখলেও ঠিক।
34 | spring | He had built a spring into his lift. | It jumped out when the rope broke. | দড়ি ছিঁড়লে এটা লাফিয়ে বেরোত।
35 | sword | asked a man with a sword to cut the rope | The w in sword is silent: say "sord". | Sword-এর w উচ্চারণ হয় না: "sord"।
36 | shop | the first lift for passengers opened in a shop on Broadway | The hotels came later. | Hotel এসেছে পরে।
37 | expensive | suddenly it was the most expensive of all | Before the lift, the poor lived there. | Lift-এর আগে ওখানে গরিবরা থাকত।
38 | mirror | a mirror gave them something to do | The speed stayed the same, but the complaints stopped. | গতি একই ছিল, অভিযোগ বন্ধ হয়ে যায়।
39 | heavy | a steel rope becomes so heavy that it can hardly carry its own weight | Carbon is much lighter. | Carbon অনেক হালকা।
40 | magnets | It's moved by magnets, like some fast trains | Plural: magnets. | বহুবচন: magnets।
`,
      ),
    ],
  ),
];
