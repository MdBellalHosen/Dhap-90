import type { ListeningSection } from "@/features/tests/types";

import { form, listening, matching, mcq, notes, sentences, two } from "./write";

/* Full Test 7, Listening. */

export const listening7: ListeningSection[] = [
  listening(
    1,
    "A new patient",
    "full-7/part-1",
    { R: ["Receptionist", "bf_emma"], D: ["Mr Novak", "am_puck"] },
    `
N Part 1. You will hear a man called Daniel Novak registering at a health centre. First, you have some time to look at questions 1 to 6.
P 30
N Now listen carefully, and answer questions 1 to 6.
P 1.5
R Good morning, Ferndale Health Centre. Can I help you? | সুপ্রভাত, Ferndale Health Centre। সাহায্য করতে পারি?
D Good morning. I've just moved here, and I'd like to register with a doctor. | সুপ্রভাত। আমি সবে এখানে এসেছি, একজন ডাক্তারের কাছে নাম লেখাতে চাই।
R Of course. I can do most of it now, if you have five minutes. What's your surname? | অবশ্যই। পাঁচ মিনিট সময় থাকলে বেশির ভাগটা এখনই করতে পারি। আপনার পদবি?
D Novak. That's N, O, V, A, K. | আমার পদবি Novak। বানান N, O, V, A, K।
R And your first name? | আর নাম?
D Daniel. | আমার নাম Daniel।
R Thank you. Date of birth? | ধন্যবাদ। জন্মতারিখ?
D The third of July, nineteen ninety-four. | তেসরা জুলাই, উনিশশো চুরানব্বই।
R And where are you living now, Mr Novak? | এখন কোথায় থাকেন, Mr Novak?
D Flat six, eighteen Orchard Lane. | Flat ছয়, আঠারো Orchard Lane।
R Orchard, like a garden with apple trees? | Orchard, মানে আপেল গাছের বাগান?
D That's it. There isn't a tree anywhere, though. | ঠিক তাই। যদিও কোথাও একটা গাছও নেই।
R There used to be! And what do you do for a living? | আগে ছিল! আর আপনার পেশা?
D I'm a cook. I work at the hospital, actually. I make the patients' meals. | আমি রাঁধুনি। আসলে হাসপাতালেই কাজ করি। রোগীদের খাবার বানাই।
R Oh, then we may have met. Do you take any medicine at the moment? | ওহ, তাহলে হয়তো দেখা হয়েছে। এখন কোনো ওষুধ খান?
D Only something for my skin. I get red hands from all the washing. It's a cream. My old doctor gave it to me. | শুধু চামড়ার জন্য একটা। এত ধোয়াধুয়িতে হাত লাল হয়ে যায়। একটা cream। আগের ডাক্তার দিয়েছিলেন।
R Do you know the name? | নাম জানেন?
D No, but I can bring the tube. | না, তবে tube-টা আনতে পারি।
R Yes, please do. Any allergies? | হ্যাঁ, আনবেন। কোনো allergy?
D Not to food, luckily. But I can't take penicillin. I had a bad reaction to it when I was a child. | ভাগ্য ভালো, খাবারে নেই। তবে penicillin নিতে পারি না। ছোটবেলায় খারাপ প্রতিক্রিয়া হয়েছিল।
R That's very important. I'm writing it in red. And is there somebody we can ring if anything happens to you? | এটা খুব জরুরি। লাল কালিতে লিখছি। আর আপনার কিছু হলে কাকে ফোন করতে পারি?
D My parents live abroad, so perhaps my sister. Her name's Eva, and her number's oh seven five, double two, eight one nine. | আমার বাবা-মা বিদেশে, তাই বোনকে। নাম Eva, নম্বর শূন্য সাত পাঁচ, দুটো দুই, আট এক নয়।
R Oh seven five, double two, eight one nine. Lovely. | শূন্য সাত পাঁচ, দুটো দুই, আট এক নয়। চমৎকার।
N Before you hear the rest of the conversation, you have some time to look at questions 7 to 10.
P 25
N Now listen, and answer questions 7 to 10.
P 1.5
R We like to see every new patient once, even if they're well. It's with the nurse, and it takes twenty minutes. She'll measure your weight and your blood pressure. Would next Wednesday suit you? | সুস্থ থাকলেও প্রতিটা নতুন রোগীকে একবার দেখি। Nurse-এর সাথে, বিশ মিনিট লাগে। ওজন আর রক্তচাপ মাপবেন। আগামী বুধবার চলবে?
D I start at six in the morning on Wednesdays. I'm free from three. | বুধবার সকাল ছয়টায় কাজ শুরু। তিনটা থেকে খালি।
R Then let's say a quarter past three. Please bring your passport, or something else with your photograph on it. | তাহলে সোয়া তিনটা। Passport আনবেন, বা ছবি আছে এমন কিছু।
D No problem. Should I eat nothing before I come? | সমস্যা নেই। আসার আগে না খেয়ে থাকব?
R No, no, you can eat as usual. She won't take any blood. By the way, we don't send letters any more. If you need to change your appointment, there's an app. You'll get a text message with the link today. | না না, স্বাভাবিক খাবেন। রক্ত নেবেন না। আর আমরা এখন চিঠি পাঠাই না। সময় বদলাতে হলে একটা app আছে। আজই link সহ একটা text message পাবেন।
D And if I'm ill at the weekend? | আর সপ্তাহান্তে অসুস্থ হলে?
R We're closed then. But the chemist in Station Road is open every day, and he can help with small things. People don't know how much a chemist can do. For anything serious, it's the hospital, and you know the way there. | তখন আমরা বন্ধ। তবে Station Road-এর ওষুধের দোকান রোজ খোলা, ছোটখাটো ব্যাপারে উনি সাহায্য করতে পারেন। মানুষ জানে না chemist কত কিছু পারেন। গুরুতর হলে হাসপাতাল, আর সে পথ তো আপনার চেনা।
D Better than most! Thank you very much. | বেশির ভাগের চেয়ে ভালো! অনেক ধন্যবাদ।
R You're welcome. See you on Wednesday. | স্বাগতম। বুধবার দেখা হবে।
P 5
N That is the end of Part 1. You now have a short time to check your answers.
P 30
`,
    [
      form(
        "wordOrNumber",
        "Ferndale Health Centre: new patient",
        `
Name | Daniel {1}
Date of birth | 3 {2} 1994
Address | Flat 6, 18 {3} Lane
Job | {4} at the hospital
Takes | a cream for his {5}
Must not be given | {6}
`,
        `
1 | Novak | That's N, O, V, A, K. | The name is spelled out. | নামের বানান বলা হয়েছে।
2 | July | The third of July, nineteen ninety-four. | July, not June. | July, June নয়।
3 | Orchard | Flat six, eighteen Orchard Lane. | An orchard is a garden with fruit trees. | Orchard মানে ফলের বাগান।
4 | cook | I'm a cook. | He makes meals for the patients. | রোগীদের খাবার বানান।
5 | skin;hands | Only something for my skin. | His hands become red from washing. | ধোয়াধুয়িতে হাত লাল হয়ে যায়।
6 | penicillin | But I can't take penicillin. | He had a bad reaction as a child. | ছোটবেলায় খারাপ প্রতিক্রিয়া হয়েছিল।
`,
      ),
      notes(
        "wordOrNumber",
        "First visit",
        `
With the nurse, on Wednesday at {7}
Bring: the cream and a {8} or another document with a photograph
To change the time of a visit, use the {9}
At weekends, for small problems: ask the {10} in Station Road
`,
        `
7 | 3.15;3:15;15.15;15:15 | Then let's say a quarter past three. | He is free from three, but the visit is at 3.15. | তিনটা থেকে খালি, কিন্তু সময়টা 3.15।
8 | passport | Please bring your passport, or something else with your photograph on it. | Pass-port, one word. | Pass-port, এক শব্দ।
9 | app | If you need to change your appointment, there's an app. | No letters are sent any more. | এখন আর চিঠি পাঠানো হয় না।
10 | chemist | But the chemist in Station Road is open every day | In America one says pharmacist. | America-য় বলে pharmacist।
`,
      ),
    ],
  ),
  listening(
    2,
    "Helping at the marathon",
    "full-7/part-2",
    { C: ["Organiser", "bm_fable"] },
    `
N Part 2. You will hear the organiser of a city marathon talking to volunteers. First, you have some time to look at questions 11 to 15.
P 35
N Now listen carefully, and answer questions 11 to 15.
P 1.5
C Hello, everybody. Please find a seat. I'm Colin, and I've been organising this race since it began, sixteen years ago. That year we had ninety runners and four volunteers, and one of those was my mother. On Sunday there'll be eleven thousand runners. And seven hundred of you. | সবাইকে হ্যালো। বসে পড়ুন। আমি Colin, ষোলো বছর আগে শুরু থেকেই এই দৌড় আয়োজন করছি। সে বছর দৌড়বিদ ছিল নব্বই জন, স্বেচ্ছাসেবক চারজন, তার একজন আমার মা। রবিবার দৌড়াবে এগারো হাজার। আর আপনারা সাতশো।
C There are two big changes this year. The start used to be in front of the town hall, and some of you will go there from habit. Please don't. We need more room now, so we begin in Victoria Park. The finish is still at the stadium. Nothing else about the route is different. | এ বছর দুটো বড় পরিবর্তন। শুরু হতো town hall-এর সামনে, অভ্যাসে কেউ কেউ ওখানে চলে যাবেন। যাবেন না। এখন বেশি জায়গা লাগে, তাই শুরু Victoria Park-এ। শেষ এখনও stadium-এ। পথের আর কিছু বদলায়নি।
C The second change is about water. Last year we gave out sixty thousand plastic bottles, and on Monday morning the city looked terrible. I was ashamed, to be honest. So this time there are paper cups, and each runner carries one. They fold it up and put it in a pocket. The fast runners weren't happy about it. They say it costs them ten seconds. I told them that they'd have to run ten seconds faster. | দ্বিতীয় পরিবর্তন পানি নিয়ে। গত বছর ষাট হাজার plastic বোতল দিয়েছিলাম, আর সোমবার সকালে শহরের চেহারা ভয়াবহ। সত্যি বলতে লজ্জা পেয়েছি। তাই এবার কাগজের কাপ, প্রতিটা দৌড়বিদ একটা করে সাথে রাখবে। ভাঁজ করে পকেটে। দ্রুত দৌড়বিদরা খুশি হয়নি। বলে দশ সেকেন্ড নষ্ট হয়। বলেছি, তাহলে দশ সেকেন্ড জোরে দৌড়াতে হবে।
C When should you be here? The race begins at nine, and the roads close at seven. Most of you can come at half past seven, on foot or by bicycle. But if you're helping with the bags, I need you at six. I'm sorry about that. There'll be hot porridge. | কখন আসবেন? দৌড় শুরু নয়টায়, রাস্তা বন্ধ সাতটায়। বেশির ভাগ সাড়ে সাতটায় আসতে পারেন, হেঁটে বা সাইকেলে। কিন্তু যারা ব্যাগের কাজে, তাদের লাগবে ছয়টায়। দুঃখিত। গরম porridge থাকবে।
C People always ask me what to say when a runner's in trouble. Don't say, you're nearly there, unless it's true. Nothing makes a tired person angrier. Say their name. It's printed on their shirt, and it works like magic. | সবাই জিজ্ঞেস করেন, দৌড়বিদ কষ্টে পড়লে কী বলব। "প্রায় পৌঁছে গেছেন" বলবেন না, যদি না সত্যি হয়। ক্লান্ত মানুষকে এর চেয়ে বেশি কিছু রাগায় না। নাম ধরে ডাকবেন। Shirt-এ লেখা থাকে, জাদুর মতো কাজ করে।
C And if somebody falls, or looks confused, don't try to be a doctor. Stay with them, and wave the red flag that's in your bag. Somebody on a motorbike will be there in three minutes. Don't telephone. Last year the network broke down at ten o'clock. | আর কেউ পড়ে গেলে, বা দিশেহারা লাগলে, ডাক্তারি করতে যাবেন না। পাশে থাকুন, আর ব্যাগের লাল পতাকাটা নাড়ান। তিন মিনিটে motorbike-এ কেউ পৌঁছে যাবে। ফোন করবেন না। গত বছর দশটায় network বসে গিয়েছিল।
N Before you hear the rest of the talk, you have some time to look at questions 16 to 20.
P 30
N Now listen, and answer questions 16 to 20.
P 1.5
C Now, there are five teams. Let me go through them, in case you'd like to change. The first is the start team. It's loud, it's crowded, and it's over by half past nine. So if you want to watch the rest of the race, that's the one for you. | এবার, পাঁচটা দল। একে একে বলি, কেউ বদলাতে চাইলে। প্রথমটা শুরুর দল। হইচই, ভিড়, আর সাড়ে নয়টায় শেষ। তাই বাকি দৌড় দেখতে চাইলে এটাই আপনার।
C The water team has the hardest job. You lift about two tons between you, and you'll be wet to the bone. I wouldn't do it with a bad back. But they have the best party afterwards. | পানির দলের কাজ সবচেয়ে কঠিন। সবাই মিলে দুই টনের মতো তুলবেন, আর ভিজে চুপচুপে হবেন। পিঠে ব্যথা থাকলে আমি এটা করতাম না। তবে পরে সেরা party ওদেরই।
C Then there's the corner team. You stand at a crossroads and show people the way. It may sound dull, but two years ago a whole group of runners followed a dog into a car park. So you must pay attention all the time. No books, no headphones. | তারপর মোড়ের দল। চৌরাস্তায় দাঁড়িয়ে পথ দেখাবেন। একঘেয়ে শোনাতে পারে, কিন্তু দুই বছর আগে একদল দৌড়বিদ একটা কুকুরের পেছনে car park-এ ঢুকে পড়ে। তাই সারাক্ষণ মনোযোগ চাই। বই নয়, headphone নয়।
C The bag team I've mentioned. They look after eleven thousand bags, and everybody wants theirs back at the same moment. We had a lot of mistakes last year, so this team has a training evening on Friday. If you can't come on Friday, please choose something else. | ব্যাগের দলের কথা বলেছি। এগারো হাজার ব্যাগ দেখে রাখে, আর সবাই একই মুহূর্তে নিজেরটা চায়। গত বছর অনেক ভুল হয়েছে, তাই শুক্রবার সন্ধ্যায় এই দলের প্রশিক্ষণ আছে। শুক্রবার আসতে না পারলে অন্য কিছু বাছুন।
C And finally the finish team. They hang the medals round people's necks. Everybody wants to do that, and I understand why. Grown men cry on your shoulder. But it's full, I'm afraid. I've got forty names on the waiting list. | সবশেষে শেষপ্রান্তের দল। ওরা মানুষের গলায় medal পরায়। সবাই এটা চায়, কারণটা বুঝি। বড় বড় মানুষ কাঁধে মাথা রেখে কাঁদে। কিন্তু দুঃখিত, জায়গা নেই। অপেক্ষার তালিকায় চল্লিশটা নাম।
C Right. Are there any questions? | আচ্ছা। কোনো প্রশ্ন?
P 5
N That is the end of Part 2. You now have a short time to check your answers.
P 30
`,
    [
      mcq(`
11 What is different about the route this year? / where it starts / where it ends / how long it is | A | so we begin in Victoria Park | The finish is still at the stadium. | শেষ এখনও stadium-এ।
12 Why are there no plastic bottles this year? / They cost too much. / The fast runners complained. / They left the city dirty. | C | on Monday morning the city looked terrible | The fast runners complained about the paper cups. | দ্রুত দৌড়বিদরা অভিযোগ করেছে কাগজের কাপ নিয়ে।
13 When must people arrive who help with the bags? / at six / at seven / at half past seven | A | But if you're helping with the bags, I need you at six. | The others can come at half past seven. | বাকিরা সাড়ে সাতটায় আসতে পারেন।
14 What does Colin advise volunteers to say to tired runners? / that they have nearly finished / the runner's name / how fast they are running | B | Say their name. | "You're nearly there" makes tired people angry. | "প্রায় পৌঁছে গেছেন" শুনলে ক্লান্ত মানুষ রাগে।
15 What should a volunteer do if a runner falls? / telephone for an ambulance / help the runner to stand up / give a signal with a flag | C | wave the red flag that's in your bag | The telephone network may break down. | ফোনের network বসে যেতে পারে।
`),
      matching(
        ["What does Colin say about each team?", "Colin প্রতিটা দল নিয়ে কী বলেন?"],
        `
You have to come to a meeting before the race.
You will finish early.
There are no more places in it.
It is new this year.
You need to concentrate without a break.
It is only for experienced volunteers.
You have to be strong and healthy.
`,
        `
16 start team | B | it's over by half past nine | It is over soon, so you can watch the race. | তাড়াতাড়ি শেষ, তাই দৌড় দেখা যায়।
17 water team | G | I wouldn't do it with a bad back. | The team lifts about two tons. | দলটা দুই টনের মতো তোলে।
18 corner team | E | So you must pay attention all the time. | No books and no headphones. | বই নয়, headphone নয়।
19 bag team | A | this team has a training evening on Friday | Last year there were many mistakes. | গত বছর অনেক ভুল হয়েছিল।
20 finish team | C | But it's full, I'm afraid. | There is already a waiting list. | আগেই অপেক্ষার তালিকা আছে।
`,
      ),
    ],
  ),
  listening(
    3,
    "The language of the street",
    "full-7/part-3",
    { G: ["Grace", "af_bella"], A: ["Amir", "am_michael"], T: ["Dr Ward", "bf_isabella"] },
    `
N Part 3. You will hear two students, Grace and Amir, telling their tutor, Dr Ward, about a project on shop signs. First, you have some time to look at questions 21 to 23.
P 35
N Now listen carefully, and answer questions 21 to 23.
P 1.5
T So how did the fieldwork go? You were going to photograph every sign in Garrick Street. | মাঠের কাজ কেমন হলো? Garrick Street-এর প্রতিটা সাইনবোর্ডের ছবি তোলার কথা ছিল।
G We did. Four hundred and twelve signs, in two days. I've never walked so slowly in my life. | তুলেছি। চারশো বারোটা, দুই দিনে। জীবনে এত আস্তে হাঁটিনি।
A We counted seventeen languages. I'd guessed six or seven, and I've lived there since I was born. I must have walked past most of them without ever seeing them. | সতেরোটা ভাষা পেয়েছি। ভেবেছিলাম ছয়-সাতটা, অথচ জন্ম থেকে ওখানে থাকি। বেশির ভাগের পাশ দিয়ে নিশ্চয়ই না দেখেই হেঁটে গেছি।
T That's often the best result of all: what we've stopped noticing. Was anybody unfriendly? | প্রায়ই ওটাই সেরা ফল: যা আমরা আর খেয়াল করি না। কেউ খারাপ ব্যবহার করেছে?
G One man thought that we were from the tax office. He wanted to know why we were taking pictures of his window. After that we wore our student cards round our necks, and people became curious instead. They told us all sorts of things. | একজন ভেবেছিলেন আমরা কর অফিসের লোক। জানতে চান তাঁর জানালার ছবি কেন তুলছি। এরপর গলায় student card ঝুলিয়ে রাখি, আর মানুষ উল্টো কৌতূহলী হয়। নানা কথা বলে।
T Good. Now, a list of languages isn't a project yet. What did you find out? | ভালো। এখন, ভাষার তালিকা তো project নয়। কী জানতে পারলে?
A We asked ourselves who a sign is for. Take the Polish baker. His name's in Polish, in big letters, but the prices and the opening hours are in English. So the big letters aren't information. They're more like a flag. They say, this is the real thing. | নিজেদের প্রশ্ন করেছি, সাইনবোর্ডটা কার জন্য। Polish রুটিওয়ালার কথাই ধরুন। নাম Polish-এ, বড় অক্ষরে, কিন্তু দাম আর খোলার সময় English-এ। মানে বড় অক্ষরগুলো তথ্য নয়। অনেকটা পতাকার মতো। বলে, এটা আসল জিনিস।
G And with the small handwritten notes it's the other way round. There's one in Bengali in a window that says, room free, ring after eight. No English at all. That's meant for one group only. | আর ছোট হাতে লেখা চিরকুটে ঠিক উল্টো। এক জানালায় Bengali-তে একটা আছে, ঘর খালি, আটটার পরে ফোন করুন। English একদম নেই। ওটা শুধু এক দলের জন্য।
T Now that is a result. | এটাই তো ফলাফল।
N Now you have some time to look at questions 24 and 25.
P 20
N Now listen, and answer questions 24 and 25.
P 1.5
T What went wrong? Something always does. | কী ভুল হলো? কিছু না কিছু তো হয়ই।
A Well, it rained on the first day, but the pictures are fine. The real trouble was deciding what a sign is. Is a sticker on a lamp post a sign? Is a shopping bag? We hadn't agreed on that beforehand, so Grace counted stickers and I didn't. | প্রথম দিন বৃষ্টি হয়েছিল, তবে ছবি ঠিক আছে। আসল ঝামেলা ছিল সাইনবোর্ড কাকে বলব তা ঠিক করা। বাতির খুঁটির sticker কি সাইনবোর্ড? বাজারের ব্যাগ? আগে একমত হইনি, তাই Grace sticker গুনেছে, আমি গুনিনি।
G We had to do half of the street again. And there were two scripts that neither of us could read. We've sent the photographs to the language department, but they haven't replied. | অর্ধেক রাস্তা আবার করতে হয়েছে। আর দুটো লিপি আমরা কেউ পড়তে পারিনি। ছবিগুলো ভাষা বিভাগে পাঠিয়েছি, এখনও উত্তর আসেনি।
T Ask in the shops. They'll be delighted. | দোকানেই জিজ্ঞেস করো। খুশি হবে।
N Before you hear the rest of the discussion, you have some time to look at questions 26 to 30.
P 30
N Now listen, and answer questions 26 to 30.
P 1.5
T So what are you going to do in the next four weeks? | তাহলে আগামী চার সপ্তাহে কী করবে?
A I found something in the city archive. In nineteen eighty-five a photographer took pictures of the same street, for a calendar. So we can compare them. | শহরের archive-এ একটা জিনিস পেয়েছি। উনিশশো পঁচাশিতে এক আলোকচিত্রী একই রাস্তার ছবি তোলেন, একটা calendar-এর জন্য। তাই তুলনা করতে পারব।
T That's a stroke of luck. Be careful, though. A calendar shows the pretty side of things. He may have left out the cheap shops. | এ তো ভাগ্যের ব্যাপার। তবে সাবধান। Calendar জিনিসের সুন্দর দিকটা দেখায়। সস্তা দোকানগুলো হয়তো বাদ দিয়েছেন।
G We'll say so in the report. And then I'd like to do some interviews. Not with the owners, because we've talked to them already. With the man who paints the signs. There's only one left. He's called Mr Costa, and he's seventy-four. | Report-এ সেটা বলব। তারপর কিছু সাক্ষাৎকার নিতে চাই। মালিকদের নয়, কারণ ওঁদের সাথে কথা হয়েছে। যিনি সাইনবোর্ড আঁকেন তাঁর সাথে। একজনই বাকি আছেন। নাম Mr Costa, বয়স চুয়াত্তর।
T What a good idea. Record him, if he lets you. And how will you show your results? Not another talk with forty slides, I hope. | দারুণ ভাবনা। রাজি হলে record করো। আর ফলাফল দেখাবে কীভাবে? চল্লিশ slide-এর আরেকটা বক্তৃতা নয় আশা করি।
A We're making a map. You touch a house, and you see the sign, and you hear how it's pronounced. | একটা মানচিত্র বানাচ্ছি। একটা বাড়ি ছুঁলে সাইনবোর্ডটা দেখা যাবে, আর উচ্চারণ শোনা যাবে।
T I'd like to see that in the library, not only in my office. Talk to them. They're always looking for something to put in the entrance. | ওটা আমি library-তে দেখতে চাই, শুধু আমার অফিসে নয়। ওদের সাথে কথা বলো। প্রবেশপথে রাখার মতো কিছু ওরা সবসময় খোঁজে।
G Really? That would be wonderful. | সত্যি? দারুণ হবে।
T But first the report. Three thousand words, and please, no photographs without the owner's permission. | তবে আগে report। তিন হাজার শব্দ, আর দয়া করে, মালিকের অনুমতি ছাড়া কোনো ছবি নয়।
P 5
N That is the end of Part 3. You now have a short time to check your answers.
P 30
`,
    [
      mcq(`
21 What surprised Amir about the street? / There were more languages than he had thought. / Most of the signs were new. / Many shops were empty. | A | I'd guessed six or seven, and I've lived there since I was born. | They counted seventeen languages. | সতেরোটা ভাষা পেয়েছে।
22 Why did the students begin to wear their cards? / The university asked them to. / A man thought that they were officials. / They wanted to visit offices. | B | One man thought that we were from the tax office. | After that, people became curious instead of unfriendly. | এরপর মানুষ বিরক্ত না হয়ে কৌতূহলী হয়।
23 What do the students say about the sign of the Polish baker? / It gives customers the most important information. / It can only be read by Polish people. / It shows that the shop is authentic. | C | So the big letters aren't information. They're more like a flag. They say, this is the real thing. | Prices and opening hours are in English. | দাম আর সময় English-এ।
`),
      two(
        "Which TWO problems did the students have?",
        `
They could not identify all the languages.
The rain destroyed some of the photographs.
People refused to talk to them.
They had not decided what to count.
The language department gave them wrong answers.
`,
        `
24 | A | And there were two scripts that neither of us could read. | They are still waiting for an answer from the department. | বিভাগের উত্তরের অপেক্ষায় আছে।
25 | D | The real trouble was deciding what a sign is. | One counted stickers, the other did not. | একজন sticker গুনেছে, আরেকজন গোনেনি।
`,
      ),
      sentences(
        "word",
        `
The pictures from 1985 were made for a {26}.
Dr Ward warns that the photographer may not have shown the {27} shops.
Grace wants to interview the man who {28} the signs.
The students will present their results on a {29}.
Dr Ward would like it to be shown in the entrance of the {30}.
`,
        `
26 | calendar | took pictures of the same street, for a calendar | Calendar ends in -ar. | Calendar শেষ হয় -ar দিয়ে।
27 | cheap | He may have left out the cheap shops. | To leave out means not to show. | Leave out মানে বাদ দেওয়া।
28 | paints | With the man who paints the signs. | The man who ... needs the s: paints. | The man who ...-এর পরে s লাগে: paints।
29 | map | We're making a map. | You touch a house and see its sign. | বাড়ি ছুঁলে সাইনবোর্ড দেখা যায়।
30 | library | I'd like to see that in the library, not only in my office. | They are always looking for something to show there. | ওরা সবসময় রাখার মতো কিছু খোঁজে।
`,
      ),
    ],
  ),
  listening(
    4,
    "When every town had its own time",
    "full-7/part-4",
    { L: ["Lecturer", "bf_isabella"] },
    `
N Part 4. You will hear part of a lecture about how clocks came to agree with each other. First, you have some time to look at questions 31 to 40.
P 45
N Now listen carefully, and answer questions 31 to 40.
P 1.5
L Good morning. Look at your telephones. I'm sure that they all show the same time, to the second. Two hundred years ago, that would have seemed impossible, and also rather pointless. | সুপ্রভাত। আপনাদের phone-এর দিকে তাকান। নিশ্চয়ই সবগুলো একই সময় দেখাচ্ছে, সেকেন্ড পর্যন্ত। দুইশো বছর আগে এটা অসম্ভব মনে হতো, আর বেশ অর্থহীনও।
L In those days it was twelve o'clock when the sun stood highest in the sky, and that moment comes earlier in the east than in the west. So every town had its own time. When it was noon in London, it was only ten minutes to twelve in Bristol. Nobody minded, because nobody could travel fast enough to notice. A coach took the whole day, and the driver simply changed his watch on the way. | তখন সূর্য আকাশে সবচেয়ে উঁচুতে উঠলে বারোটা বাজত, আর সে মুহূর্ত পশ্চিমের চেয়ে পূর্বে আগে আসে। তাই প্রতিটা শহরের নিজের সময় ছিল। London-এ যখন দুপুর, Bristol-এ তখন বারোটা বাজতে দশ। কেউ কিছু মনে করত না, কারণ খেয়াল করার মতো দ্রুত কেউ চলতে পারত না। ঘোড়ার গাড়িতে পুরো দিন লাগত, আর চালক পথে ঘড়ি বদলে নিতেন।
L Then came the railway. If two trains share one line and their drivers don't agree about the time, people die. In eighteen forty, the Great Western Railway decided that all its stations would use London time. Others followed. But the towns were proud, and for years they refused to give up their own hours. In Bristol you can still see a clock on the old Corn Exchange with two minute hands. One shows the time of the town, and the other the time of the trains. | তারপর এলো রেল। দুটো train এক লাইনে চললে আর চালকরা সময় নিয়ে একমত না হলে মানুষ মরে। আঠারোশো চল্লিশে Great Western Railway ঠিক করে, তাদের সব station London-এর সময় মানবে। অন্যরাও অনুসরণ করে। কিন্তু শহরগুলো গর্বিত ছিল, বহু বছর নিজের সময় ছাড়তে রাজি হয়নি। Bristol-এর পুরোনো Corn Exchange-এ এখনও দুটো মিনিটের কাঁটাওয়ালা ঘড়ি আছে। একটা শহরের সময় দেখায়, অন্যটা train-এর।
L The telegraph made it possible to send the exact time down a wire. But most people had no telegraph, and so a strange business grew up in London. From the eighteen nineties on, a woman called Ruth Belville sold the time. Every Monday she went to the observatory in Greenwich, and there they compared her watch with the great clock. Then she visited her customers, mostly shops and factories, and for a small payment they could look at it. She did this until nineteen forty, when she was eighty-six. A rival once gave a speech against her and called her methods old-fashioned. The newspapers printed it, and she got more customers than ever. | Telegraph দিয়ে তার বেয়ে সঠিক সময় পাঠানো সম্ভব হয়। কিন্তু বেশির ভাগ মানুষের telegraph ছিল না, তাই London-এ অদ্ভুত এক ব্যবসা গড়ে ওঠে। আঠারোশো নব্বইয়ের দশক থেকে Ruth Belville নামের এক নারী সময় বেচতেন। প্রতি সোমবার Greenwich-এর মানমন্দিরে যেতেন, সেখানে তাঁর ঘড়ি বড় ঘড়ির সাথে মেলানো হতো। তারপর গ্রাহকদের কাছে যেতেন, বেশির ভাগ দোকান আর কারখানা, আর অল্প টাকায় তারা ঘড়িটা দেখতে পারত। উনিশশো চল্লিশ পর্যন্ত এটা করেন, বয়স তখন ছিয়াশি। এক প্রতিদ্বন্দ্বী একবার তাঁর বিরুদ্ধে বক্তৃতা দিয়ে বলেন তাঁর পদ্ধতি সেকেলে। খবরের কাগজে তা ছাপা হয়, আর গ্রাহক বেড়ে যায় আগের চেয়ে বেশি।
L In America the confusion was much greater, because the country's so wide. The railways there used about fifty different times. A traveller from Maine to California had to change his watch some twenty times. On the eighteenth of November, eighteen eighty-three, the railway companies put an end to it. They divided the country into zones. In many cities the clocks struck noon twice that day. They did it without asking the government, by the way, which only made it a law thirty-five years later. | America-য় গোলমাল ছিল অনেক বেশি, কারণ দেশটা এত চওড়া। ওখানকার রেল পঞ্চাশটার মতো আলাদা সময় ব্যবহার করত। Maine থেকে California যেতে যাত্রীকে বিশবারের মতো ঘড়ি বদলাতে হতো। আঠারোশো তিরাশির আঠারোই নভেম্বর রেল company-গুলো এর ইতি টানে। দেশটাকে অঞ্চলে ভাগ করে। অনেক শহরে সেদিন ঘড়িতে দুবার দুপুর বারোটা বাজে। সরকারকে জিজ্ঞেস না করেই করেছিল, সরকার আইন করে আরও পঁয়ত্রিশ বছর পরে।
L One year after that, twenty-five nations met in Washington to choose one line from which the whole world would count. They chose Greenwich, and the reason was practical: most of the world's ships already used British charts. France didn't like it, and kept the time of Paris until nineteen eleven. Even then the French law didn't mention Greenwich. It spoke of Paris time, made slower by nine minutes and twenty-one seconds. | এর এক বছর পরে পঁচিশটা দেশ Washington-এ মিলিত হয় এমন একটা রেখা বাছতে যেখান থেকে সারা পৃথিবী গুনবে। বাছা হয় Greenwich, কারণটা ব্যবহারিক: পৃথিবীর বেশির ভাগ জাহাজ আগে থেকেই ব্রিটিশ সমুদ্র-মানচিত্র ব্যবহার করত। France-এর পছন্দ হয়নি, উনিশশো এগারো পর্যন্ত Paris-এর সময় রাখে। তখনও French আইনে Greenwich-এর নাম ছিল না। লেখা ছিল, Paris-এর সময়, নয় মিনিট একুশ সেকেন্ড পেছানো।
L So was this progress? Farmers complained that their cows couldn't read a timetable. And historians point out that something else changed as well. Once everybody had the same time, everybody could be late. Workers were now paid by the hour, and a factory could punish a man for five minutes. The clock had begun as a servant. | তাহলে এটা কি অগ্রগতি? কৃষকরা অভিযোগ করেন, তাঁদের গরু সময়সূচি পড়তে পারে না। আর ইতিহাসবিদরা বলেন, আরেকটা জিনিসও বদলায়। সবার সময় এক হতেই সবার দেরি হওয়াও সম্ভব হলো। শ্রমিকরা এখন ঘণ্টা ধরে মজুরি পেত, আর কারখানা পাঁচ মিনিটের জন্য একজনকে শাস্তি দিতে পারত। ঘড়ি শুরু করেছিল চাকর হিসেবে।
P 5
N That is the end of the recording. You now have a short time to check your answers.
P 30
`,
    [
      notes(
        "word",
        "How clocks came to agree",
        `
# Local time
Noon was the moment when the {31} was highest
Bristol was ten {32} behind London
# The railways
Different times on one line could cause accidents
A clock in Bristol still has two {33} for the minutes
# Selling the time
Ruth Belville visited Greenwich on every {34}
Her customers paid to look at her {35}
A speech against her brought her more {36}
# The world
In 1883 the American railways divided the country into {37}
Greenwich was chosen in Washington because most {38} used British charts
# The effects
Farmers said that the new time did not suit their {39}
Workers were now paid by the {40}
`,
        `
31 | sun | it was twelve o'clock when the sun stood highest in the sky | That moment comes earlier in the east. | সে মুহূর্ত পূর্বে আগে আসে।
32 | minutes | it was only ten minutes to twelve in Bristol | Ten minutes to twelve is ten minutes behind. | বারোটা বাজতে দশ মানে দশ মিনিট পেছনে।
33 | hands | a clock on the old Corn Exchange with two minute hands | The hands of a clock move round. | ঘড়ির hand মানে কাঁটা।
34 | Monday | Every Monday she went to the observatory in Greenwich | There her watch was compared with the great clock. | সেখানে ঘড়ি মেলানো হতো।
35 | watch | there they compared her watch with the great clock | For a small payment they could look at it. | অল্প টাকায় তারা ওটা দেখতে পারত।
36 | customers | she got more customers than ever | The newspapers had printed the speech. | বক্তৃতাটা খবরের কাগজে ছাপা হয়েছিল।
37 | zones | They divided the country into zones. | Time zones are still used today. | Time zone আজও চলে।
38 | ships | most of the world's ships already used British charts | A chart is a map of the sea. | Chart মানে সমুদ্রের মানচিত্র।
39 | cows | Farmers complained that their cows couldn't read a timetable. | It is a joke, but the problem was real. | ঠাট্টা, কিন্তু সমস্যাটা সত্যি।
40 | hour | Workers were now paid by the hour | By the hour, singular. | By the hour, একবচন।
`,
      ),
    ],
  ),
];
