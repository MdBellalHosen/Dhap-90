import type { ListeningSection } from "@/features/tests/types";

import { form, listening, matching, mcq, notes, sentences, two } from "./write";

/* Full Test 4, Listening. */

export const listening4: ListeningSection[] = [
  listening(
    1,
    "A washing machine that does not work",
    "full-4/part-1",
    { O: ["Oliver", "am_puck"], R: ["Ruth", "bf_isabella"] },
    `
N Part 1. You will hear a woman called Ruth telephoning a shop about a washing machine. First, you have some time to look at questions 1 to 6.
P 30
N Now listen carefully, and answer questions 1 to 6.
P 1.5
O Brightway Electrics, customer service, Oliver speaking. | Brightway Electrics, customer service, Oliver বলছি।
R Good morning. I bought a washing machine from you, and it's stopped working. There's water all over my kitchen floor! | সুপ্রভাত। আপনাদের কাছ থেকে একটা washing machine কিনেছিলাম, কাজ করছে না। রান্নাঘরের মেঝে পানিতে ভরে গেছে!
O Oh, I'm sorry to hear that. Have you turned off the tap? | ওহ, দুঃখিত। কলটা বন্ধ করেছেন?
R Yes, and I've pulled out the plug. | হ্যাঁ, plug-ও খুলে ফেলেছি।
O Good. Let me take some details. Your name, please? | ভালো। কিছু তথ্য নিই। আপনার নাম?
R Ruth Ashby. That's A, S, H, B, Y. | আমার নাম Ruth Ashby। বানান A, S, H, B, Y।
O And when did you buy the machine, Mrs Ashby? | কবে কিনেছিলেন, Mrs Ashby?
R It was in the spring. I thought it was April, but I've got the receipt here. The ninth of May. | বসন্তে। ভেবেছিলাম এপ্রিল, কিন্তু রসিদটা হাতে আছে। নয়ই মে।
O So it's less than a year old, and the repair won't cost you anything. Could you read me the number of the model? It's on the inside of the door. | তাহলে এক বছরও হয়নি, সারাতে কিছু লাগবে না। Model-এর নম্বরটা পড়বেন? দরজার ভেতর দিকে আছে।
R Just a moment. It says W, T, four, seven, zero. | এক মিনিট। লেখা W, T, চার, সাত, শূন্য।
O W, T, four seventy. Thank you. Now, what exactly happened? | W, T, চারশো সত্তর। ধন্যবাদ। ঠিক কী হয়েছিল?
R Well, it's been making a strange noise since last week, like a bird. I didn't think much of it. And this morning it stopped in the middle, and the water came out at the bottom. | গত সপ্তাহ থেকে পাখির মতো অদ্ভুত একটা শব্দ করছিল। তেমন পাত্তা দিইনি। আর আজ সকালে মাঝপথে থেমে গেল, নিচ দিয়ে পানি বেরোল।
O I think I know what that is. It's probably the pump. A button or a coin gets into it, and then it breaks. We see that a lot. | মনে হয় বুঝেছি। সম্ভবত pump। একটা বোতাম বা পয়সা ঢুকে যায়, তারপর ভেঙে যায়। এমন প্রায়ই দেখি।
R Oh dear. My son always has coins in his pockets. | হায়। আমার ছেলের পকেটে সবসময় পয়সা থাকে।
N Before you hear the rest of the conversation, you have some time to look at questions 7 to 10.
P 25
N Now listen, and answer questions 7 to 10.
P 1.5
O I'll send somebody to look at it. We have an engineer in your area on Thursday and on Saturday. | দেখার জন্য একজনকে পাঠাব। বৃহস্পতিবার আর শনিবার আপনার এলাকায় একজন engineer আছেন।
R I work on Thursdays. So Saturday, please, if that's possible. | বৃহস্পতিবার আমার কাজ। সম্ভব হলে শনিবার।
O Saturday's fine. He'll come between one and five. He'll ring you half an hour before he arrives. What's the best number? | শনিবার ঠিক আছে। একটা থেকে পাঁচটার মধ্যে আসবেন। পৌঁছানোর আধা ঘণ্টা আগে ফোন করবেন। কোন নম্বরে?
R It's oh seven seven, one six two, double nine, five four oh. | শূন্য সাত সাত, এক ছয় দুই, দুটো নয়, পাঁচ চার শূন্য।
O Oh seven seven, one six two, double nine, five four oh. And is there somewhere for him to park? | শূন্য সাত সাত, এক ছয় দুই, দুটো নয়, পাঁচ চার শূন্য। ওঁর গাড়ি রাখার জায়গা আছে?
R Yes, behind the house, next to the garage. But he should be careful. There's a dog next door that isn't very friendly. | হ্যাঁ, বাসার পেছনে, garage-এর পাশে। তবে সাবধান থাকতে হবে। পাশের বাসায় একটা কুকুর আছে, খুব একটা বন্ধুসুলভ নয়।
O I'll make a note of that. Could you have the receipt ready when he comes? And please take all the clothes out of the machine, if you can. | লিখে রাখছি। উনি এলে রসিদটা হাতের কাছে রাখবেন? আর পারলে machine থেকে সব কাপড় বের করে রাখবেন।
R I'll try. The door won't open at the moment. And what if he can't repair it? | চেষ্টা করব। এখন তো দরজা খুলছে না। আর যদি সারাতে না পারেন?
O Then we'll give you a new one. We don't usually offer money, but a new machine is no problem in the first year. | তাহলে নতুন একটা দেব। সাধারণত টাকা দিই না, কিন্তু প্রথম বছরে নতুন machine কোনো সমস্যা নয়।
R That's a relief. I have three children. You can imagine what our laundry looks like. | বাঁচলাম। আমার তিনটা বাচ্চা। কাপড়ের অবস্থা ভাবতেই পারেন।
O I can! There's a laundrette in Castle Street, by the way, if you need one before Saturday. You can send us the bill, and we'll pay half of it. | ভাবতে পারছি! শনিবারের আগে দরকার হলে Castle Street-এ একটা laundrette আছে। বিলটা পাঠালে অর্ধেক আমরা দেব।
R Oh, that's kind. Thank you, Oliver. | বাহ, খুব ভালো। ধন্যবাদ, Oliver।
P 5
N That is the end of Part 1. You now have a short time to check your answers.
P 30
`,
    [
      form(
        "wordOrNumber",
        "Brightway Electrics: repair form",
        `
Customer | Ruth {1}
Bought on | 9 {2}
Model | WT {3}
Problem | strange {4}, then water on the floor
Probably broken | the {5}
Likely reason | a button or a {6}
`,
        `
1 | Ashby | That's A, S, H, B, Y. | S and H are two separate letters here. | এখানে S আর H দুটো আলাদা অক্ষর।
2 | May | The ninth of May. | She thought of April first, but the receipt says May. | আগে এপ্রিল ভেবেছিলেন, রসিদে লেখা মে।
3 | 470 | It says W, T, four, seven, zero. | The same number may be said as four seventy. | একই নম্বর four seventy বলেও শোনা যায়।
4 | noise | it's been making a strange noise since last week, like a bird | It sounded like a bird. | পাখির মতো শব্দ।
5 | pump | It's probably the pump. | Probably becomes "probably broken" in the form. | Form-এ হয়েছে "probably broken"।
6 | coin | A button or a coin gets into it | Her son has coins in his pockets. | ছেলের পকেটে পয়সা থাকে।
`,
      ),
      notes(
        "wordOrNumber",
        "Visit of the engineer",
        `
Day: {7}, between 1 and 5
Parking: behind the house, beside the {8}
Ruth should have the {9} ready
If it cannot be repaired, she will get a new machine
The shop will pay {10} of the bill from the laundrette
`,
        `
7 | Saturday | So Saturday, please, if that's possible. | She works on Thursdays. | বৃহস্পতিবার তাঁর কাজ থাকে।
8 | garage | behind the house, next to the garage | The dog is next door. | কুকুরটা পাশের বাসায়।
9 | receipt | Could you have the receipt ready when he comes? | The p in receipt is silent, but you have to write it. | Receipt-এর p উচ্চারণ হয় না, কিন্তু লিখতে হয়।
10 | half;50% | You can send us the bill, and we'll pay half of it. | Half of it, not all. | অর্ধেক, পুরোটা নয়।
`,
      ),
    ],
  ),
  listening(
    2,
    "The repair café",
    "full-4/part-2",
    { B: ["Presenter", "bf_emma"], W: ["Walter", "bm_fable"] },
    `
N Part 2. You will hear a radio interview with a man called Walter, who runs a repair café. First, you have some time to look at questions 11 to 16.
P 35
N Now listen carefully, and answer questions 11 to 16.
P 1.5
B My guest this morning is Walter Simms, and he's brought a toaster with him. Walter, why? | আজ সকালে আমার অতিথি Walter Simms, সাথে এনেছেন একটা toaster। Walter, কেন?
W Because it's forty years old, and it still works. Last month a young woman was going to throw it away. It had one loose wire. I needed four minutes. | কারণ এর বয়স চল্লিশ, আর এখনও চলে। গত মাসে এক তরুণী ফেলে দিতে যাচ্ছিলেন। একটা তার ঢিলা ছিল। আমার লেগেছে চার মিনিট।
B And that happened at the repair café. Tell us what it is. | আর সেটা হয়েছে repair café-তে। বলুন ওটা কী।
W It's very simple. Once a month, people bring broken things, and others who know about repairs help them. I want to be clear about that. We don't do it for them. They sit down beside us and hold the screwdriver. That's the whole point. | খুব সহজ। মাসে একবার মানুষ ভাঙা জিনিস আনে, আর যারা সারাতে জানে তারা সাহায্য করে। একটা কথা পরিষ্কার করে দিই। আমরা করে দিই না। ওরা আমাদের পাশে বসে screwdriver ধরে। আসল কথা ওটাই।
B Was it your idea? | ভাবনাটা কি আপনার?
W Oh, no. The first one opened in Amsterdam, in two thousand and nine. I read about it in the newspaper after I'd retired. I used to repair aeroplanes, you see, and I was getting on my wife's nerves at home. | আরে না। প্রথমটা খোলে Amsterdam-এ, দুই হাজার নয়ে। অবসর নেওয়ার পর খবরের কাগজে পড়ি। আমি আগে বিমান সারাতাম, আর বাসায় বসে স্ত্রীর মাথা খাচ্ছিলাম।
B So you started one here. Was it hard to find a place? | তাই এখানে একটা শুরু করলেন। জায়গা পাওয়া কি কঠিন ছিল?
W We tried a garage first, but it was freezing. Then the school offered us a room, but only in the holidays. And then the church said, why don't you take our hall? It has a kitchen, so there's always cake. | প্রথমে একটা garage-এ চেষ্টা করি, কিন্তু জমে যাওয়ার মতো ঠান্ডা। তারপর স্কুল একটা ঘর দিতে চায়, শুধু ছুটিতে। তারপর গির্জা বলল, আমাদের হলটা নিন না? সাথে রান্নাঘর আছে, তাই সবসময় কেক থাকে।
B And do people pay? | মানুষ কি টাকা দেয়?
W They don't have to. There's a box by the door, and most of them put something in. We use it for tools. | দিতে হয় না। দরজার পাশে একটা বাক্স আছে, বেশির ভাগই কিছু না কিছু দেয়। ওতে যন্ত্রপাতি কিনি।
B What do they bring most often? | সবচেয়ে বেশি কী আনে?
W You'd think it would be telephones, but those usually go to a shop. Lamps, coffee machines, trousers. Number one is the vacuum cleaner. And nine times out of ten there's nothing wrong with it. It's just full! | ভাববেন phone, কিন্তু ওগুলো সাধারণত দোকানে যায়। বাতি, কফি machine, প্যান্ট। এক নম্বরে vacuum cleaner। আর দশবারে নয়বার ওটার কিছুই হয়নি। শুধু ভরে গেছে!
B Can you repair everything? | সবকিছু সারাতে পারেন?
W No. About two things out of three. Some are simply too old. But what really makes me angry is when a thing is glued together so that nobody can open it. That isn't an accident. Somebody decided it. | না। তিনটার দুটোর মতো। কিছু তো আসলেই বেশি পুরোনো। কিন্তু সত্যি রাগ লাগে যখন জিনিসটা এমন আঠা দিয়ে জোড়া যে কেউ খুলতেই পারে না। ওটা দুর্ঘটনা নয়। কেউ ভেবেচিন্তে করেছে।
N Before you hear the rest of the interview, you have some time to look at questions 17 to 20.
P 25
N Now listen, and answer questions 17 to 20.
P 1.5
B Who are the people that help you? | আপনাকে সাহায্য করেন কারা?
W There are fourteen of us now. Betty is the star. She's eighty-one, and there's no zip that she can't save. She teaches the children to sew, too. | এখন আমরা চৌদ্দজন। Betty হলেন তারকা। বয়স একাশি, আর এমন chain নেই যা তিনি বাঁচাতে পারেন না। বাচ্চাদের সেলাইও শেখান।
B And there are young ones? | আর তরুণরা?
W Of course. Jamal is seventeen. He looks at a laptop, types something, and it works again. I don't understand a word he says. Then there's Irene, who used to be a teacher. She doesn't repair anything herself. She meets people at the door, finds out what they need, and brings them to the right table. Without her we'd be lost. | অবশ্যই। Jamal-এর বয়স সতেরো। একটা laptop দেখে, কী যেন type করে, আবার চলে। ওর একটা কথাও বুঝি না। তারপর Irene, আগে শিক্ষক ছিলেন। নিজে কিছু সারান না। দরজায় মানুষকে স্বাগত জানান, কী লাগবে জেনে নেন, ঠিক table-এ নিয়ে যান। তাঁকে ছাড়া আমরা দিশেহারা।
B I hear there's a man who works with wood? | শুনলাম একজন কাঠের কাজ করেন?
W That's Pavel. He repairs chairs, and he also writes down everything we do: what came in, what was wrong, and whether we could fix it. We send those numbers to a university, and they use them to show which companies build things badly. | উনি Pavel। চেয়ার সারান, আর আমরা যা করি সব লিখে রাখেন: কী এলো, কী সমস্যা, সারানো গেল কি না। সংখ্যাগুলো এক university-তে পাঠাই, তারা দেখায় কোন company খারাপ জিনিস বানায়।
B Walter, when can people come? | Walter, মানুষ কবে আসতে পারে?
W On the first Saturday of every month, from ten until two. And bring some patience. It gets busy. | প্রতি মাসের প্রথম শনিবার, দশটা থেকে দুটো। আর একটু ধৈর্য সাথে আনবেন। ভিড় হয়।
P 5
N That is the end of Part 2. You now have a short time to check your answers.
P 30
`,
    [
      mcq(`
11 What is most important to Walter about the repair café? / that it is free / that people learn to do repairs themselves / that the repairs are quick | B | They sit down beside us and hold the screwdriver. That's the whole point. | "The whole point" shows what matters. | "The whole point" বোঝায় কোনটা আসল।
12 What was Walter's job before? / He was a teacher. / He wrote for a newspaper. / He repaired planes. | C | I used to repair aeroplanes, you see | He read about the idea in the newspaper. | ভাবনাটার কথা খবরের কাগজে পড়েছিলেন।
13 Where does the repair café take place? / in a church hall / in a school / in a garage | A | And then the church said, why don't you take our hall? | The garage was too cold, and the school was free only in the holidays. | Garage খুব ঠান্ডা, স্কুল শুধু ছুটিতে খালি।
14 What happens to the money in the box? / It is given to the church. / It pays for equipment. / It is used to buy cakes. | B | We use it for tools. | Tools are equipment. | Tools মানে যন্ত্রপাতি।
15 Which object is brought most often? / the telephone / the coffee machine / the vacuum cleaner | C | Number one is the vacuum cleaner. | Number one means the most frequent. | Number one মানে সবচেয়ে বেশি।
16 What makes Walter angry? / People do not clean their things. / Some things cannot be opened. / Old things are thrown away. | B | a thing is glued together so that nobody can open it | Somebody decided to make it like that. | কেউ ইচ্ছা করে এমন বানিয়েছে।
`),
      matching(
        ["What does each helper do?", "কোন সাহায্যকারী কী করেন?"],
        `
keeps a record of the repairs
bakes for the visitors
works with clothes
buys the tools
deals with computers
welcomes the visitors
`,
        `
17 Betty | C | there's no zip that she can't save | She also teaches children to sew. | বাচ্চাদের সেলাইও শেখান।
18 Jamal | E | He looks at a laptop, types something, and it works again. | A laptop is a computer. | Laptop মানে computer।
19 Irene | F | She meets people at the door, finds out what they need | She brings them to the right table. | ঠিক table-এ নিয়ে যান।
20 Pavel | A | he also writes down everything we do | To write down everything is to keep a record. | সব লিখে রাখা মানে record রাখা।
`,
      ),
    ],
  ),
  listening(
    3,
    "A project about sleep",
    "full-4/part-3",
    { A: ["Aisha", "bf_isabella"], D: ["Daniel", "am_michael"] },
    `
N Part 3. You will hear two students, Aisha and Daniel, talking about a project on sleep. First, you have some time to look at questions 21 to 25.
P 35
N Now listen carefully, and answer questions 21 to 25.
P 1.5
D Hi, Aisha. You look tired. | Hi, Aisha। তোমাকে ক্লান্ত লাগছে।
A That's what happens when you read about sleep until two in the morning! Have you finished the article by Brandt? | রাত দুটো পর্যন্ত ঘুম নিয়ে পড়লে তাই হয়! Brandt-এর লেখাটা শেষ করেছ?
D I have. It's the one about schools that begin later. I expected it to be about marks, but what they really found was that there were fewer car accidents. | করেছি। যেটা দেরিতে শুরু হওয়া স্কুল নিয়ে। ভেবেছিলাম নম্বর নিয়ে হবে, কিন্তু আসলে যা পেয়েছে তা হলো গাড়ি দুর্ঘটনা কমেছে।
A Really? I hadn't thought of that. But it makes sense, if seventeen-year-olds drive to school half asleep. | সত্যি? ওটা ভাবিনি। তবে যুক্তি আছে, সতেরো বছর বয়সীরা আধা ঘুমে গাড়ি চালিয়ে স্কুলে যায়।
D So, our own project. We have to choose one question. You wanted to look at telephones in the bedroom. | এবার আমাদের project। একটা প্রশ্ন বাছতে হবে। তুমি শোবার ঘরে phone নিয়ে দেখতে চেয়েছিলে।
A I did, but there are hundreds of studies on that, and they don't agree with each other. I'd rather do something small that we can really measure. What about short sleeps in the afternoon? | চেয়েছিলাম, কিন্তু ওটা নিয়ে শত শত গবেষণা, আর একটার সাথে আরেকটা মেলে না। বরং ছোট কিছু করি যা সত্যিই মাপা যায়। বিকেলের ছোট ঘুম নিয়ে করলে?
D Naps? I like that. My grandmother in Spain would be proud of us. | ভাতঘুম? ভালো লাগল। Spain-এ আমার দাদি গর্ব করতেন।
A The question would be how long the best nap is. Some people say that ten minutes is enough, and others need an hour and a half. | প্রশ্ন হবে সবচেয়ে ভালো ভাতঘুম কত লম্বা। কেউ বলে দশ মিনিট যথেষ্ট, কারও লাগে দেড় ঘণ্টা।
D We could take twenty students and give them a memory test after different naps. Where would they sleep? | বিশজন ছাত্র নিয়ে বিভিন্ন ঘুমের পর স্মৃতির পরীক্ষা নিতে পারি। ঘুমাবে কোথায়?
A The department has a sleep laboratory, but it's booked until June. I asked Dr Moreno, and she said we can use the quiet room in the library on Friday afternoons. It has six sofas. | বিভাগে ঘুমের laboratory আছে, কিন্তু জুন পর্যন্ত booking। Dr Moreno-কে জিজ্ঞেস করেছি, বললেন শুক্রবার বিকেলে library-র শান্ত ঘরটা নিতে পারি। ছয়টা sofa আছে।
D That'll do. But how do we know that they're really asleep? Anyone can lie there with closed eyes. | তাতেই হবে। কিন্তু সত্যিই ঘুমিয়েছে কি না বুঝব কীভাবে? চোখ বন্ধ করে তো যে কেউ শুয়ে থাকতে পারে।
A That's the biggest problem. The machines in the laboratory are far too expensive to borrow. | ওটাই সবচেয়ে বড় সমস্যা। Laboratory-র যন্ত্রগুলো ধার নেওয়ার পক্ষে অনেক বেশি দামি।
D There's an old trick. You hold a spoon in your hand, over a metal plate. When you fall asleep, you drop it. | একটা পুরোনো কৌশল আছে। হাতে চামচ ধরে রাখো, নিচে ধাতুর থালা। ঘুমিয়ে পড়লে হাত থেকে পড়ে যায়।
A And then the noise wakes you up! No, I think we'll use those watches that count your heartbeats. My brother has one, and the sports department will lend us five more. | তারপর সেই শব্দে ঘুম ভেঙে যায়! না, হৃৎস্পন্দন গোনে এমন ঘড়ি নেব ভাবছি। আমার ভাইয়ের একটা আছে, আর sports department আরও পাঁচটা ধার দেবে।
D They aren't perfect, but for us they're good enough. | নিখুঁত নয়, তবে আমাদের জন্য যথেষ্ট।
N Before you hear the rest of the conversation, you have some time to look at questions 26 to 30.
P 30
N Now listen, and answer questions 26 to 30.
P 1.5
A So what should we tell the students before they come? They all have to do the same, or we can't compare them. | আসার আগে ছাত্রদের কী বলব? সবাইকে একই কাজ করতে হবে, নইলে তুলনা করা যাবে না।
D No coffee after twelve o'clock, that's clear. And they should get up at the same time as usual. | বারোটার পর কফি নয়, এটা পরিষ্কার। আর রোজকার সময়েই উঠতে হবে।
A What about lunch? I always get sleepy after a big meal. | দুপুরের খাবার? বেশি খেলে আমার সবসময় ঘুম পায়।
D Let them eat what they like, but at the same time, say at half past twelve. We can't control everything. | যা খুশি খাক, তবে একই সময়ে, ধরো সাড়ে বারোটায়। সবকিছু তো নিয়ন্ত্রণ করা যাবে না।
A OK. And I'd like them to fill in a diary for the week before. Just two lines every morning: when they went to bed, and how they slept. | আচ্ছা। আর চাই আগের সপ্তাহের একটা ডায়েরি পূরণ করুক। প্রতি সকালে মাত্র দুই লাইন: কখন শুয়েছে, কেমন ঘুম হয়েছে।
D Good idea. Otherwise we'd have somebody who'd danced all night. Now, the memory test. Numbers or words? | ভালো ভাবনা। নইলে সারা রাত নেচেছে এমন কেউ এসে পড়বে। এবার স্মৃতির পরীক্ষা। সংখ্যা না শব্দ?
A Pictures, I think. Some of our students come from abroad, and with words the others would have an advantage. | আমার মনে হয় ছবি। আমাদের কিছু ছাত্র বিদেশ থেকে আসা, শব্দ দিলে অন্যরা সুবিধা পাবে।
D True. We show them thirty before the nap, and sixty afterwards, and they have to say which ones they've seen. | ঠিক। ঘুমের আগে ত্রিশটা দেখাব, পরে ষাটটা, আর বলতে হবে কোনগুলো আগে দেখেছে।
A And please, let's not begin the test the moment they wake up. People need about a quarter of an hour before their heads are clear. They could have a glass of water and walk about a bit. | আর ঘুম ভাঙার সাথে সাথেই পরীক্ষা শুরু করব না। মাথা পরিষ্কার হতে মিনিট পনেরো লাগে। এক গ্লাস পানি খেয়ে একটু হাঁটতে পারে।
D Fine. And what do they get for helping us? We don't have any money. | বেশ। আমাদের সাহায্য করে ওরা কী পাবে? আমাদের তো টাকা নেই।
A They get a nap in the middle of the afternoon! What more could a student want? | ভরদুপুরে ঘুমাতে পারবে! একজন ছাত্র আর কী চায়?
D Ha! But seriously, Dr Moreno can give them a point for their course. She did that last year. | হা! তবে সত্যি বলতে, Dr Moreno ওদের course-এর জন্য একটা point দিতে পারেন। গত বছর দিয়েছিলেন।
P 5
N That is the end of Part 3. You now have a short time to check your answers.
P 30
`,
    [
      mcq(`
21 What surprised Daniel about the article? / It was about schools. / It spoke about safety on the road. / It was very long. | B | what they really found was that there were fewer car accidents | He had expected it to be about marks. | সে নম্বরের কথা ভেবেছিল।
22 Why does Aisha not want to study telephones in the bedroom? / The results so far are not clear. / Nobody has written about it. / It would be too expensive. | A | there are hundreds of studies on that, and they don't agree with each other | They do not agree: the results are not clear. | একটার সাথে আরেকটা মেলে না: ফল পরিষ্কার নয়।
23 Where will the experiment take place? / in the sleep laboratory / in Dr Moreno's office / in the library | C | she said we can use the quiet room in the library on Friday afternoons | The laboratory is booked until June. | Laboratory জুন পর্যন্ত booking।
`),
      two(
        "Which TWO statements about measuring sleep are true?",
        `
Daniel wants to use a spoon and a plate in the end.
It is easy to see who is asleep.
The machines of the department cost too much.
Aisha is worried about the noise of the watches.
The students can borrow some watches.
`,
        `
24 | C | The machines in the laboratory are far too expensive to borrow. | Too expensive means that they cost too much. | Too expensive মানে দাম বেশি।
25 | E | the sports department will lend us five more | To lend is to let somebody borrow. | Lend মানে ধার দেওয়া।
`,
      ),
      sentences(
        "word",
        `
After twelve o'clock, the students must not drink any {26}.
They should all have {27} at half past twelve.
During the week before, they write in a {28}.
The memory test will use {29}.
Before the test, the students can drink some {30} and move about.
`,
        `
26 | coffee | No coffee after twelve o'clock, that's clear. | "No coffee" becomes "must not drink any coffee". | "No coffee" হয়েছে "must not drink any coffee"।
27 | lunch | What about lunch? I always get sleepy after a big meal. | They may eat what they like, but at the same time. | যা খুশি খেতে পারে, তবে একই সময়ে।
28 | diary | I'd like them to fill in a diary for the week before | Dia-ry, not dairy, where milk is made. | Diary, dairy (দুধের খামার) নয়।
29 | pictures | Pictures, I think. | Words would be easier for those who speak the language well. | ভাষা ভালো জানা ছাত্রদের জন্য শব্দ সহজ হতো।
30 | water | They could have a glass of water and walk about a bit. | "Walk about" becomes "move about". | "Walk about" হয়েছে "move about"।
`,
      ),
    ],
  ),
  listening(
    4,
    "Ice for Calcutta",
    "full-4/part-4",
    { L: ["Lecturer", "af_bella"] },
    `
N Part 4. You will hear part of a lecture about the trade in natural ice. First, you have some time to look at questions 31 to 40.
P 45
N Now listen carefully, and answer questions 31 to 40.
P 1.5
L Today I'd like to talk about a business that sounds like a joke. In the nineteenth century, people in America cut ice out of frozen lakes in winter, put it on ships, and sold it in some of the hottest places on earth. | আজ এমন এক ব্যবসার কথা বলব যা শুনতে ঠাট্টার মতো। উনিশ শতকে America-র মানুষ শীতে জমাট হ্রদ থেকে বরফ কেটে জাহাজে তুলত, আর বিক্রি করত পৃথিবীর সবচেয়ে গরম কিছু জায়গায়।
L The man behind it was Frederic Tudor of Boston. He came from a rich family, and the idea was born at a party, when his brother said that the ice in their drinks would be worth a fortune in the Caribbean. Everybody laughed except Frederic. In eighteen hundred and six he sent his first cargo to the island of Martinique. He had to buy a ship himself, because no captain wanted to carry ice. They were afraid that it would melt and sink the ship. | এর পেছনের মানুষ Boston-এর Frederic Tudor। ধনী পরিবারের ছেলে, আর ভাবনাটার জন্ম এক party-তে, যখন ভাই বলেন, তাঁদের পানীয়ের বরফ Caribbean-এ সোনার দামে বিকোবে। Frederic ছাড়া সবাই হেসেছিল। আঠারোশো ছয় সালে Martinique দ্বীপে প্রথম চালান পাঠান। নিজেকেই জাহাজ কিনতে হয়, কারণ কোনো captain বরফ নিতে চাননি। ভয় ছিল গলে জাহাজ ডুবিয়ে দেবে।
L Most of the ice arrived, but there was no building on the island where he could keep it. Within three weeks it was gone, and he'd lost a lot of money. In the following years he went to prison twice because of his debts. | বেশির ভাগ বরফ পৌঁছায়, কিন্তু দ্বীপে রাখার মতো কোনো building ছিল না। তিন সপ্তাহে সব শেষ, আর অনেক টাকা লোকসান। পরের বছরগুলোতে দেনার দায়ে দুবার জেলে যান।
L But he learned. He found out that the best material to pack ice in was sawdust, the fine powder that's left over when wood is cut. The sawmills of Maine gave it away for nothing. And he built special houses with double walls in every harbour. | কিন্তু তিনি শিখেছেন। বের করেন, বরফ মোড়ানোর সেরা জিনিস হলো করাতের গুঁড়া, কাঠ কাটার পর যে মিহি গুঁড়া পড়ে থাকে। Maine-এর করাতকলগুলো বিনা পয়সায় দিয়ে দিত। আর প্রতিটা বন্দরে দুই দেয়ালের বিশেষ ঘর বানান।
L He was also a clever salesman. People in hot countries had never had cold drinks, so they didn't miss them. Tudor gave ice to the owners of bars for a whole year without asking for a penny. After that, he wrote, a man who's drunk his drinks cold for a week can never be given them warm again. | বিক্রেতা হিসেবেও চতুর ছিলেন। গরম দেশের মানুষ কখনো ঠান্ডা পানীয় খায়নি, তাই অভাবও বোধ করত না। Tudor এক পয়সা না নিয়ে পুরো এক বছর bar-এর মালিকদের বরফ দেন। লেখেন, যে এক সপ্তাহ ঠান্ডা পানীয় খেয়েছে তাকে আর কখনো গরমটা খাওয়ানো যাবে না।
L His greatest adventure began in May eighteen thirty-three. A ship called the Tuscany left Boston with a hundred and eighty tons of ice for Calcutta, twenty-five thousand kilometres away. It had to cross the Equator twice, and it was on the way for four months. When it came up the river in September, about a hundred tons were left. The newspapers of Calcutta wrote that the whole city was in the streets. One man is said to have put his piece in the sun, and then asked for his money back. | সবচেয়ে বড় অভিযান শুরু আঠারোশো তেত্রিশের মে মাসে। Tuscany নামের এক জাহাজ একশো আশি টন বরফ নিয়ে Boston ছাড়ে, গন্তব্য Calcutta, পঁচিশ হাজার কিলোমিটার দূরে। দুবার বিষুবরেখা পার হতে হয়, পথে থাকে চার মাস। সেপ্টেম্বরে নদী বেয়ে উঠলে বাকি ছিল প্রায় একশো টন। Calcutta-র কাগজ লেখে, পুরো শহর রাস্তায়। কথিত আছে একজন নিজের টুকরাটা রোদে রাখেন, তারপর টাকা ফেরত চান।
L The British families in the city were so delighted that they collected money and built an ice house. For them it wasn't only a question of drinks. Doctors used the ice to bring down fevers. And the ships that had carried ice to India brought back cotton, spices and carpets, so nobody sailed empty. | শহরের ব্রিটিশ পরিবারগুলো এত খুশি যে চাঁদা তুলে একটা বরফঘর বানায়। তাদের কাছে ব্যাপারটা শুধু পানীয়ের ছিল না। ডাক্তাররা জ্বর নামাতে বরফ ব্যবহার করতেন। আর India-য় বরফ আনা জাহাজগুলো ফিরত তুলা, মসলা আর গালিচা নিয়ে, তাই কেউ খালি ফিরত না।
L By the eighteen fifties, ice was one of the largest exports of the United States, second only to cotton. At home it changed what people ate. Fresh fish and meat could travel by railway, and farmers could sell fruit in cities that were far away. | আঠারোশো পঞ্চাশের দশকে বরফ ছিল যুক্তরাষ্ট্রের সবচেয়ে বড় রপ্তানিগুলোর একটা, শুধু তুলার পরে। দেশে মানুষের খাবারও বদলে দেয়। টাটকা মাছ-মাংস রেলে যেতে পারত, আর কৃষকরা দূরের শহরে ফল বিক্রি করতে পারতেন।
L What ended the trade? Two things. Machines that could make ice became cheaper from the eighteen seventies on, and the first factory in Calcutta opened in eighteen seventy-eight. And the lakes near the big cities had become so dirty that people fell ill from natural ice. By nineteen thirty it was all over. The word survived a little longer. My grandfather called his refrigerator the icebox until the day he died. | ব্যবসা শেষ হলো কীসে? দুটো জিনিসে। বরফ বানানোর যন্ত্র আঠারোশো সত্তরের দশক থেকে সস্তা হতে থাকে, আর Calcutta-য় প্রথম কারখানা খোলে আঠারোশো আটাত্তরে। আর বড় শহরের কাছের হ্রদগুলো এত নোংরা হয়ে যায় যে প্রাকৃতিক বরফে মানুষ অসুস্থ হতো। উনিশশো ত্রিশের মধ্যে সব শেষ। শব্দটা আরেকটু টিকে ছিল। আমার দাদা শেষ দিন পর্যন্ত refrigerator-কে icebox বলতেন।
P 5
N That is the end of the recording. You now have a short time to check your answers.
P 30
`,
    [
      notes(
        "word",
        "The trade in natural ice",
        `
# The beginning
Tudor had the idea at a {31}
Captains thought that the ice would melt and {32} their ships
His first ice was lost because there was no {33} for it
He was in {34} twice
# How he succeeded
He packed the ice in {35}, which cost nothing
He let bars have ice free of charge for a {36}
# Calcutta, 1833
More than half of the ice arrived after four months
Doctors used it against {37}
# Later
In the 1850s America exported only more {38} than ice
Ice made it possible to send fresh food by {39}
The trade ended because of machines, and because many {40} were dirty
`,
        `
31 | party | the idea was born at a party | His brother made a joke about ice in drinks. | ভাই পানীয়ের বরফ নিয়ে ঠাট্টা করেছিলেন।
32 | sink | They were afraid that it would melt and sink the ship. | After would comes the plain form: melt and sink. | Would-এর পরে মূল রূপ: melt and sink।
33 | building | there was no building on the island where he could keep it | The ice itself had arrived. | বরফটা পৌঁছেছিল ঠিকই।
34 | prison | he went to prison twice because of his debts | Because he owed money. | দেনার কারণে।
35 | sawdust | the best material to pack ice in was sawdust | Saw-dust, one word. | Saw-dust, এক শব্দ।
36 | year | gave ice to the owners of bars for a whole year without asking for a penny | "Without asking for a penny" becomes "free of charge". | "Without asking for a penny" হয়েছে "free of charge"।
37 | fevers;fever | Doctors used the ice to bring down fevers. | To bring down a fever is to make it lower. | Bring down a fever মানে জ্বর কমানো।
38 | cotton | one of the largest exports of the United States, second only to cotton | Second only to cotton: cotton was first. | Second only to cotton মানে তুলা ছিল প্রথম।
39 | railway;rail;train | Fresh fish and meat could travel by railway | By railway, without the. | By railway, the ছাড়া।
40 | lakes | the lakes near the big cities had become so dirty | The natural ice came from lakes. | প্রাকৃতিক বরফ আসত হ্রদ থেকে।
`,
      ),
    ],
  ),
];
