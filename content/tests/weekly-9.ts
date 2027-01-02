import type { TestSection } from "@/features/tests/types";

import { form, information, listening, matching, mcq, reading, summary } from "./write";

/* Weekly Test 9: work, money and business. */

export const weekly9: TestSection[] = [
  listening(
    1,
    "A table at the summer market",
    "weekly-9/part-1",
    { O: ["Olive", "bf_emma"], K: ["Kamal", "bm_fable"] },
    `
N Weekly Test nine. Listening, Part 1. You will hear a man telephoning the organiser of a market to book a table. First you have some time to look at questions 1 to 5.
P 30
N Now listen carefully and answer questions 1 to 5.
O Hexley Summer Market, Olive speaking. How can I help you? | Hexley Summer Market, Olive বলছি। কীভাবে সাহায্য করতে পারি?
K Hello. I'd like to book a table to sell some of my things. A friend of mine had one last year and she sold nearly everything. | হ্যালো। আমার কিছু জিনিস বিক্রির জন্য একটা table নিতে চাই। গত বছর এক বন্ধু নিয়েছিল, প্রায় সব বিক্রি হয়ে গিয়েছিল।
O That's good to hear. Let me fill in a form for you. What's your name, please? | শুনে ভালো লাগল। আপনার জন্য একটা form পূরণ করি। নামটা বলবেন?
K It's Kamal Mirza. | আমার নাম Kamal Mirza।
O Could you spell the family name for me? | পদবিটা বানান করে বলবেন?
K Of course. It's M, I, R, Z, A. | অবশ্যই। M, I, R, Z, A।
O Thank you. And what are you going to sell? We already have a lot of people with cakes and jam, I'm afraid. | ধন্যবাদ। কী বিক্রি করবেন? কেক আর জ্যামের অনেক মানুষ আগে থেকেই আছেন।
K Oh, nothing to eat. I make bags. I used to work with leather, but these are all made of old jeans and curtains. | না, খাবার কিছু না। আমি ব্যাগ বানাই। আগে চামড়ার কাজ করতাম, কিন্তু এগুলো পুরোনো jeans আর পর্দা দিয়ে তৈরি।
O Lovely, we don't have anyone with bags yet. Now, we have two sizes of table. The long ones are three metres, but those have all gone. So it would have to be a small one. That's one point eight metres. Is that enough? | চমৎকার, ব্যাগের কেউ এখনও নেই। দুই মাপের table আছে। লম্বাগুলো তিন মিটার, কিন্তু সব শেষ। তাই ছোটটাই নিতে হবে। এক দশমিক আট মিটার। চলবে?
K I think so. I can hang a few of them up behind me. | মনে হয় চলবে। কয়েকটা পেছনে ঝুলিয়ে রাখতে পারব।
O Fine. And which date? We're open on the first Saturday in June, but that's nearly full. | বেশ। কোন তারিখে? জুনের প্রথম শনিবার খোলা আছি, তবে প্রায় ভরে গেছে।
K I'm at a wedding that day anyway. What about the one after? | সেদিন এমনিতেই একটা বিয়েতে থাকব। তার পরেরটা?
O That's the fourteenth of June. Yes, I can give you a place then. | সেটা চৌদ্দই জুন। হ্যাঁ, তখন জায়গা দিতে পারব।
K Great. How much is it? My friend paid thirty pounds, I think. | দারুণ। কত লাগবে? বন্ধু মনে হয় ত্রিশ পাউন্ড দিয়েছিল।
O That was last year. It's thirty-eight now for a small table, and fifty-five for a long one. | সেটা গত বছর। এখন ছোট table আটত্রিশ, লম্বাটা পঞ্চান্ন।
K Well, thirty-eight is still all right. | আটত্রিশও ঠিক আছে।
N Before you hear the rest of the conversation, look at questions 6 to 10.
P 30
N Now listen and answer questions 6 to 10.
K Is there anything I need to bring? | সাথে কিছু আনতে হবে?
O Yes. We give you the table and two chairs, but you need your own cloth to cover it. Some of the tables are rather old. | হ্যাঁ। Table আর দুটো চেয়ার আমরা দিই, কিন্তু ঢাকার কাপড় নিজের আনতে হবে। কয়েকটা table বেশ পুরোনো।
K No problem, I have plenty of cloth! And can I use electricity? I don't need it for a card machine, that works with my phone. But I'd like to have a lamp, if it's inside the hall. | অসুবিধা নেই, কাপড় আমার অনেক! বিদ্যুৎ ব্যবহার করা যাবে? Card machine-এর জন্য লাগবে না, ওটা phone-এ চলে। কিন্তু হলের ভেতরে হলে একটা বাতি রাখতে চাই।
O It is inside, and it can be quite dark at the back, so that's a good idea. I'll put you near a wall. Just tell me how long your cable is when you come. | ভেতরেই, আর পেছনটা বেশ অন্ধকার, তাই ভালো ভাবনা। আপনাকে দেয়ালের কাছে দেব। এলে শুধু বলবেন তারটা কত লম্বা।
K And where can I leave my van? | আর আমার van কোথায় রাখব?
O Not in front of the hall, please, because that's for the fire service. You can unload there, but then drive round and park behind the library. It's free all day on Saturdays. | হলের সামনে নয়, ওটা দমকলের জন্য। ওখানে মাল নামাতে পারেন, তারপর ঘুরে library-র পেছনে রাখুন। শনিবার সারাদিন বিনা পয়সায়।
K Behind the library. Right. | Library-র পেছনে। আচ্ছা।
O There's one more thing, and people often forget it. You have to show us your insurance. Without that I can't let you open, I'm sorry. A photo of the paper is enough. | আরেকটা জিনিস, অনেকেই ভুলে যান। আপনার বিমার কাগজ দেখাতে হবে। ওটা ছাড়া খুলতে দিতে পারব না, দুঃখিত। কাগজের একটা ছবি হলেই চলবে।
K I have that already, from another market. | ওটা আছে, আরেকটা market-এর জন্য করেছিলাম।
O Perfect. So now I only need the money. You can pay online, and I'll keep the table for you until Thursday. After that it goes to the next person on the list. | দারুণ। এখন শুধু টাকাটা বাকি। Online-এ দিতে পারেন, বৃহস্পতিবার পর্যন্ত table-টা আপনার জন্য রাখব। তারপর তালিকার পরের জন পাবেন।
K I'll do it this evening. Thank you very much, Olive. | আজ সন্ধ্যায় দিয়ে দেব। অনেক ধন্যবাদ, Olive।
P 5
N That is the end of Part 1. You now have a short time to check your answers.
P 30
`,
    [
      form(
        "wordOrNumber",
        "Hexley Summer Market: booking a table",
        `
Name | Kamal {1}
Goods | handmade {2}
Length of table | {3} metres
Date | {4} June
Price | £{5}
`,
        `
1 | Mirza | It's M, I, R, Z, A. | Write each letter as you hear it. Z is said "zed" in British English. | শুনতে শুনতে অক্ষর লিখুন। British English-এ Z হলো "zed"।
2 | bags | I make bags. | The cakes and jam belong to other people. | কেক আর জ্যাম অন্যদের।
3 | 1.8 | That's one point eight metres. | The tables of three metres have all gone. | তিন মিটারের table সব শেষ।
4 | 14;14th;14 June | That's the fourteenth of June. | He cannot come on the first Saturday. | প্রথম শনিবার তিনি আসতে পারবেন না।
5 | 38 | It's thirty-eight now for a small table | Thirty was last year, and fifty-five is for a long table. | ত্রিশ ছিল গত বছর, পঞ্চান্ন লম্বা table-এর।
`,
      ),
      form(
        "wordOrNumber",
        "Information for the seller",
        `
Bring | a {6} for the table
Electricity needed for | a {7}
Parking | behind the {8}
Paper to show | proof of {9}
Pay before the end of | {10}
`,
        `
6 | cloth | you need your own cloth to cover it | The table and the chairs are there already. | Table আর চেয়ার আগে থেকেই আছে।
7 | lamp | I'd like to have a lamp, if it's inside the hall | The card machine does not need electricity. | Card machine-এ বিদ্যুৎ লাগে না।
8 | library | drive round and park behind the library | In front of the hall he may only unload. | হলের সামনে শুধু মাল নামানো যায়।
9 | insurance | You have to show us your insurance. | "Show" in the recording is "proof" in the form. | Recording-এর "show" form-এ হয়েছে "proof"।
10 | Thursday | I'll keep the table for you until Thursday | Spell the day with a capital letter: Thurs-day. | দিনের নাম বড় হাতের অক্ষরে: Thurs-day।
`,
      ),
    ],
  ),
  listening(
    3,
    "Why companies fail abroad",
    "weekly-9/part-3",
    { E: ["Elif", "bf_isabella"], R: ["Ryan", "am_puck"] },
    `
N Part 3. You will hear two business students, Elif and Ryan, talking about a presentation. First you have some time to look at questions 11 to 14.
P 35
N Now listen carefully and answer questions 11 to 14.
E Ryan, have you got a minute? We need to agree on our presentation. Dr Lund wants the plan by Monday. | Ryan, এক মিনিট সময় আছে? আমাদের presentation ঠিক করতে হবে। Dr Lund সোমবারের মধ্যে পরিকল্পনা চান।
R Sure. I've been reading about shops that opened in other countries and then had to close again. It's a great subject. There's so much money involved, and some of the mistakes are almost funny. | অবশ্যই। যেসব দোকান অন্য দেশে খুলে আবার বন্ধ করতে হয়েছে তাদের নিয়ে পড়ছিলাম। দারুণ বিষয়। এত টাকার ব্যাপার, আর কিছু ভুল প্রায় হাস্যকর।
E I like it too, but what worries me is that everybody knows the famous cases. If we only tell those stories again, nobody will learn anything new. | আমারও ভালো লাগে, কিন্তু চিন্তা হলো বিখ্যাত ঘটনাগুলো সবাই জানে। ওই গল্পই আবার বললে কেউ নতুন কিছু শিখবে না।
R Fair enough. So what if we compare several companies, and look for what they have in common? | ঠিক কথা। তাহলে কয়েকটা company-র তুলনা করে মিল খুঁজলে কেমন হয়?
E Yes, that's better. Then the stories are only examples. Now, how long is it, twenty minutes? | হ্যাঁ, এটা ভালো। তখন গল্পগুলো শুধু উদাহরণ। কতক্ষণের, বিশ মিনিট?
R It was twenty last term. This time we only get fifteen, and five of those are for questions. So we can't do ten companies. Six, at the most. | গত term-এ বিশ ছিল। এবার মাত্র পনেরো, তার পাঁচ মিনিট প্রশ্নের জন্য। তাই দশটা company হবে না। বড়জোর ছয়টা।
E Where did you find your information? Please don't say from the companies' own websites. | তথ্য কোথায় পেলে? দয়া করে বোলো না company-র নিজের website থেকে।
R No, they never say why something went wrong! I started with newspapers, but every paper tells it differently. In the end I found interviews with people who had worked in those shops. They're in the library, and they're excellent. | না, কেন ভুল হলো তারা কখনো বলে না! খবরের কাগজ দিয়ে শুরু করেছিলাম, কিন্তু একেকটা একেক রকম বলে। শেষে ওই দোকানগুলোতে যারা কাজ করতেন তাদের সাক্ষাৎকার পেলাম। Library-তে আছে, আর অসাধারণ।
E Good. And I'd like to begin without any slides. We could pass round a few objects, a cup, a shopping bag, and ask people what they think of them. | ভালো। আর আমি কোনো slide ছাড়া শুরু করতে চাই। কয়েকটা জিনিস হাতে হাতে দিতে পারি, একটা কাপ, একটা বাজারের ব্যাগ, আর জিজ্ঞেস করতে পারি কী মনে হয়।
R That would wake them up. Dr Lund will hate it. | তাতে সবাই জেগে উঠবে। Dr Lund একদম পছন্দ করবেন না।
E She won't! She said last week that she was tired of slides. Let's do it. | মোটেই না! গত সপ্তাহে বলেছেন slide দেখে ক্লান্ত। করেই ফেলি।
R All right, you've convinced me. | আচ্ছা, রাজি করিয়ে ফেললে।
N Before you hear the rest of the conversation, look at questions 15 to 20.
P 35
N Now listen and answer questions 15 to 20.
E So, the six companies. What went wrong with the coffee chain? | তাহলে ছয়টা company। কফির দোকানগুলোর কী ভুল হলো?
R Well, the coffee was good, and people had enough money for it. But they arrived in a country where there's a café at every corner, and where the owner knows your name. There was simply no space for another one. | কফি ভালো ছিল, মানুষের টাকাও ছিল। কিন্তু এমন দেশে গেল যেখানে মোড়ে মোড়ে café, আর মালিক আপনার নাম জানেন। আরেকটার জন্য জায়গাই ছিল না।
E And the furniture shop? I thought that one did well in the end. | আর আসবাবের দোকান? আমি ভাবতাম ওটা শেষে ভালো করেছিল।
R In the end, yes. But for the first five years they sold beds in the sizes that they use at home. Nobody's sheets fitted them! They'd never asked how people there sleep. | শেষে, হ্যাঁ। কিন্তু প্রথম পাঁচ বছর নিজেদের দেশের মাপে বিছানা বিক্রি করেছে। কারও চাদর লাগত না! ওখানকার মানুষ কীভাবে ঘুমায় কখনো জিজ্ঞেসই করেনি।
E That's a lovely example. What about the supermarket? | চমৎকার উদাহরণ। Supermarket-টা?
R Ah, they made their staff smile at every customer and put the shopping into bags. At home that's polite. There, people thought it was strange, even a bit frightening. And the workers hated it as well. | ওরা কর্মীদের দিয়ে প্রত্যেক ক্রেতার দিকে হাসাত আর জিনিস ব্যাগে ভরাত। নিজেদের দেশে এটা ভদ্রতা। ওখানে মানুষের অদ্ভুত লাগত, একটু ভয়ও। কর্মীরাও অপছন্দ করত।
E Then there's the clothes company. I read about that. They opened a hundred and thirty shops in less than two years. | তারপর কাপড়ের company। ওটা পড়েছি। দুই বছরেরও কম সময়ে একশো ত্রিশটা দোকান খুলেছিল।
R Exactly, and the lorries couldn't keep up. Customers came in and found empty shelves. If they'd started with ten shops, they might still be there. | ঠিক, আর লরি তাল মেলাতে পারেনি। ক্রেতা এসে দেখত তাক খালি। দশটা দোকান দিয়ে শুরু করলে হয়তো আজও থাকত।
E And the taxi app? | আর taxi app?
R That one is about the law. In that city a driver needs a special licence, and they thought that the rule didn't matter. The court closed them down after six weeks. | ওটা আইনের ব্যাপার। ওই শহরে চালকের বিশেষ licence লাগে, আর তারা ভেবেছিল নিয়মটা মানতে হবে না। ছয় সপ্তাহ পরে আদালত বন্ধ করে দেয়।
E The last one on my list is the toy maker. | আমার তালিকার শেষটা খেলনা নির্মাতা।
R Yes, and it's a sad one, because the toys were beautiful. But a local firm copied them within a month and sold them for half the price. Parents weren't going to pay double for a name that they'd never heard. | হ্যাঁ, দুঃখের গল্প, কারণ খেলনাগুলো সুন্দর ছিল। কিন্তু এক মাসের মধ্যে স্থানীয় এক company নকল করে অর্ধেক দামে বিক্রি শুরু করে। কখনো না শোনা নামের জন্য বাবা-মা দ্বিগুণ দিতে রাজি ছিলেন না।
E So most of them didn't ask enough questions before they went. I think that's our conclusion. | তাহলে বেশির ভাগই যাওয়ার আগে যথেষ্ট প্রশ্ন করেনি। মনে হয় এটাই আমাদের উপসংহার।
P 5
N That is the end of the recording. You now have a short time to check your answers.
P 30
`,
    [
      mcq(`
11 What is Elif worried about at first? / The subject is too difficult. / The audience may know the examples already. / There is not enough time to prepare. | B | what worries me is that everybody knows the famous cases | She is afraid that nobody will learn anything new. | ভয় হলো কেউ নতুন কিছু শিখবে না।
12 How long may the students speak before the questions? / ten minutes / fifteen minutes / twenty minutes | A | This time we only get fifteen, and five of those are for questions. | Fifteen minus five is ten. | পনেরো থেকে পাঁচ বাদ, থাকে দশ।
13 Where did Ryan find his best information? / in newspapers / on the websites of the companies / in interviews with former workers | C | I found interviews with people who had worked in those shops | Every newspaper told the story differently. | একেক খবরের কাগজ একেক রকম বলেছে।
14 How will the presentation begin? / with a short film / with things that people can hold / with a question from the teacher | B | We could pass round a few objects | Elif wants to begin without slides. | Elif slide ছাড়া শুরু করতে চায়।
`),
      matching(
        ["What was the main reason for the problems of each company?", "প্রতিটা company-র সমস্যার মূল কারণ কী?"],
        `
It grew too quickly.
It did not follow the rules.
Its products had the wrong size.
Its prices at home were lower.
There were too many others like it already.
It treated customers in a way they did not like.
Somebody offered the same for less money.
Its workers were badly paid.
`,
        `
15 the coffee chain | E | There was simply no space for another one. | There was a café at every corner already. | আগে থেকেই মোড়ে মোড়ে café ছিল।
16 the furniture shop | C | they sold beds in the sizes that they use at home | The sheets of the customers did not fit. | ক্রেতাদের চাদর লাগত না।
17 the supermarket | F | they made their staff smile at every customer ... strange, even a bit frightening | What is polite in one country can be strange in another. | এক দেশে যা ভদ্রতা, অন্য দেশে তা অদ্ভুত লাগতে পারে।
18 the clothes company | A | They opened a hundred and thirty shops in less than two years. | The lorries could not bring enough, and the shelves were empty. | লরি যথেষ্ট আনতে পারেনি, তাক খালি থাকত।
19 the taxi app | B | they thought that the rule didn't matter | The drivers had no licence, so a court closed the company. | চালকদের licence ছিল না, তাই আদালত বন্ধ করে দেয়।
20 the toy maker | G | a local firm copied them within a month and sold them for half the price | "Half the price" becomes "the same for less money". | "Half the price" হয়েছে "the same for less money"।
`,
      ),
    ],
  ),
  reading(
    2,
    "Paying for what we do not use",
    `
A: In the year 2000 you bought a film on a disc, a computer program in a box and a newspaper from a shop. Today many people buy none of these things. They pay a small sum every month instead, and in return the film, the program and the news are simply there. Companies that once sold razors, socks or dog food now send them to the door on the first of each month. There are even car makers that will rent you a warm seat in winter, in a car that you have already paid for. | ২০০০ সালে film কিনতেন disc-এ, program বাক্সে, আর খবরের কাগজ দোকান থেকে। আজ অনেকেই এর কোনোটাই কেনেন না। তার বদলে মাসে অল্প টাকা দেন, আর film, program, খবর সব হাতের কাছে থাকে। যেসব company আগে razor, মোজা বা কুকুরের খাবার বিক্রি করত, এখন মাসের এক তারিখে দরজায় পাঠায়। এমন গাড়ি নির্মাতাও আছে, যারা আপনার কেনা গাড়িতেই শীতে গরম সিট ভাড়া দেয়।
B: For a business the attraction is easy to see. A shop never knows what it will sell tomorrow, and it has to win every customer again and again. A company with a hundred thousand subscribers knows on the first day of the month roughly what it will earn by the last. It can borrow money more cheaply, plan further ahead and employ people with confidence. Investors like such companies so much that they often pay more for them than for firms with higher profits. | ব্যবসার দিক থেকে আকর্ষণটা সহজেই বোঝা যায়। দোকান কখনো জানে না কাল কী বিক্রি হবে, প্রত্যেক ক্রেতাকে বারবার জিততে হয়। এক লাখ গ্রাহকওয়ালা company মাসের প্রথম দিনেই মোটামুটি জানে শেষ দিনে কত আয় হবে। সে কম সুদে ধার নিতে পারে, দূরের পরিকল্পনা করতে পারে, নিশ্চিন্তে মানুষ নিয়োগ দিতে পারে। বিনিয়োগকারীরা এমন company এত পছন্দ করেন যে বেশি লাভের firm-এর চেয়েও বেশি দাম দেন।
C: What does the customer gain? Sometimes a great deal. A family that watches three films a week would once have spent far more. But the calculation works only for those who really use what they pay for, and here human nature comes into play. Two economists, Stefano DellaVigna and Ulrike Malmendier, studied the members of several American health clubs over three years. People who had chosen to pay by the month went there about four times a month. They paid more than seventeen dollars for each visit, although they could have bought a ticket for ten. | ক্রেতার লাভ কী? কখনো কখনো অনেক। যে পরিবার সপ্তাহে তিনটা film দেখে, আগে তাদের খরচ হতো অনেক বেশি। কিন্তু হিসাবটা খাটে শুধু তাদের জন্য, যারা সত্যিই ব্যবহার করে, আর এখানেই আসে মানুষের স্বভাব। দুই অর্থনীতিবিদ, Stefano DellaVigna ও Ulrike Malmendier, তিন বছর ধরে কয়েকটা মার্কিন health club-এর সদস্যদের নিয়ে গবেষণা করেন। যারা মাসিক টাকা বেছে নিয়েছিল, তারা মাসে গেছে প্রায় চারবার। প্রতিবারের জন্য পড়েছে সতেরো dollar-এর বেশি, অথচ দশ dollar-এ ticket কেনা যেত।
D: Why did they not notice? The researchers' answer is that we are poor judges of our future selves. When we sign the contract, we imagine a person who gets up early and loves to run. That person seldom appears. We are just as bad at leaving. Members who had stopped coming altogether went on paying for more than two months on average before they ended the contract. Each of them probably meant to do it next week. | তারা টের পেল না কেন? গবেষকদের উত্তর: ভবিষ্যতের নিজেকে আমরা ভালো চিনি না। চুক্তিতে সই করার সময় এমন একজনকে কল্পনা করি যে ভোরে ওঠে আর দৌড়াতে ভালোবাসে। মানুষটা কমই দেখা দেয়। ছাড়ার বেলায়ও আমরা একই রকম দুর্বল। যে সদস্যরা আসা একেবারে বন্ধ করেছিল, তারাও চুক্তি শেষ করার আগে গড়ে দুই মাসের বেশি টাকা দিয়ে গেছে। সবাই হয়তো ভেবেছিল সামনের সপ্তাহে করব।
E: Some companies have learned to live from this weakness. Joining takes a single click; leaving requires a telephone call, on weekdays, during office hours. The free month turns into a paid one without a word. Such tricks have begun to worry governments. In several countries the law now says that it must be as easy to leave as it was to join, and that customers have to be warned before a free period ends. | কিছু company এই দুর্বলতার ওপরেই বাঁচতে শিখেছে। যোগ দিতে এক click, ছাড়তে লাগে phone, তাও কাজের দিনে, অফিসের সময়ে। বিনা পয়সার মাস কোনো কথা না বলেই টাকার মাস হয়ে যায়। এমন চালাকি সরকারগুলোকে ভাবাচ্ছে। কয়েকটা দেশে এখন আইন বলে, ছাড়াটা যোগ দেওয়ার মতোই সহজ হতে হবে, আর বিনা পয়সার সময় শেষ হওয়ার আগে ক্রেতাকে সতর্ক করতে হবে।
F: Not every firm behaves like this, and the honest ones may be wiser. A music service that reminds you that you have not listened for three months, and offers to stop the payments, will lose some money today. It may also win a customer who comes back in winter and tells others about it. For the rest of us the best defence is an old one. Once a year, print the list of payments from your bank, take a pen, and ask of every line: if I did not have this, would I buy it today? | সব firm এমন নয়, আর সৎগুলো হয়তো বেশি বুদ্ধিমান। যে music service মনে করিয়ে দেয় তিন মাস কিছু শোনেননি, আর টাকা বন্ধ করার প্রস্তাব দেয়, সে আজ কিছু টাকা হারাবে। আবার এমন ক্রেতাও পেতে পারে যে শীতে ফিরে আসে আর অন্যদের বলে। বাকি আমাদের সেরা রক্ষাকবচ পুরোনো। বছরে একবার bank-এর টাকা দেওয়ার তালিকা ছাপান, কলম নিন, আর প্রতিটা লাইনে জিজ্ঞেস করুন: এটা না থাকলে আজ কি কিনতাম?
`,
    [
      information(
        "F",
        `
1 a description of rules that protect customers | E | In several countries the law now says ... free period ends | "The law now says" introduces the rules. | "The law now says" দিয়ে নিয়মের কথা এসেছে।
2 the results of a study of how often people used something | C | People who had chosen to pay by the month went there about four times a month. | The study counted visits to health clubs. | গবেষণায় health club-এ যাওয়া গোনা হয়েছে।
3 a suggestion for something to do regularly | F | Once a year, print the list of payments from your bank | Once a year is regularly. | বছরে একবার মানে নিয়মিত।
4 an explanation of why firms can plan better | B | It can borrow money more cheaply, plan further ahead and employ people with confidence. | They know early in the month what they will earn. | মাসের শুরুতেই জানে কত আয় হবে।
5 an example of paying extra for something that one owns | A | rent you a warm seat in winter, in a car that you have already paid for | The seat is in the customer's own car. | সিটটা ক্রেতার নিজের গাড়িতেই।
`,
      ),
      mcq(`
6 According to paragraph B, investors / prefer firms with the highest profits. / value a steady income. / do not trust small shops. / lend money at high prices. | B | Investors like such companies so much that they often pay more for them than for firms with higher profits. | Such companies know what they will earn: the income is steady. | এমন company জানে কত আয় হবে: আয়টা নিয়মিত।
7 The members of the health clubs paid too much because they / did not know the price of a ticket. / had moved to another town. / expected to go more often than they did. / were not allowed to leave. | C | When we sign the contract, we imagine a person who gets up early and loves to run. | We picture a future self who is fitter than we are. | আমরা নিজের চেয়ে ফিট এক ভবিষ্যতের নিজেকে ভাবি।
8 What is the writer's view of the music service in paragraph F? / It loses too many customers. / Its honesty may bring advantages later. / It should be cheaper in winter. / It treats its customers like children. | B | It may also win a customer who comes back in winter and tells others about it. | It loses a little today and may win later. | আজ একটু হারায়, পরে জিততে পারে।
`),
      summary(
        "wordFromPassage",
        "How firms keep their customers",
        `
Some firms make it simple to join, but anyone who wants to leave has to make a telephone {9} on a weekday. A month that was {10} becomes a paid one, and the customer is not told. Governments have begun to act against such {11}. Members who no longer went to their club still paid for over two {12} on average. The writer's advice is to go through every {13} of the list from the bank.
`,
        `
9 | call | leaving requires a telephone call, on weekdays, during office hours | "Requires" becomes "has to make". | "Requires" হয়েছে "has to make"।
10 | free | The free month turns into a paid one without a word. | "Without a word" means that the customer is not told. | "Without a word" মানে ক্রেতাকে জানানো হয় না।
11 | tricks | Such tricks have begun to worry governments. | Tricks: clever ways to deceive. | Tricks মানে চালাকি।
12 | months | went on paying for more than two months on average | Plural after two. | Two-এর পরে বহুবচন।
13 | line | ask of every line: if I did not have this, would I buy it today? | Every takes the singular: every line. | Every-র পরে একবচন: every line।
`,
      ),
    ],
  ),
];
