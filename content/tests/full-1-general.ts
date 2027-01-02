import type { ReadingSection } from "@/features/tests/types";

import { reading as academic } from "./full-1-reading";
import { flow, moved, reading, sentences, tfng, whichText } from "./write";

/* Full Test 1, Reading for General Training. Section 3 is Passage 2 of the Academic paper: nobody takes both. */

export const general1: ReadingSection[] = [
  reading(
    1,
    "Notices and news",
    `
[[Things for sale]] From the notice board of a supermarket. | একটা supermarket-এর notice board থেকে।
A: Child's bed, white, for ages two to six. Our son is now too tall for it. The mattress is new and has never been used. You will need a van, or two strong friends, to take it away. £40. Ring Dana after six. | বাচ্চার খাট, সাদা, দুই থেকে ছয় বছরের জন্য। আমাদের ছেলে এখন এর জন্য বেশি লম্বা। তোশকটা নতুন, কখনো ব্যবহার হয়নি। নিতে হলে van লাগবে, বা শক্তপোক্ত দুই বন্ধু। £40। ছয়টার পরে Dana-কে ফোন করুন।
B: Free to a good home: four kittens, eight weeks old, three grey and one black. They are used to children but not to dogs. We would like to visit you once before we say yes. | ভালো বাসার জন্য বিনা পয়সায়: চারটা বিড়ালছানা, বয়স আট সপ্তাহ, তিনটা ধূসর, একটা কালো। বাচ্চাদের সাথে অভ্যস্ত, কুকুরের সাথে নয়। হ্যাঁ বলার আগে একবার আপনার বাসা দেখতে চাই।
C: Piano lessons in your own home. I have taught for twenty years, and my oldest pupil is seventy-eight. The first lesson costs nothing, and after that it is £25 an hour. If you have no piano, I can lend you a keyboard. | আপনার বাসায় piano শেখাই। বিশ বছর ধরে শেখাচ্ছি, আমার সবচেয়ে বয়স্ক ছাত্রের বয়স আটাত্তর। প্রথম lesson বিনা পয়সায়, তারপর ঘণ্টায় £25। Piano না থাকলে একটা keyboard ধার দিতে পারি।
D: Lost in Green Park on Sunday: a brown leather bag with a camera inside. The camera is old and worth little, but the pictures of my mother's birthday are still in it. A reward of £50 is waiting for you. | রবিবার Green Park-এ হারিয়েছে: বাদামি চামড়ার ব্যাগ, ভেতরে camera। Camera-টা পুরোনো, দাম সামান্য, কিন্তু মায়ের জন্মদিনের ছবিগুলো এখনও ওতে। £50 পুরস্কার আপনার অপেক্ষায়।
E: Driver wanted. I go to the hospital in Norton every Tuesday and Friday for treatment and can no longer drive myself. I have a car. You would be busy from nine to one, and I pay £60 for each morning. | চালক চাই। চিকিৎসার জন্য প্রতি মঙ্গল ও শুক্রবার Norton-এর হাসপাতালে যাই, নিজে আর চালাতে পারি না। গাড়ি আমার আছে। আপনার লাগবে নয়টা থেকে একটা, প্রতি সকালে £60 দিই।
F: Garden tools, hardly used: two spades, a saw, a ladder of four metres and an electric lawnmower. We are moving to a flat on the ninth floor! Everything must go by the end of May. Make us an offer. | বাগানের যন্ত্রপাতি, প্রায় নতুন: দুটো কোদাল, করাত, চার মিটারের মই আর electric ঘাস কাটার যন্ত্র। আমরা নয়তলার এক flat-এ উঠছি! মে মাসের মধ্যে সব যেতে হবে। দাম বলুন।
[[Changes to the number 7 bus]] From Monday 4 June the number 7 bus will no longer stop in Market Square, because new water pipes are being laid there. The work is expected to take ten weeks. During this time the bus will turn left at the library and stop in Castle Road, outside the post office. | সোমবার ৪ জুন থেকে ৭ নম্বর bus আর Market Square-এ থামবে না, কারণ সেখানে নতুন পানির pipe বসানো হচ্ছে। কাজ দশ সপ্তাহ লাগার কথা। এই সময় bus library-র কাছে বাঁয়ে ঘুরে Castle Road-এ post office-এর সামনে থামবে।
The timetable does not change, but journeys may take up to ten minutes longer in the morning. If you have to catch a train, we advise you to take an earlier bus. Passengers who cannot walk as far as Castle Road may order a taxi from the town council free of charge. Please ring at least a day before you travel. | সময়সূচি বদলাচ্ছে না, তবে সকালে যাত্রায় দশ মিনিট পর্যন্ত বেশি লাগতে পারে। Train ধরতে হলে আগের bus নেওয়ার পরামর্শ দিই। যেসব যাত্রী Castle Road পর্যন্ত হাঁটতে পারেন না, তাঁরা শহর council থেকে বিনা পয়সায় taxi নিতে পারেন। যাত্রার কমপক্ষে একদিন আগে ফোন করুন।
Weekly tickets can still be bought from the driver. Monthly tickets, however, are now sold only at the post office and on our website, where they are five per cent cheaper. Children under five travel free, as before, and so do guide dogs. Bicycles may be taken on board after nine o'clock if there is enough room; the driver decides. | সাপ্তাহিক ticket আগের মতোই চালকের কাছে পাওয়া যায়। তবে মাসিক ticket এখন শুধু post office আর আমাদের website-এ, যেখানে পাঁচ শতাংশ সস্তা। পাঁচ বছরের কম বয়সীরা আগের মতো বিনা পয়সায়, guide dog-ও। যথেষ্ট জায়গা থাকলে নয়টার পর সাইকেল তোলা যায়; চালক ঠিক করেন।
The shops in Market Square stay open during the work, and the Saturday market moves to the car park behind the town hall. We know that this is a difficult time for everybody and thank you for your patience. If you have any questions, talk to our staff at the bus station, who are there every day except Sunday. | কাজের সময় Market Square-এর দোকান খোলা থাকবে, আর শনিবারের বাজার যাবে town hall-এর পেছনের গাড়ি রাখার জায়গায়। জানি সবার জন্য কঠিন সময়, ধৈর্যের জন্য ধন্যবাদ। প্রশ্ন থাকলে bus station-এ আমাদের কর্মীদের সাথে কথা বলুন, রবিবার ছাড়া রোজ আছেন।
`,
    [
      whichText(
        ["Look at the six notices, A to F. For which notice are the following statements true?", "ছয়টা notice দেখুন, A থেকে F। নিচের কথাগুলো কোনটার বেলায় সত্যি?"],
        "F",
        `
1 The writer offers to lend something. | C | If you have no piano, I can lend you a keyboard. | The teacher lends a keyboard. | শিক্ষক keyboard ধার দেন।
2 The writer is looking for somebody to work twice a week. | E | I go to the hospital in Norton every Tuesday and Friday | Tuesday and Friday are two days a week. | মঙ্গল আর শুক্রবার মানে সপ্তাহে দুদিন।
3 The writer wants to see where you live. | B | We would like to visit you once before we say yes. | They want to visit you first. | আগে আপনার বাসা দেখতে চান।
4 Something is being sold because a child has grown. | A | Our son is now too tall for it. | Too tall: he has grown. | বেশি লম্বা মানে বড় হয়েছে।
5 The price has not been fixed. | F | Make us an offer. | The buyer says how much. | ক্রেতাই দাম বলবেন।
6 The writer cares more about the pictures than about the object. | D | The camera is old and worth little, but the pictures of my mother's birthday are still in it. | The camera is worth little. | Camera-র দাম সামান্য।
7 You can try it once without paying. | C | The first lesson costs nothing | Costs nothing means free. | Costs nothing মানে বিনা পয়সায়।
`,
      ),
      tfng(`
8 The bus will stop in front of the library. | FALSE | the bus will turn left at the library and stop in Castle Road, outside the post office | It turns at the library, but stops outside the post office. | Library-র কাছে ঘোরে, থামে post office-এর সামনে।
9 The bus will leave at the same times as before. | TRUE | The timetable does not change | Only the journey may take longer. | শুধু যাত্রায় বেশি সময় লাগতে পারে।
10 People who find walking difficult can travel in a taxi without paying. | TRUE | may order a taxi from the town council free of charge | They have to ring a day before. | একদিন আগে ফোন করতে হয়।
11 A monthly ticket can be bought on the bus. | FALSE | Monthly tickets, however, are now sold only at the post office and on our website | Only weekly tickets are sold by the driver. | চালকের কাছে শুধু সাপ্তাহিকটা মেলে।
12 Passengers have to pay for a guide dog. | FALSE | Children under five travel free, as before, and so do guide dogs. | "So do" means that guide dogs travel free as well. | "So do" মানে guide dog-ও বিনা ভাড়ায় যায়।
13 There is an extra charge for a bicycle. | NOT GIVEN | Bicycles may be taken on board after nine o'clock if there is enough room | We read when a bicycle may travel and who decides, but nothing about a price. | কখন সাইকেল নেওয়া যায় আর কে ঠিক করে সেটা আছে, দামের কথা নেই।
14 The Saturday market will take place somewhere else for some weeks. | TRUE | the Saturday market moves to the car park behind the town hall | It moves while the work lasts. | কাজ চলা পর্যন্ত সরবে।
`),
    ],
  ),
  reading(
    2,
    "In the office",
    `
[[Booking a meeting room]] There are five meeting rooms in the building. The two small ones on the first floor are for up to four people and do not have to be booked: simply go in if the door is open. All the others are booked through the calendar on your computer. | Building-এ পাঁচটা meeting room। দোতলার ছোট দুটো সর্বোচ্চ চারজনের জন্য, booking লাগে না: দরজা খোলা থাকলে ঢুকে পড়ুন। বাকি সবগুলোর booking হয় computer-এর calendar দিয়ে।
Open the calendar and choose the day. Rooms that are free are shown in green. Click on the time when you would like to begin, and enter your name, the number of people and the name of your department. If you need a projector, tick the box; if you would like coffee, write to the kitchen at least three hours before. You will then receive a message with a code of four numbers. Type it into the small screen beside the door when you arrive. | Calendar খুলে দিন বাছুন। খালি ঘর দেখায় সবুজে। যে সময় শুরু করতে চান তাতে click করুন, আর নিজের নাম, কয়জন, বিভাগের নাম লিখুন। Projector লাগলে ঘরে টিক দিন; কফি চাইলে কমপক্ষে তিন ঘণ্টা আগে রান্নাঘরকে লিখুন। তারপর চার সংখ্যার code-সহ একটা বার্তা পাবেন। এলে দরজার পাশের ছোট screen-এ সেটা লিখুন।
If nobody has typed in the code within fifteen minutes, the room is given back and can be used by others. Please do not book a room "just in case". Last month every third room that had been booked stood empty. When you leave, clean the board, close the windows and take your cups back to the kitchen. | পনেরো মিনিটের মধ্যে কেউ code না লিখলে ঘরটা ছেড়ে দেওয়া হয়, অন্যরা নিতে পারে। "যদি লাগে" ভেবে ঘর booking করবেন না। গত মাসে booking করা প্রতি তিনটা ঘরের একটা খালি পড়ে ছিল। যাওয়ার সময় board মুছুন, জানালা বন্ধ করুন, কাপগুলো রান্নাঘরে ফেরত নিন।
Visitors have to be met at the reception. Please do not send them the code, even if you know them well. If a meeting takes longer than you had planned, look at the calendar before you go on: you can add half an hour if the room is still green. The large room on the fourth floor, which seats forty, may only be booked by heads of department, and has to be paid for when it is used in the evening. | অতিথিদের reception থেকে নিয়ে আসতে হবে। ভালো চেনা হলেও তাঁদের code পাঠাবেন না। Meeting পরিকল্পনার চেয়ে লম্বা হলে চালিয়ে যাওয়ার আগে calendar দেখুন: ঘরটা তখনও সবুজ থাকলে আধা ঘণ্টা যোগ করতে পারেন। পাঁচতলার বড় ঘরে চল্লিশজন বসে, শুধু বিভাগীয় প্রধানরা booking করতে পারেন, আর সন্ধ্যায় ব্যবহার করলে টাকা লাগে।
[[How to ask for a day off]] Every full-time employee has twenty-five days of holiday a year, and those who have been here for ten years have thirty. Up to five days may be carried over into the next year, but they have to be taken before the end of March, or they are lost. | প্রত্যেক পূর্ণকালীন কর্মীর বছরে পঁচিশ দিন ছুটি, দশ বছর হলে ত্রিশ। সর্বোচ্চ পাঁচ দিন পরের বছরে নেওয়া যায়, তবে মার্চ শেষ হওয়ার আগে নিতে হবে, নইলে বাতিল।
Before you ask, speak to the colleague who will do your work while you are away, and put his or her name on the form. Your manager will normally answer within three days. Do not buy any tickets before you have received the answer. In July and August, parents of school children are given their dates first. | চাওয়ার আগে আপনার অনুপস্থিতিতে যিনি কাজ করবেন সেই সহকর্মীর সাথে কথা বলুন, form-এ তাঁর নাম দিন। Manager সাধারণত তিন দিনের মধ্যে উত্তর দেন। উত্তর পাওয়ার আগে কোনো ticket কিনবেন না। জুলাই-আগস্টে স্কুলপড়ুয়া বাচ্চার বাবা-মা আগে তারিখ পান।
You do not have to use your holiday for everything. You may have one day off, with full pay, when you move house, and two days when you get married. If a close member of your family dies, talk to us; we will always find a solution. For a visit to the doctor, please try to get an appointment before or after work. If this is impossible, bring a note from the surgery. | সবকিছুর জন্য নিজের ছুটি খরচ করতে হয় না। বাসা বদলালে পুরো বেতনে একদিন, বিয়ে করলে দুদিন ছুটি পাবেন। পরিবারের কাছের কেউ মারা গেলে আমাদের সাথে কথা বলুন; সবসময় একটা সমাধান বের করব। ডাক্তার দেখাতে কাজের আগে বা পরে সময় নেওয়ার চেষ্টা করুন। অসম্ভব হলে ডাক্তারখানা থেকে একটা কাগজ আনুন।
If you fall ill during your holiday, tell us on the same day and send a doctor's certificate. The days on which you were ill will then be given back to you. Holiday that has been agreed can be changed if both sides accept it, and in ten years it has happened only once that we had to ask somebody to come back early. We paid for her flight. | ছুটির মধ্যে অসুস্থ হলে সেদিনই জানান আর ডাক্তারের সনদ পাঠান। যে কয়দিন অসুস্থ ছিলেন তা ফেরত পাবেন। ঠিক হয়ে যাওয়া ছুটি দুপক্ষ রাজি থাকলে বদলানো যায়, আর দশ বছরে মাত্র একবার কাউকে আগে ফিরতে বলতে হয়েছে। তাঁর বিমানের ভাড়া আমরা দিয়েছি।
`,
    [
      flow(
        "wordFromPassage",
        "How to book a room",
        `
Choose a day in the calendar: free rooms are {15}
Enter your name, the number of people and your {16}
Ask the {17} for coffee, if you would like some
Type the {18} into the screen beside the door
Before you leave, clean the {19} and close the windows
`,
        `
15 | green | Rooms that are free are shown in green. | "Shown in green" becomes "are green". | "Shown in green" হয়েছে "are green"।
16 | department | the number of people and the name of your department | The name of the department. | বিভাগের নাম।
17 | kitchen | if you would like coffee, write to the kitchen at least three hours before | Three hours before, at least. | কমপক্ষে তিন ঘণ্টা আগে।
18 | code | You will then receive a message with a code of four numbers. | The code comes in a message. | Code আসে বার্তায়।
19 | board | clean the board, close the windows and take your cups back to the kitchen | In the order of the text. | লেখার ক্রমেই।
`,
      ),
      sentences(
        "wordFromPassage",
        `
Somebody has to go to the {20} and fetch the visitors.
Days from last year have to be used before {21} is over.
The form has to show the name of a {22} who will take over the work.
In summer, {23} can choose before the others.
You get one free day when you move {24}.
Somebody who has seen a doctor during working hours needs a {25}.
People who fall ill on holiday have to send a {26}.
The company once paid for a {27}.
`,
        `
20 | reception | Visitors have to be met at the reception. | They must not get the code. | তাঁদের code দেওয়া যাবে না।
21 | March | they have to be taken before the end of March | A month begins with a capital letter. | মাসের নাম বড় হাতের অক্ষরে।
22 | colleague | speak to the colleague who will do your work while you are away | Look at the spelling: coll-eague. | বানান দেখুন: coll-eague।
23 | parents | parents of school children are given their dates first | "First" becomes "before the others". | "First" হয়েছে "before the others"।
24 | house | You may have one day off, with full pay, when you move house | To move house: to go and live somewhere else. | Move house মানে বাসা বদলানো।
25 | note | If this is impossible, bring a note from the surgery. | The surgery is the place where the doctor works. | Surgery মানে এখানে ডাক্তারখানা।
26 | certificate | tell us on the same day and send a doctor's certificate | Then they get the days back. | তাহলে দিনগুলো ফেরত পায়।
27 | flight | We paid for her flight. | She had to come back early. | তাঁকে আগে ফিরতে হয়েছিল।
`,
      ),
    ],
  ),
  moved(academic[1]!, 3, 14),
];
