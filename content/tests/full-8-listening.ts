import type { ListeningSection } from "@/features/tests/types";

import { flow, form, listening, mcq, notes, plan, table, two } from "./write";

/* Full Test 8, Listening. */

export const listening8: ListeningSection[] = [
  listening(
    1,
    "Food for a party",
    "full-8/part-1",
    { C: ["Caterer", "bf_isabella"], J: ["James", "bm_fable"] },
    `
N Part 1. You will hear a man called James ordering food for a party. First, you have some time to look at questions 1 to 5.
P 30
N Now listen carefully, and answer questions 1 to 5.
P 1.5
C Good afternoon, The Green Table. How can I help? | শুভ অপরাহ্ন, The Green Table। কীভাবে সাহায্য করতে পারি?
J Hello. A friend recommended you. I'm organising a party for a colleague who's leaving, and we need something to eat. | হ্যালো। এক বন্ধু আপনাদের কথা বলেছে। এক সহকর্মী চলে যাচ্ছেন, তাঁর জন্য party আয়োজন করছি, কিছু খাবার লাগবে।
C Lovely. When is it? | চমৎকার। কবে?
J On the twenty-first of March. It's a Thursday. | একুশে মার্চ। বৃহস্পতিবার।
C And how many people are you expecting? | কতজন আসবে মনে হয়?
J We've invited sixty, but some of them are always travelling. Let's say forty-five. | দাওয়াত দিয়েছি ষাটজনকে, কিন্তু কয়েকজন সবসময় বাইরে থাকে। ধরুন পঁয়তাল্লিশ।
C Forty-five. Fine. We've got three menus for parties. The first is called Garden. It's all cold: salads, bread and cheese. That's nine pounds for each person. | পঁয়তাল্লিশ। ঠিক আছে। Party-র জন্য তিনটা menu আছে। প্রথমটার নাম Garden। সব ঠান্ডা: salad, রুটি আর পনির। জনপ্রতি নয় পাউন্ড।
J In March? I think people would like something warm. | মার্চে? মনে হয় গরম কিছু হলে ভালো হতো।
C Then there's Market. That's two kinds of soup, and little pies, with meat or with mushrooms. It's twelve pounds fifty. We sell more of that than of all the others. | তাহলে Market। দুই রকম soup আর ছোট pie, মাংস বা mushroom-এর। বারো পাউন্ড পঞ্চাশ। বাকি সবের চেয়ে ওটাই বেশি বিক্রি হয়।
J That sounds right. What's the third? | ভালোই তো মনে হচ্ছে। তৃতীয়টা কী?
C Festival. It's a big curry, which we cook in your garden, in front of the guests. But you need a lot of space for that, and it costs eighteen pounds. | Festival। বড় একটা curry, আপনাদের বাগানে অতিথিদের সামনে রান্না করি। তবে অনেক জায়গা লাগে, আর দাম আঠারো পাউন্ড।
J We're on the fourth floor. I don't think that would be popular with the neighbours. No, let's take the soup and the pies. | আমরা চারতলায়। প্রতিবেশীদের পছন্দ হবে বলে মনে হয় না। না, soup আর pie-ই নিই।
N Before you hear the rest of the conversation, you have some time to look at questions 6 to 10.
P 30
N Now listen, and answer questions 6 to 10.
P 1.5
C Is there anything I should know about your guests? | অতিথিদের নিয়ে আমার কিছু জানার আছে?
J About a third of us don't eat meat. And one person can't have milk, so she always asks what's in the soup. | আমাদের তিন ভাগের এক ভাগ মাংস খায় না। আর একজন দুধ খেতে পারেন না, তাই সবসময় জিজ্ঞেস করেন soup-এ কী আছে।
C The tomato soup's made without milk. I'll put a label on it. Would you like a cake as well? We make a very good lemon cake. | টমেটোর soup দুধ ছাড়া। আমি একটা label লাগিয়ে দেব। সাথে কেক চান? আমাদের lemon cake খুব ভালো।
J Our director bakes one for everybody who leaves. We can't say no. But could you bring some fruit? | আমাদের পরিচালক বিদায়ী সবার জন্য একটা বানান। না বলা যায় না। তবে কিছু ফল আনতে পারবেন?
C Certainly. And what about plates and glasses? We can lend you everything except glasses. We've stopped doing that. Too many came back broken. | অবশ্যই। আর প্লেট, গ্লাস? গ্লাস ছাড়া সব ধার দিতে পারি। ওটা বন্ধ করে দিয়েছি। অনেক বেশি ভেঙে ফেরত আসত।
J That's all right. We've got plenty in the office. What time would you bring the food? The party starts at five. | সমস্যা নেই। অফিসে অনেক আছে। খাবার কখন আনবেন? Party শুরু পাঁচটায়।
C We'd come at four, so that everything's ready. Is there a lift? | চারটায় আসব, যাতে সব তৈরি থাকে। Lift আছে?
J Yes, but it's very slow, and you need a card for it. I'll meet you at the back entrance. The front door's always full of bicycles. | আছে, কিন্তু খুব ধীর, আর card লাগে। আমি পেছনের দরজায় থাকব। সামনের দরজা সবসময় সাইকেলে ভরা।
C The back entrance. I'll write that down. And afterwards, please don't wash anything. Just put it into our green boxes, and we'll pick them up on Friday morning. | পেছনের দরজা। লিখে নিচ্ছি। আর পরে কিছু ধোবেন না। শুধু আমাদের সবুজ বাক্সে রাখবেন, শুক্রবার সকালে নিয়ে যাব।
J That's the nicest thing anybody's said to me all week. How do I pay? | সারা সপ্তাহে এর চেয়ে ভালো কথা কেউ বলেনি। টাকা কীভাবে দেব?
C I'll send you a bill after the party. But I need to know the exact number of guests one week before. | Party-র পরে বিল পাঠাব। তবে এক সপ্তাহ আগে অতিথির সঠিক সংখ্যা জানাতে হবে।
J You'll have it. Thank you! | পেয়ে যাবেন। ধন্যবাদ!
P 5
N That is the end of Part 1. You now have a short time to check your answers.
P 30
`,
    [
      form(
        "wordOrNumber",
        "The Green Table: order",
        `
Date of the party | {1} March
Number of guests, about | {2}
`,
        `
1 | 21;21st;twenty-first | On the twenty-first of March. | It is a Thursday. | বৃহস্পতিবার।
2 | 45;forty-five | Let's say forty-five. | Sixty people are invited, but not all will come. | দাওয়াত ষাটজনকে, কিন্তু সবাই আসবে না।
`,
      ),
      table(
        "wordOrNumber",
        "Three menus",
        `
Menu | Food | Price per person | Remarks
Garden | salads, bread and {3} | £9 | everything is cold
Market | soup and small pies | £ {4} | James chooses this one
Festival | a {5}, cooked in front of the guests | £18 | needs a lot of space
`,
        `
3 | cheese | salads, bread and cheese | The whole menu is cold. | পুরো menu ঠান্ডা।
4 | 12.50 | It's twelve pounds fifty. | Twelve pounds and fifty pence: 12.50. | বারো পাউন্ড পঞ্চাশ pence: 12.50।
5 | curry | It's a big curry, which we cook in your garden | They cook it outside. | বাইরে রান্না করে।
`,
      ),
      notes(
        "word",
        "Notes for the day",
        `
The tomato soup has no {6} in it
Dessert: some {7}, because there is already a cake
The office has enough {8} of its own
Deliver at four o'clock, to the {9} entrance
Put the dirty plates into the green {10}
`,
        `
6 | milk | The tomato soup's made without milk. | One guest cannot have milk. | একজন অতিথি দুধ খেতে পারেন না।
7 | fruit | But could you bring some fruit? | The director bakes the cake. | কেক বানান পরিচালক।
8 | glasses | We can lend you everything except glasses. | They have got plenty in the office. | অফিসে অনেক আছে।
9 | back | I'll meet you at the back entrance. | The front door is full of bicycles. | সামনের দরজা সাইকেলে ভরা।
10 | boxes | Just put it into our green boxes | They must not wash anything. | কিছু ধুতে হবে না।
`,
      ),
    ],
  ),
  listening(
    2,
    "The new tram line",
    "full-8/part-2",
    { P3: ["Ms Lowe", "af_bella"] },
    `
N Part 2. You will hear a woman from the city council talking to residents about a new tram line. First, you have some time to look at questions 11 to 15.
P 35
N Now listen carefully, and answer questions 11 to 15.
P 1.5
P3 Good evening, and thank you for coming out in this rain. I'm Patricia Lowe, from the transport department. You've seen the holes in the road for two years now. Tonight I can finally tell you when they'll disappear. | শুভ সন্ধ্যা, এই বৃষ্টিতে আসার জন্য ধন্যবাদ। আমি Patricia Lowe, পরিবহন বিভাগ থেকে। দুই বছর ধরে রাস্তায় গর্ত দেখছেন। আজ রাতে অবশেষে বলতে পারি ওগুলো কবে যাবে।
P3 The line was supposed to open last autumn. Some newspapers wrote that we'd run out of money. That isn't true. What happened is that the workers found the wall of a medieval harbour, just under the road, and the law says that you can't simply dig it up. So we had to stop for seven months, and let the archaeologists do their work. | লাইনটা চালু হওয়ার কথা ছিল গত শরতে। কিছু কাগজ লিখেছে আমাদের টাকা ফুরিয়ে গেছে। সত্যি নয়। যা হয়েছে তা হলো, শ্রমিকরা রাস্তার ঠিক নিচে মধ্যযুগের এক বন্দরের দেয়াল পায়, আর আইন বলে ওটা খুঁড়ে তুলে ফেলা যায় না। তাই সাত মাস থেমে প্রত্নতাত্ত্বিকদের কাজ করতে দিতে হয়েছে।
P3 The first tram will now run on the second of June. And during that whole month you won't need a ticket. We want everybody to try it. From July a journey will cost one pound eighty, the same as the bus, and one ticket will be good for both. | প্রথম tram এখন চলবে দোসরা জুন। আর পুরো সেই মাস টিকিট লাগবে না। আমরা চাই সবাই চড়ে দেখুক। জুলাই থেকে এক যাত্রা এক পাউন্ড আশি, bus-এর সমান, আর এক টিকিটেই দুটো চলবে।
P3 I know that many of you are worried about the noise. I was, too. I live in Dock Street, and my bedroom looks out on the line. But last week we did a test at two in the morning, and I have to confess that I slept through it. A modern tram's quieter than a bus. What you will hear is the bell, because we have to use it where children cross the road. | জানি অনেকেই শব্দ নিয়ে চিন্তিত। আমিও ছিলাম। Dock Street-এ থাকি, শোবার ঘরের সামনেই লাইন। কিন্তু গত সপ্তাহে রাত দুটোয় একটা পরীক্ষা করি, আর স্বীকার করছি, আমি ঘুমিয়েই ছিলাম। আধুনিক tram bus-এর চেয়েও চুপচাপ। যা শুনবেন তা হলো ঘণ্টা, কারণ যেখানে বাচ্চারা রাস্তা পার হয় সেখানে বাজাতেই হয়।
P3 What about the shops? It's been a hard time for them, and the council has paid some of them for the customers they've lost. But let me show you a number from Linden, where they built a line five years ago. In the first year, the shops near the stops sold twenty per cent more than before. People who come by tram don't buy so much at once, but they come back more often. | দোকানগুলোর কী হবে? ওদের জন্য কঠিন সময় গেছে, হারানো ক্রেতার জন্য council কয়েকজনকে টাকাও দিয়েছে। তবে Linden-এর একটা সংখ্যা বলি, যেখানে পাঁচ বছর আগে লাইন হয়েছে। প্রথম বছরে stop-এর কাছের দোকানগুলো আগের চেয়ে বিশ শতাংশ বেশি বিক্রি করে। Tram-এ আসা মানুষ একবারে অত কেনে না, কিন্তু বারবার আসে।
P3 One more thing. If you have a bicycle, please cross the rails at a right angle, not along them. A narrow wheel falls straight in. We'll have a free course for cyclists every Sunday in May. My own son broke his arm on the old line in Kent Road, so please take this seriously. | আরেকটা কথা। সাইকেল থাকলে লাইন সোজাসুজি আড়াআড়ি পার হবেন, লাইন বরাবর নয়। সরু চাকা সোজা ভেতরে পড়ে যায়। মে মাসের প্রতি রবিবার সাইকেলচালকদের জন্য বিনামূল্যে একটা course থাকবে। Kent Road-এর পুরোনো লাইনে আমার নিজের ছেলের হাত ভেঙেছিল, তাই ব্যাপারটা গুরুত্ব দিয়ে নেবেন।
N Before you hear the rest of the talk, you have some time to look at the map and at questions 16 to 20.
P 35
N Now listen, and answer questions 16 to 20.
P 1.5
P3 Now have a look at the map. This is how Harbour Square will look when it's finished. The stop is in the middle, and the square itself is on the north side of it. Cars won't be allowed there any more. | এবার মানচিত্রটা দেখুন। শেষ হলে Harbour Square এমন দেখাবে। Stop মাঝখানে, আর চত্বরটা তার উত্তরে। ওখানে আর গাড়ি ঢুকতে দেওয়া হবে না।
P3 The bus stops move closer. At the moment you have to walk five minutes from one to the other. In future the buses will stop on the east side of the square, right next to the tram, so you can change without getting wet. | Bus stop কাছে চলে আসবে। এখন একটা থেকে আরেকটায় পাঁচ মিনিট হাঁটতে হয়। ভবিষ্যতে bus থামবে চত্বরের পূর্ব পাশে, tram-এর ঠিক পাশে, তাই না ভিজেই বদলানো যাবে।
P3 On the other side of the square, to the west, there'll be a place for bicycles. It has a roof, and room for two hundred of them. | চত্বরের অন্য পাশে, পশ্চিমে, সাইকেল রাখার জায়গা। ছাদ আছে, দুইশোটা ধরবে।
P3 Where will the cars go? There's a new car park, and it's outside the centre. You see the roundabout at the top? Turn right there, and go on to the end of the road. From the car park it's a walk of six minutes, and the first two hours are free. | গাড়ি কোথায় যাবে? নতুন একটা car park, কেন্দ্রের বাইরে। ওপরে roundabout দেখছেন? ওখানে ডানে ঘুরে রাস্তার শেষ পর্যন্ত যান। Car park থেকে ছয় মিনিটের হাঁটা, আর প্রথম দুই ঘণ্টা বিনামূল্যে।
P3 Many of you have asked about the old harbour wall. We're keeping it. Walk from the stop down the street towards the water, and you'll find it at the very end, behind glass, with lights. There's a small exhibition there as well. | অনেকেই পুরোনো বন্দরের দেয়ালের কথা জিজ্ঞেস করেছেন। ওটা রাখছি। Stop থেকে রাস্তা ধরে পানির দিকে হাঁটুন, একদম শেষে পাবেন, কাচের পেছনে, আলো দেওয়া। সাথে ছোট একটা প্রদর্শনীও।
P3 And finally, the information office. It was going to be in the square, but there's no room. So you'll find it on the corner opposite the stop, on the south side of the line, where the old bank used to be. It opens on Monday, and you can tell my colleagues everything you wanted to tell me tonight. | সবশেষে তথ্যকেন্দ্র। চত্বরেই হওয়ার কথা ছিল, কিন্তু জায়গা নেই। তাই পাবেন stop-এর উল্টো দিকের মোড়ে, লাইনের দক্ষিণে, যেখানে আগে পুরোনো ব্যাংক ছিল। সোমবার খুলবে, আর আজ রাতে আমাকে যা বলতে চেয়েছিলেন সব আমার সহকর্মীদের বলতে পারবেন।
P 5
N That is the end of Part 2. You now have a short time to check your answers.
P 30
`,
    [
      mcq(`
11 Why is the tram line late? / There was not enough money. / Something old was found under the road. / The workers made a mistake. | B | the workers found the wall of a medieval harbour | The newspapers were wrong about the money. | টাকা নিয়ে খবরের কাগজ ভুল লিখেছিল।
12 What will be special about June? / Travelling by tram will be free. / There will be fewer buses. / Tickets will cost £1.80. | A | And during that whole month you won't need a ticket. | The price of £1.80 begins in July. | ১.৮০ পাউন্ড শুরু জুলাই থেকে।
13 What does Ms Lowe say about the noise? / The trams will not run at night. / The tests are not finished yet. / A tram did not wake her up. | C | I have to confess that I slept through it | To sleep through something is not to wake up. | Sleep through মানে ঘুম না ভাঙা।
14 What happened to the shops in Linden? / They were paid by the council. / They had more sales after the line was built. / Their customers bought more on each visit. | B | the shops near the stops sold twenty per cent more than before | Customers buy less at once, but come more often. | ক্রেতারা একবারে কম কেনে, কিন্তু বেশি আসে।
15 What can cyclists do in May? / use the trams without paying / ride along the old line / learn how to cross the rails safely | C | We'll have a free course for cyclists every Sunday in May. | A narrow wheel may fall between the rails. | সরু চাকা লাইনের ফাঁকে পড়তে পারে।
`),
      plan(
        "harbour-tram",
        "H",
        `
16 bus stops | B | In future the buses will stop on the east side of the square | On the east side, on the right of the square. | পূর্ব পাশে, চত্বরের ডানে।
17 place for bicycles | A | On the other side of the square, to the west | Opposite the buses. | Bus-এর উল্টো পাশে।
18 car park | E | Turn right there, and go on to the end of the road. | At the roundabout to the right, as far as the corner of the map. | Roundabout থেকে ডানে, মানচিত্রের কোণ পর্যন্ত।
19 old harbour wall | G | Walk from the stop down the street towards the water | At the very end of the street. | রাস্তার একদম শেষে।
20 information office | F | So you'll find it on the corner opposite the stop, on the south side of the line | H is south of the line too, but not opposite the stop. | H-ও লাইনের দক্ষিণে, কিন্তু stop-এর উল্টো দিকে নয়।
`,
      ),
    ],
  ),
  listening(
    3,
    "A playground with some danger in it",
    "full-8/part-3",
    { M: ["Maya", "bf_emma"], R: ["Robert", "am_puck"] },
    `
N Part 3. You will hear two design students, Maya and Robert, discussing their plan for a playground. First, you have some time to look at questions 21 to 24.
P 35
N Now listen carefully, and answer questions 21 to 24.
P 1.5
M Robert, have you looked at the pictures I sent you, from the playground in Copenhagen? | Robert, Copenhagen-এর খেলার মাঠের যে ছবিগুলো পাঠিয়েছিলাম, দেখেছ?
R I have. It looked like a building site. Old tyres, planks, a boy with a hammer. I thought you'd sent me the wrong file. | দেখেছি। মনে হচ্ছিল নির্মাণকাজের জায়গা। পুরোনো টায়ার, তক্তা, হাতুড়ি হাতে এক ছেলে। ভেবেছি ভুল file পাঠিয়েছ।
M That's what I love about it. The idea goes back to the nineteen forties. An architect there noticed that children didn't play in the playgrounds he'd built. They played in the ruins, and on rubbish heaps. So he gave them one. | ওটাই তো আমার ভালো লাগে। ভাবনাটা উনিশশো চল্লিশের দশকের। সেখানকার এক স্থপতি খেয়াল করেন, তাঁর বানানো মাঠে বাচ্চারা খেলে না। খেলে ধ্বংসস্তূপে আর আবর্জনার স্তূপে। তাই ওদের তেমনই একটা দিলেন।
R I can see the charm. But we have to present this to a town council. They'll ask about one thing only, and that's accidents. | আকর্ষণটা বুঝি। কিন্তু এটা শহর council-এর সামনে তুলতে হবে। ওরা শুধু একটা জিনিস জিজ্ঞেস করবে, দুর্ঘটনা।
M And we've got an answer. I found a study that compared the two kinds of playground. There were more scratches in the wild one, but not more broken bones. Children are careful when they can see that something's dangerous. It's the places that look safe where they stop thinking. | আর আমাদের কাছে উত্তর আছে। একটা গবেষণা পেয়েছি যেখানে দুই রকম মাঠের তুলনা করা হয়েছে। বুনো মাঠে আঁচড় বেশি, কিন্তু হাড় ভাঙা বেশি নয়। বিপদ চোখে দেখলে বাচ্চারা সাবধান থাকে। যেসব জায়গা নিরাপদ দেখায় সেখানেই ভাবা বন্ধ করে।
R That's interesting. That should be our first slide. | মজার তো। ওটাই আমাদের প্রথম slide হওয়া উচিত।
M What did the children say, by the way? You went to the school on Tuesday. | বাচ্চারা কী বলল? মঙ্গলবার তো স্কুলে গিয়েছিলে।
R I asked them to draw the best place they know. I expected slides and swings, or perhaps computers. Nearly all of them drew somewhere to hide. Under a bush, behind a shed, in a cardboard box. They want a place where no adult can see them. | বলেছিলাম তোমাদের জানা সবচেয়ে ভালো জায়গাটা আঁকো। ভেবেছিলাম slide, দোলনা, হয়তো computer। প্রায় সবাই এঁকেছে লুকোনোর জায়গা। ঝোপের নিচে, চালাঘরের পেছনে, কাগজের বাক্সে। এমন জায়গা চায় যেখানে বড়রা দেখতে পায় না।
M And the parents want to see them all the time. | আর বাবা-মায়েরা চান সারাক্ষণ দেখতে।
R There's our problem. So I thought of a low hill in the middle, with bushes on it. From the benches one can see that they're there, but not what they're doing. | ওটাই আমাদের সমস্যা। তাই ভেবেছি মাঝখানে একটা নিচু ঢিবি, ওপরে ঝোপ। বেঞ্চ থেকে দেখা যায় ওরা আছে, কিন্তু কী করছে তা নয়।
M Robert, that's brilliant. | Robert, দুর্দান্ত।
N Now you have some time to look at questions 25 and 26.
P 20
N Now listen, and answer questions 25 and 26.
P 1.5
M What can we leave out? The budget's very small. | কী বাদ দেওয়া যায়? বাজেট খুব কম।
R The rubber floor. It costs more than everything else together, and sand does the same job. | রবারের মেঝে। বাকি সবের চেয়ে দাম বেশি, আর বালিতে একই কাজ হয়।
M Agreed. And I don't think we need a fence. There's no road nearby. | একমত। আর বেড়াও বোধহয় লাগবে না। কাছে কোনো রাস্তা নেই।
R There isn't, but there are dogs. I'd keep the fence. What about the lamps? If it's lit at night, we'll get teenagers with loud music until two in the morning. | রাস্তা নেই, কিন্তু কুকুর আছে। বেড়াটা রাখব। বাতিগুলো? রাতে আলো থাকলে রাত দুটো পর্যন্ত জোরে গান বাজানো কিশোর পাব।
M Fine, no lamps. And the water? I know it's expensive, but water and sand together, that's what they'll remember when they're fifty. | ঠিক আছে, বাতি নয়। আর পানি? জানি দামি, কিন্তু পানি আর বালি একসাথে, পঞ্চাশ বছর বয়সেও এটাই মনে থাকবে।
R Then the water stays. I'll find the money somewhere. | তাহলে পানি থাকছে। টাকা কোথাও থেকে জোগাড় করব।
N Before you hear the rest of the discussion, you have some time to look at questions 27 to 30.
P 25
N Now listen, and answer questions 27 to 30.
P 1.5
M Let's go through the next steps, then. First we need a model. | তাহলে পরের ধাপগুলো দেখি। আগে একটা model লাগবে।
R I can build one out of cardboard by Friday. And we take it back to the same class, and watch what they do with it. They'll move everything, I'm sure. | শুক্রবারের মধ্যে কাগজের বোর্ড দিয়ে বানাতে পারি। ওটা একই ক্লাসে নিয়ে গিয়ে দেখি ওরা কী করে। সব সরিয়ে ফেলবে, নিশ্চিত।
M That's the point. We take photographs of whatever they come up with. Then we draw the final plan. | সেটাই তো চাই। যা-ই বানায় তার ছবি তুলব। তারপর চূড়ান্ত নকশা আঁকব।
R Before we show it to the council, I'd like an engineer to check the hill. If it's too steep, the rain will wash it away. | Council-কে দেখানোর আগে চাই একজন engineer ঢিবিটা দেখুন। বেশি খাড়া হলে বৃষ্টিতে ধুয়ে যাবে।
M My uncle could do that. He won't ask for anything. Then the council meets on the ninth. And if they say yes? | আমার চাচা পারবেন। কিছু নেবেন না। তারপর council বসবে নয় তারিখে। আর যদি হ্যাঁ বলে?
R Then I suggest that the parents help us to build it. Not because it's cheaper, though it is. If you've planted a bush yourself, you don't let anybody pull it out. | তাহলে আমার প্রস্তাব, বাবা-মায়েরা আমাদের সাথে বানাবেন। সস্তা বলে নয়, যদিও সস্তা। নিজে একটা ঝোপ লাগালে কাউকে তা উপড়াতে দেবেন না।
M I like the way you think, Robert. | তোমার ভাবার ধরনটা ভালো লাগে, Robert।
P 5
N That is the end of Part 3. You now have a short time to check your answers.
P 30
`,
    [
      mcq(`
21 What was Robert's first reaction to the pictures? / He found them beautiful. / He thought that there had been a mistake. / He wanted to visit the place. | B | I thought you'd sent me the wrong file. | The playground looked like a building site. | মাঠটা দেখতে নির্মাণকাজের জায়গার মতো।
22 What gave the architect his idea? / He saw where children really liked to play. / He had no money for a normal playground. / Parents complained about his work. | A | They played in the ruins, and on rubbish heaps. | The children did not use the playgrounds he had built. | তাঁর বানানো মাঠ বাচ্চারা ব্যবহার করত না।
23 What did the study find out about wild playgrounds? / There were fewer accidents of every kind. / Children soon got bored there. / Serious accidents were not more common. | C | There were more scratches in the wild one, but not more broken bones. | Scratches are small, broken bones are serious. | আঁচড় ছোট ব্যাপার, হাড় ভাঙা গুরুতর।
24 What did most of the children draw? / a place for sports / a place where they cannot be seen / a place with computers | B | Nearly all of them drew somewhere to hide. | They want to be where no adult can see them. | এমন জায়গা চায় যেখানে বড়রা দেখতে পায় না।
`),
      two(
        "Which TWO things will NOT be part of the playground?",
        `
a fence
lights
sand
a floor of rubber
water
`,
        `
25 | B | Fine, no lamps. | Lamps are lights. | Lamps মানে lights।
26 | D | It costs more than everything else together, and sand does the same job. | Sand will be used instead of rubber. | রবারের বদলে বালি।
`,
      ),
      flow(
        "word",
        "The next steps",
        `
Robert makes a model of {27}
The children change it, and the students take {28}
Maya and Robert draw the final plan
An {29} looks at the hill
The plan is shown to the council
If it is accepted, the {30} help to build the playground
`,
        `
27 | cardboard | I can build one out of cardboard by Friday. | Card-board, one word. | Card-board, এক শব্দ।
28 | photographs;photos;pictures | We take photographs of whatever they come up with. | Plural, because they take several. | কয়েকটা তোলে, তাই বহুবচন।
29 | engineer | I'd like an engineer to check the hill | If the hill is too steep, the rain will wash it away. | ঢিবি বেশি খাড়া হলে বৃষ্টিতে ধুয়ে যাবে।
30 | parents | Then I suggest that the parents help us to build it. | People take care of what they have planted themselves. | নিজের হাতে লাগানো জিনিস মানুষ আগলে রাখে।
`,
      ),
    ],
  ),
  listening(
    4,
    "Drinking the clouds",
    "full-8/part-4",
    { L: ["Lecturer", "am_michael"] },
    `
N Part 4. You will hear part of a lecture about collecting water from fog. First, you have some time to look at questions 31 to 40.
P 45
N Now listen carefully, and answer questions 31 to 40.
P 1.5
L Good morning. Last week we talked about wells. Today we turn to a source of water that you can see but not touch, and that's fog. | সুপ্রভাত। গত সপ্তাহে কুয়া নিয়ে কথা বলেছি। আজ পানির এমন এক উৎস যা দেখা যায় কিন্তু ছোঁয়া যায় না, আর তা হলো কুয়াশা।
L There are places on earth where it hardly ever rains, and where a thick fog comes in from the sea almost every morning. The Atacama Desert in Chile is one of them. Some weather stations there have recorded no rain for years. Yet there are plants. And if you look closely, you see that the water runs down their leaves. | পৃথিবীতে এমন জায়গা আছে যেখানে বৃষ্টি প্রায় হয়ই না, অথচ প্রায় প্রতিদিন সকালে সাগর থেকে ঘন কুয়াশা আসে। Chile-র Atacama মরুভূমি তার একটা। ওখানকার কিছু আবহাওয়া কেন্দ্রে বহু বছর কোনো বৃষ্টি ধরা পড়েনি। তবু গাছ আছে। আর কাছ থেকে তাকালে দেখবেন, পাতা বেয়ে পানি নামছে।
L People have known this for a long time. On El Hierro, one of the Canary Islands, there was a famous tree that gave the whole village water. Travellers wrote about it with wonder. It stood on a slope where the clouds passed through its branches, and the people had dug pools under it. A storm destroyed the tree in sixteen ten, but the islanders have planted a new one in the same place. | মানুষ এটা বহুদিন ধরে জানে। Canary দ্বীপপুঞ্জের El Hierro-তে একটা বিখ্যাত গাছ পুরো গ্রামকে পানি দিত। পর্যটকরা বিস্ময় নিয়ে লিখে গেছেন। গাছটা ছিল এমন ঢালে যেখানে মেঘ ডালপালার ভেতর দিয়ে যেত, আর মানুষ নিচে চৌবাচ্চা খুঁড়েছিল। ষোলোশো দশে এক ঝড়ে গাছটা শেষ হয়, তবে দ্বীপের মানুষ একই জায়গায় নতুন একটা লাগিয়েছে।
L A modern fog collector does just what the tree did. It looks like a very large volleyball net between two posts. The wind pushes the fog through it. The tiny drops catch on the threads, join together, and when they're heavy enough, they fall into a pipe below. There's no engine, and it needs no electricity at all. One square metre gives about five litres on a good day. | আধুনিক কুয়াশা-সংগ্রাহক ঠিক গাছটার কাজই করে। দেখতে দুই খুঁটির মাঝে বিশাল volleyball net-এর মতো। বাতাস কুয়াশাকে এর ভেতর দিয়ে ঠেলে দেয়। ক্ষুদ্র ফোঁটাগুলো সুতোয় আটকায়, একসাথে মেশে, আর যথেষ্ট ভারী হলে নিচের নলে পড়ে। কোনো ইঞ্জিন নেই, বিদ্যুৎ একদম লাগে না। ভালো দিনে এক বর্গমিটারে পাঁচ লিটারের মতো হয়।
L The first large project was in a fishing village in the north of Chile, called Chungungo. Until nineteen ninety-two all its water came by lorry. Then scientists put up nets on the mountain above it, in the end almost a hundred of them, and for the first time people had water from a tap. They began to grow vegetables. The population doubled. | প্রথম বড় প্রকল্পটা ছিল উত্তর Chile-র Chungungo নামের এক জেলেগ্রামে। উনিশশো বিরানব্বই পর্যন্ত সব পানি আসত লরিতে। তারপর বিজ্ঞানীরা ওপরের পাহাড়ে net বসান, শেষে প্রায় একশোটা, আর প্রথমবার মানুষ কল থেকে পানি পায়। সবজি চাষ শুরু করে। জনসংখ্যা দ্বিগুণ হয়।
L It's a wonderful story, and it used to end there. But ten years later most of the nets were gone. Why? The wind had torn them, as the wind always does, and nobody felt responsible for the repairs. Some families thought of fog as poor people's water. They wanted a pipe from the town, as other villages had. So the lorry came back. The engineers had understood the fog, but they hadn't understood the village. | চমৎকার গল্প, আর আগে এখানেই শেষ হতো। কিন্তু দশ বছর পরে বেশির ভাগ net আর নেই। কেন? বাতাসে ছিঁড়ে গেছে, বাতাস যা সবসময় করে, আর সারানোর দায় কেউ নিজের মনে করেনি। কিছু পরিবার কুয়াশাকে ভাবত গরিবের পানি। তারা চাইত শহর থেকে নল, অন্য গ্রামের যেমন আছে। তাই লরি ফিরে আসে। Engineer-রা কুয়াশা বুঝেছিলেন, গ্রামটা বোঝেননি।
L Others have learned from that. In the mountains of southern Morocco, the women used to spend more than three hours a day fetching water from wells. A local organisation has put up nets there, with a new design that lets the net move a little, so it doesn't tear. It holds on with pieces of rubber. And before the first one was built, they spent years talking to the families. The women now look after the system themselves, and they get a message on their telephones if something's wrong. They use the time they've won for learning to read, and some of them sell oil. | অন্যরা তা থেকে শিখেছে। দক্ষিণ Morocco-র পাহাড়ে নারীরা কুয়া থেকে পানি আনতে দিনে তিন ঘণ্টার বেশি খরচ করতেন। স্থানীয় এক সংগঠন সেখানে net বসিয়েছে, নতুন নকশায়, যাতে net একটু নড়তে পারে, তাই ছেঁড়ে না। রবারের টুকরা দিয়ে আটকানো। আর প্রথমটা বানানোর আগে কয়েক বছর পরিবারগুলোর সাথে কথা বলেছে। নারীরা এখন নিজেরাই ব্যবস্থাটা দেখাশোনা করেন, আর কিছু গোলমাল হলে phone-এ বার্তা পান। বেঁচে যাওয়া সময়ে পড়তে শেখেন, কেউ কেউ তেল বেচেন।
L Will fog solve the water problems of the world? No. It only works where three things come together: fog, wind and mountains. In a flat country you can forget it. And you need something to store the water in for the months without fog. But for a few hundred villages it may be the best answer there is. | কুয়াশা কি পৃথিবীর পানির সমস্যা মেটাবে? না। শুধু সেখানেই চলে যেখানে তিনটা জিনিস মেলে: কুয়াশা, বাতাস আর পাহাড়। সমতল দেশে ভুলে যান। আর কুয়াশাহীন মাসগুলোর জন্য পানি জমানোর কিছু লাগে। তবে কয়েকশো গ্রামের জন্য এটাই হয়তো সবচেয়ে ভালো উত্তর।
P 5
N That is the end of the recording. You now have a short time to check your answers.
P 30
`,
    [
      notes(
        "word",
        "Water from fog",
        `
# In nature
In the Atacama Desert, water runs down the {31} of plants
On El Hierro, one {32} gave water to a whole village until 1610
# How a collector works
It looks like a large sports net
Drops join on the threads and fall into a {33}
It does not need any {34}
# Chungungo, Chile
Before 1992, water was brought by {35}
Later the nets were destroyed by the {36}, and nobody repaired them
Some families believed that this was water for {37} people
# Morocco
The nets are held by {38}, so that they can move
Before building, the organisation talked to the {39} for years
# Limits
Fog collectors are of no use where the land is {40}
`,
        `
31 | leaves | the water runs down their leaves | One leaf, many leaves. | একটা leaf, অনেক leaves।
32 | tree | there was a famous tree that gave the whole village water | A storm destroyed it in 1610. | ১৬১০-এর ঝড়ে শেষ হয়।
33 | pipe | they fall into a pipe below | When they are heavy enough. | যথেষ্ট ভারী হলে।
34 | electricity;engine | There's no engine, and it needs no electricity at all. | The wind does all the work. | সব কাজ করে বাতাস।
35 | lorry;truck | all its water came by lorry | By lorry, without an article. Truck is the American word. | By lorry, article ছাড়া। Truck হলো American শব্দ।
36 | wind | The wind had torn them, as the wind always does | Wind was the first reason. Tear, tore, torn. | প্রথম কারণ বাতাস। রূপগুলো: tear, tore, torn।
37 | poor | Some families thought of fog as poor people's water. | They wanted a pipe like other villages. | অন্য গ্রামের মতো নল চাইত।
38 | rubber | It holds on with pieces of rubber. | The net moves a little and does not tear. | Net একটু নড়ে, ছেঁড়ে না।
39 | families;women | they spent years talking to the families | They had learned from the mistake in Chile. | Chile-র ভুল থেকে শিখেছিল।
40 | flat | In a flat country you can forget it. | It only works where there are mountains. | শুধু পাহাড় থাকলেই চলে।
`,
      ),
    ],
  ),
];
