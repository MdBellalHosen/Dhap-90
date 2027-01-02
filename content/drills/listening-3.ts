import type { Test } from "@/features/tests/types";

import { drill, flow, form, listening, matching, mcq, notes, plan, sentences, summary, table, two } from "../tests/write";

/* A second and a third set for the kinds of question in Listening, a step harder than the first ones. */

export const listeningDrills3: Test[] = [
  drill(
    "drill-notes-2",
    ["The umbrella", "ছাতার কথা"],
    listening(
      1,
      "The umbrella",
      "drills/notes-2",
      { L: ["Lecturer", "bm_fable"] },
      `
N You will hear part of a talk about the history of the umbrella. Look at questions 1 to 6.
P 20
L For most of its history the umbrella had nothing to do with rain. In Egypt and in India, servants held one over a ruler as protection from the sun, and only important people were allowed to use it. | ইতিহাসের বেশির ভাগ সময় ছাতার সাথে বৃষ্টির কোনো সম্পর্ক ছিল না। মিশর আর ভারতে শাসকের মাথার ওপর রোদ থেকে বাঁচাতে ভৃত্যরা ছাতা ধরত, আর শুধু গণ্যমান্যরাই তা ব্যবহার করতে পারতেন।
L It was the Chinese who first made umbrellas that kept water out. Theirs were of paper, and to stop the paper from getting wet they covered it with a layer of wax. | পানি আটকায় এমন ছাতা প্রথম বানায় চীনারা। সেগুলো ছিল কাগজের, আর কাগজ যেন না ভেজে তাই তার ওপর মোমের একটা স্তর দিত।
L In London, in the seventeen fifties, a traveller called Jonas Hanway carried an umbrella every day for years. People laughed at him in the street. The ones who were really angry, though, were the coach drivers. Rain was good for their business, you see, and they didn't want anyone to stay dry without them. | ১৭৫০-এর দশকে London-এ Jonas Hanway নামের একজন ভ্রমণকারী বছরের পর বছর রোজ ছাতা নিয়ে বেরোতেন। রাস্তায় লোকে তাঁকে নিয়ে হাসত। তবে সত্যিই রেগে যেত ঘোড়ার গাড়ির চালকেরা। বৃষ্টি মানেই তাদের ব্যবসা ভালো, তাই তাদের ছাড়া কেউ শুকনো থাকুক তা তারা চাইত না।
L Early umbrellas were heavy, because the frame was made of whalebone. That changed in eighteen fifty-two, when Samuel Fox began to make frames from thin pieces of steel. An umbrella could now be light, and it was soon cheap as well. | শুরুর ছাতা ছিল ভারী, কারণ কাঠামোটা হতো তিমির হাড়ের। ১৮৫২ সালে তা বদলায়, যখন Samuel Fox ইস্পাতের সরু টুকরো দিয়ে কাঠামো বানাতে শুরু করেন। ছাতা তখন হালকা হলো, আর অল্প দিনেই সস্তাও।
L The last big step came from a man who walked with a stick. Hans Haupt, in Berlin, couldn't easily hold a stick and a long umbrella at once. So in the nineteen twenties he designed one that folded up small enough to go into his pocket. | শেষ বড় ধাপটা আসে এমন একজনের কাছ থেকে যিনি লাঠি নিয়ে হাঁটতেন। Berlin-এর Hans Haupt একসাথে লাঠি আর লম্বা ছাতা ধরতে পারতেন না। তাই ১৯২০-এর দশকে তিনি এমন ছাতা বানান যা ভাঁজ করে পকেটে রাখা যায়।
P 10
`,
      [
        notes(
          "word",
          "The umbrella",
          `
# Early history
In Egypt and India, used against the {1}
Chinese umbrellas: paper covered with {2}
# In London
Jonas Hanway was disliked most of all by {3} drivers
# Later changes
First frames were heavy; from 1852 they were made of {4}
New umbrellas were light and also {5}
In Berlin, one was designed to fit into a {6}
`,
          `
1 | sun | as protection from the sun | The talk says at once that it had nothing to do with rain. | শুরুতেই বলা হয়েছে বৃষ্টির সাথে সম্পর্ক ছিল না। "Protection from" মানে notes-এর "against"।
2 | wax | they covered it with a layer of wax | The wax kept the paper dry. | মোমের স্তরটাই কাগজকে শুকনো রাখত।
3 | coach | The ones who were really angry, though, were the coach drivers. | People in the street only laughed. The word "though" brings the real answer. | রাস্তার লোকে শুধু হাসত। "Though" শব্দের সাথেই আসল উত্তরটা আসে।
4 | steel | make frames from thin pieces of steel | Whalebone is the old material. | তিমির হাড় ছিল আগের জিনিস, নতুনটা ইস্পাত।
5 | cheap | it was soon cheap as well | "As well" answers the word "also" in the notes. | Notes-এর "also" হলো কথার "as well"।
6 | pocket | small enough to go into his pocket | "Go into" becomes "fit into". | "Go into" এখানে "fit into"।
`,
        ),
      ],
    ),
  ),

  drill(
    "drill-notes-3",
    ["Why chillies are hot", "মরিচ কেন ঝাল"],
    listening(
      1,
      "Why chillies are hot",
      "drills/notes-3",
      { L: ["Lecturer", "bf_emma"] },
      `
N You will hear part of a lecture about chillies. Look at questions 1 to 7.
P 25
L Good morning. Today I'd like to ask a simple question. Why would a plant want to hurt the animal that eats it? | সুপ্রভাত। আজ একটা সহজ প্রশ্ন করি। যে প্রাণী তাকে খায়, একটা গাছ তাকে কষ্ট দিতে চাইবে কেন?
L The heat in a chilli comes from a chemical called capsaicin. It doesn't burn you at all. It simply switches on the same nerves that react to real heat, so what the brain receives is a false message of pain. | মরিচের ঝাল আসে capsaicin নামের একটা রাসায়নিক থেকে। এটা আসলে পোড়ায় না। সত্যিকারের তাপে যে স্নায়ু সাড়া দেয়, এটা শুধু সেগুলোকেই চালু করে দেয়, তাই মস্তিষ্ক পায় ব্যথার একটা মিথ্যা খবর।
L Now, not every animal has nerves of this kind. Mice and squirrels do, and after one bite they leave the fruit alone. Birds don't. A bird can eat the hottest chilli in the garden and feel nothing. | সব প্রাণীর এমন স্নায়ু নেই। ইঁদুর আর কাঠবিড়ালির আছে, তাই এক কামড়ের পর তারা ফলটা আর ছোঁয় না। পাখির নেই। বাগানের সবচেয়ে ঝাল মরিচ খেয়েও পাখি কিছুই টের পায় না।
L And that suits the plant very well. Small mammals have teeth, and they crush the seeds. Birds swallow them whole, and drop them again a long way off, ready to grow. So the chemical keeps the wrong customers out, and lets the right ones in. | আর গাছের জন্য এটা দারুণ। ছোট স্তন্যপায়ীর দাঁত আছে, তারা বীজ পিষে ফেলে। পাখি বীজ আস্ত গিলে ফেলে, আর অনেক দূরে গিয়ে ফেলে, যা গজানোর জন্য তৈরি। অর্থাৎ রাসায়নিকটা ভুল খদ্দেরকে আটকায়, ঠিক খদ্দেরকে ঢুকতে দেয়।
L Mammals aren't the only enemy, however. Scientists working in Bolivia found that in some places nearly all the wild chillies were hot, and in others many were mild. The hot ones grew where the air was damp. Damp air brings a fungus that destroys the seeds, and the chemical slows that fungus down. | তবে স্তন্যপায়ীই একমাত্র শত্রু নয়। Bolivia-তে কাজ করা বিজ্ঞানীরা দেখেন, কোথাও প্রায় সব বুনো মরিচই ঝাল, আবার কোথাও অনেকগুলো ঝাল নয়। ঝালগুলো জন্মাত যেখানে বাতাস ভেজা। ভেজা বাতাসে এক ধরনের ছত্রাক হয় যা বীজ নষ্ট করে, আর রাসায়নিকটা সেই ছত্রাককে ধীর করে দেয়।
L As for us, we're the one mammal that has learned to enjoy the pain. Chillies left the Americas only about five hundred years ago, and it was traders from Portugal who carried them to Asia. | আর আমরা হলাম সেই একমাত্র স্তন্যপায়ী যে ব্যথাটা উপভোগ করতে শিখেছে। মরিচ আমেরিকা ছেড়েছে মাত্র পাঁচশো বছর আগে, আর এশিয়ায় তা নিয়ে আসে Portugal-এর বণিকেরা।
L One last piece of advice. If your mouth is on fire, don't reach for water. Capsaicin doesn't mix with water, so you only spread it around. Drink some milk. | শেষ একটা পরামর্শ। মুখে আগুন লাগলে পানি খাবেন না। Capsaicin পানিতে মেশে না, তাই শুধু ছড়িয়ে পড়ে। একটু দুধ খান।
P 10
`,
      [
        notes(
          "word",
          "Why chillies are hot",
          `
# The chemical
Capsaicin acts on the {1} that react to heat
The brain receives a message that is {2}
# Animals
Small mammals have {3}, which crush the seeds
Birds carry the seeds away whole
# Wild plants in Bolivia
Hot chillies were found where the air was {4}
The chemical slows a {5} that destroys seeds
# People
Chillies were brought to Asia by {6} from Portugal
To stop the pain, drink {7}
`,
          `
1 | nerves | It simply switches on the same nerves that react to real heat | "Switches on" becomes "acts on". | "Switches on" এখানে "acts on"।
2 | false | what the brain receives is a false message of pain | The gap needs an adjective that describes the message. | ফাঁকে একটা adjective লাগবে যা খবরটাকে বোঝায়।
3 | teeth | Small mammals have teeth, and they crush the seeds. | The plural is teeth, not tooth. | Plural হলো teeth, tooth নয়।
4 | damp | The hot ones grew where the air was damp. | "Found" replaces "grew". | "Grew" এর জায়গায় notes-এ "found"।
5 | fungus | Damp air brings a fungus that destroys the seeds | Write the word as you hear it: fungus. | যেমন শোনেন তেমনই লিখুন: fungus।
6 | traders | it was traders from Portugal who carried them to Asia | The sentence is turned round, but the people are the same. | বাক্যটা ঘুরিয়ে বলা, কিন্তু মানুষগুলো একই।
7 | milk | Drink some milk. | Water is mentioned first, and it is the wrong answer. | আগে পানির কথা আসে, সেটাই ভুল উত্তর।
`,
        ),
      ],
    ),
  ),

  drill(
    "drill-form-2",
    ["Renting a storage room", "জিনিস রাখার ঘর ভাড়া"],
    listening(
      1,
      "Renting a storage room",
      "drills/form-2",
      { M: ["Clerk", "am_michael"], W: ["Customer", "bf_isabella"] },
      `
N You will hear a woman asking about a room to store her things in. Look at questions 1 to 7.
P 25
M Keepsafe Storage, good afternoon. | Keepsafe Storage, শুভ অপরাহ্ণ।
W Hello. I'm moving abroad for a while, and I need somewhere to leave my furniture. | হ্যালো। আমি কিছুদিনের জন্য বিদেশে যাচ্ছি, আসবাব রাখার একটা জায়গা দরকার।
M No problem. Can I take your name? | সমস্যা নেই। আপনার নামটা বলবেন?
W It's Nadia Whitlock. That's W, H, I, T, L, O, C, K. | Nadia Whitlock। বানান W, H, I, T, L, O, C, K।
M And your postcode? | আর postcode?
W It's B S six, four T J. Sorry, that's my old one. It's B S three, nine T J now. | B S six, four T J। দুঃখিত, ওটা আগেরটা। এখন B S three, nine T J।
M B S three, nine T J. Thank you. And what are you going to store? | B S three, nine T J। ধন্যবাদ। কী কী রাখবেন?
W Mostly furniture. A bed, a table, some chairs. Oh, and my piano. Is that all right? | বেশির ভাগই আসবাব। একটা খাট, একটা টেবিল, কয়েকটা চেয়ার। ও, আর আমার piano। তাতে অসুবিধা নেই তো?
M It is, as long as the room is heated. We have those on the ground floor. The smallest is five square metres, but with a piano I'd say you need eight. | না, যদি ঘরটা গরম রাখা হয়। সেগুলো নিচতলায়। সবচেয়ে ছোটটা পাঁচ বর্গমিটার, কিন্তু piano থাকলে আট লাগবে বলব।
W Let's do that, then. How much is it? | তাহলে ওটাই নিই। কত?
M Normally that size is ninety-five pounds a month. If you stay for six months or more, it goes down to eighty-two. | সাধারণত ওই মাপের ঘর মাসে পঁচানব্বই pound। ছয় মাস বা বেশি রাখলে কমে বিরাশি হয়।
W I'll be away for a whole year, so that's good news. | আমি পুরো এক বছর থাকব না, তাই এটা ভালো খবর।
M Eighty-two it is. And when would you like to start? | তাহলে বিরাশি। কবে থেকে শুরু করবেন?
W I fly on the twentieth of March. Could I bring everything on the fourteenth? | আমার flight বিশে মার্চ। সবকিছু কি চৌদ্দ তারিখে আনতে পারি?
M The fourteenth is a Sunday, and we're closed. What about the day after? | চৌদ্দ তারিখ রবিবার, আমরা বন্ধ। পরের দিন হলে কেমন হয়?
W The fifteenth is fine. | পনেরো হলে চলবে।
M Lovely. The last thing is the lock. We don't supply one, so please bring your own. And for the contract I need to see your passport, or a driving licence. | চমৎকার। শেষ কথা তালা নিয়ে। আমরা তালা দিই না, তাই নিজেরটা আনবেন। আর চুক্তির জন্য আপনার passport বা driving licence দেখতে হবে।
W I'll bring my passport. | Passport নিয়ে আসব।
P 10
`,
      [
        form(
          "wordOrNumber",
          "Keepsafe Storage",
          `
Name | Nadia {1}
Postcode | {2} 9TJ
To be stored | furniture and a {3}
Size of room | {4} square metres
Price per month | £{5}
First day | {6} March
Customer must bring | passport and a {7}
`,
          `
1 | Whitlock | That's W, H, I, T, L, O, C, K. | There are two places where English people would guess. Write the letters you hear: one T, and CK at the end. | আন্দাজ করবেন না, অক্ষরগুলো শুনে লিখুন: একটা T, আর শেষে CK।
2 | BS3;BS 3 | It's B S three, nine T J now. | She gives her old postcode first, and then says sorry. | প্রথমে আগের postcode বলেন, তারপর "sorry" বলে শুধরে নেন।
3 | piano | Oh, and my piano. | A bed, a table and chairs are all furniture, so they are not the answer. | খাট, টেবিল, চেয়ার সবই furniture, তাই উত্তর নয়।
4 | 8;eight | with a piano I'd say you need eight | Five is the smallest room, and too small for her. | পাঁচ হলো সবচেয়ে ছোট ঘর, তাঁর জন্য ছোট।
5 | 82 | it goes down to eighty-two | Ninety-five is the normal price. She stays a year, so she gets the lower one. | পঁচানব্বই সাধারণ দাম। তিনি এক বছর রাখবেন, তাই কমটা পান।
6 | 15;15th | The fifteenth is fine. | The twentieth is her flight, and the fourteenth is a Sunday. | বিশ তারিখে flight, আর চৌদ্দ তারিখ রবিবার বলে বন্ধ।
7 | lock | We don't supply one, so please bring your own. | "One" is the lock in the sentence before. | "One" মানে আগের বাক্যের তালাটা।
`,
        ),
      ],
    ),
  ),

  drill(
    "drill-table-listening-1",
    ["Three walks in the hills", "পাহাড়ে তিনটা হাঁটা"],
    listening(
      1,
      "Three walks in the hills",
      "drills/table-1",
      { W: ["Guide", "af_bella"] },
      `
N You will hear a guide telling a group about three walks. Look at questions 1 to 7.
P 25
W Right, everyone, there are three walks tomorrow, and I need to know tonight which one you'd like. | আচ্ছা সবাই, কাল তিনটা হাঁটা আছে, আর কে কোনটায় যাবেন আজ রাতেই জানতে হবে।
W The easiest is the River Walk. It's six kilometres and it's flat all the way. You'll stop for lunch at an old mill. The only thing I'd say is that the path is muddy after all this rain, so you really do need boots. | সবচেয়ে সহজ হলো River Walk। ছয় কিলোমিটার, পুরোটাই সমতল। দুপুরের খাবারের জন্য থামবেন পুরোনো একটা কলে। শুধু একটা কথা, এত বৃষ্টির পর পথে কাদা, তাই boot সত্যিই লাগবে।
W Then there's the Forest Walk. That one's eleven kilometres. People choose it for the birds, mostly, but at this time of year the best thing to see is the deer. Go quietly and you may get quite close. Bring a torch, because part of the path goes through a tunnel. | তারপর Forest Walk। ওটা এগারো কিলোমিটার। বেশির ভাগ মানুষ পাখির জন্য এটা বাছে, কিন্তু বছরের এই সময়ে দেখার সেরা জিনিস হলো হরিণ। চুপচাপ গেলে বেশ কাছে যেতে পারবেন। একটা torch আনবেন, কারণ পথের একটা অংশ সুড়ঙ্গের ভেতর দিয়ে।
W And for those of you with strong legs, the Ridge Walk. It was seventeen kilometres, but a bridge is closed, so the new route is nineteen. You start early, at half past seven, and the view from the top is of three different lakes. It's always windy up there, even in summer, so take a warm jacket. | আর যাঁদের পায়ে জোর আছে তাঁদের জন্য Ridge Walk। ছিল সতেরো কিলোমিটার, কিন্তু একটা সেতু বন্ধ, তাই নতুন পথটা উনিশ। শুরু ভোরে, সাড়ে সাতটায়, আর চূড়া থেকে দেখা যায় তিনটা আলাদা হ্রদ। ওপরে সবসময় বাতাস, গ্রীষ্মেও, তাই গরম jacket নেবেন।
P 10
`,
      [
        table(
          "wordOrNumber",
          "Tomorrow's walks",
          `
Walk | Length | What you will see | What to bring
River | 6 km | an old {1} | {2}
Forest | {3} km | {4} | a {5}
Ridge | {6} km | three lakes | a warm {7}
`,
          `
1 | mill | You'll stop for lunch at an old mill. | Read along the row. The column says what you will see. | সারি ধরে পড়ুন। এই ঘরে কী দেখবেন সেটা লাগবে।
2 | boots | so you really do need boots | The plural is needed, because there is no "a" before the gap. | ফাঁকের আগে "a" নেই, তাই plural: boots।
3 | 11;eleven | That one's eleven kilometres. | Eleven, not seven. Both end in the same sound. | Eleven, seven নয়। দুটোর শেষটা একই রকম শোনায়।
4 | deer | the best thing to see is the deer | "But" after the birds tells you that the answer is coming. | পাখির কথার পরে "but", তার মানে উত্তরটা এখন আসছে।
5 | torch | Bring a torch | A torch is a small light that you carry. | Torch মানে হাতে নেওয়ার ছোট বাতি।
6 | 19;nineteen | so the new route is nineteen | Seventeen was the length before the bridge closed. | সেতু বন্ধ হওয়ার আগে ছিল সতেরো।
7 | jacket | so take a warm jacket | "Warm" is already in the table, so write one word. | "Warm" আগেই লেখা আছে, তাই শুধু একটা শব্দ লিখুন।
`,
        ),
      ],
    ),
  ),

  drill(
    "drill-mcq-2",
    ["A night market", "রাতের বাজার"],
    listening(
      1,
      "A night market",
      "drills/mcq-2",
      { I: ["Interviewer", "bm_george"], S: ["Shirin", "bf_emma"] },
      `
N You will hear an interview with Shirin Malik, who started a night market. Look at questions 1 to 5.
P 30
I Shirin, your night market is three years old this week. What gave you the idea? | Shirin, এই সপ্তাহে আপনার রাতের বাজারের তিন বছর হলো। ভাবনাটা কোথা থেকে এল?
S Everybody thinks it came from my travels, and I did love the markets in Taiwan. But the truth is that I was a nurse, I finished work at ten at night, and there was nowhere in this town to eat. So I did it for people like me. | সবাই ভাবে এটা আমার ভ্রমণ থেকে এসেছে, আর Taiwan-এর বাজার আমার সত্যিই ভালো লেগেছিল। কিন্তু আসল কথা হলো, আমি ছিলাম nurse, কাজ শেষ হতো রাত দশটায়, আর এই শহরে তখন খাওয়ার কোনো জায়গা ছিল না। তাই আমার মতো মানুষদের জন্যই করেছি।
I Was it hard to get permission? | অনুমতি পেতে কষ্ট হয়েছিল?
S I expected trouble about the noise, and I had a whole speech ready. In fact the council hardly mentioned it. What worried them was the rubbish. They wanted to know who would clean the square before the morning. | ভেবেছিলাম শব্দ নিয়ে ঝামেলা হবে, পুরো একটা বক্তৃতা তৈরি ছিল। আসলে council সে কথা প্রায় তোলেইনি। তাদের চিন্তা ছিল ময়লা নিয়ে। সকালের আগে চত্বরটা কে পরিষ্কার করবে, সেটাই জানতে চেয়েছিল।
I And how do you choose who can have a stall? | আর কে দোকান পাবে তা ঠিক করেন কীভাবে?
S We get ten requests for every place. I used to taste everything myself, which was great fun, but it wasn't fair, because I don't like fish. Now we ask for just one thing. You have to sell something that nobody else here sells. | প্রতিটা জায়গার জন্য দশটা আবেদন আসে। আগে নিজেই সব চেখে দেখতাম, বেশ মজার ছিল, কিন্তু ন্যায্য ছিল না, কারণ আমি মাছ পছন্দ করি না। এখন আমরা শুধু একটা জিনিস চাই। এমন কিছু বেচতে হবে যা এখানে আর কেউ বেচে না।
I Some restaurants said that you would take their customers away. Did that happen? | কিছু restaurant বলেছিল আপনি তাদের খদ্দের নিয়ে যাবেন। তা কি হয়েছে?
S Well, they were quite angry at first. But the numbers surprised us all. On market nights the restaurants around the square are fuller than on other nights. People come for the market, see a long line, and go and sit down somewhere. | শুরুতে তাঁরা বেশ রেগে ছিলেন। কিন্তু হিসাব দেখে আমরা সবাই অবাক। বাজারের রাতে চত্বরের চারপাশের restaurant-গুলো অন্য রাতের চেয়ে বেশি ভরা থাকে। মানুষ বাজারের জন্য আসে, লম্বা লাইন দেখে, তারপর কোথাও গিয়ে বসে।
I So what comes next? A second market? | এরপর কী? আরেকটা বাজার?
S People keep asking me that. I've said no to three towns already. I'd rather make this one better. At the moment we close from November to February, and with a roof over the square we could open all year. That's what I'm working on. | সবাই এটা জিজ্ঞেস করে। এর মধ্যে তিনটা শহরকে না বলেছি। আমি বরং এটাকেই আরও ভালো করতে চাই। এখন নভেম্বর থেকে ফেব্রুয়ারি বন্ধ থাকে, কিন্তু চত্বরের ওপর ছাদ থাকলে সারা বছর খোলা রাখা যেত। ওটা নিয়েই কাজ করছি।
P 10
`,
      [
        mcq(`
1 Shirin started the market because / she had seen one in Taiwan. / she could not find food after work. / other nurses asked her to. | B | there was nowhere in this town to eat | Taiwan is what everybody thinks. "But the truth is" brings her real reason. | Taiwan-এর কথা সবাই ভাবে। "But the truth is"-এর পরেই আসল কারণ।
2 The council was most worried about / waste. / noise. / safety. | A | What worried them was the rubbish. | Rubbish is waste. The noise is what she expected, not what happened. | Rubbish মানেই waste। শব্দের কথা তিনি ভেবেছিলেন, তারা বলেনি।
3 To get a stall now, sellers must / let Shirin taste their food. / pay for a place early. / offer something different. | C | You have to sell something that nobody else here sells. | Tasting is what she used to do. "Now" shows the rule of today. | চেখে দেখা আগের নিয়ম। "Now" শুনলে এখনকার নিয়ম আসে।
4 What happened to the restaurants near the square? / They lost some customers. / They got more customers. / They opened stalls of their own. | B | the restaurants around the square are fuller than on other nights | "Fuller" means more people. The owners had expected the opposite. | "Fuller" মানে বেশি মানুষ। মালিকেরা উল্টোটা ভেবেছিলেন।
5 What does Shirin want to do next? / open in the winter too / start a market in another town / move to a bigger square | A | with a roof over the square we could open all year | All year includes the winter months, when the market is closed now. | সারা বছর মানে শীতেও, যখন এখন বন্ধ থাকে। অন্য শহরকে তিনি না বলেছেন।
`),
      ],
    ),
  ),

  drill(
    "drill-choose-two-1",
    ["Planning a presentation", "Presentation-এর পরিকল্পনা"],
    listening(
      1,
      "Planning a presentation",
      "drills/two-1",
      { D: ["Daniel", "bm_fable"], M: ["Mei", "af_bella"] },
      `
N You will hear two students, Daniel and Mei, talking about a presentation they gave last week, and about their next one. Look at questions 1 to 4.
P 30
D So, Mei, have you read the comments on our presentation? | তো Mei, আমাদের presentation-এর মন্তব্যগুলো পড়েছ?
M I have. They're better than I feared. Dr Osei says the slides were clear. | পড়েছি। যা ভয় পেয়েছিলাম তার চেয়ে ভালো। Dr Osei বলেছেন slide-গুলো পরিষ্কার ছিল।
D She does, but look at the next line. We ran over. We had ten minutes and we took fourteen. | বলেছেন, কিন্তু পরের লাইনটা দেখো। আমরা সময় পার করেছি। ছিল দশ মিনিট, নিয়েছি চৌদ্দ।
M That was my fault, I think. My part was far too long. Did she say anything about our sources? | ওটা আমার দোষ মনে হয়। আমার অংশটা অনেক লম্বা ছিল। আমাদের উৎস নিয়ে কিছু বলেছেন?
D Only that they were good ones. But she says we both looked at the screen all the time, and not at the people in the room. | শুধু বলেছেন ওগুলো ভালো ছিল। কিন্তু বলেছেন আমরা দুজনেই সারাক্ষণ পর্দার দিকে তাকিয়ে ছিলাম, ঘরের মানুষদের দিকে নয়।
M That's true. I was nervous. And I thought I was speaking too fast, but she doesn't mention it. | সত্যি কথা। আমি ভয়ে ছিলাম। আর ভেবেছিলাম খুব তাড়াতাড়ি বলছি, কিন্তু সে কথা উনি লেখেননি।
D All right. So the next one is in three weeks. What shall we do differently? We could practise in front of a camera. | আচ্ছা। পরেরটা তিন সপ্তাহ পরে। এবার কী আলাদা করব? Camera-র সামনে practice করতে পারি।
M I'd hate that. Let's ask a few friends to come and listen. Then there are real faces to look at. | আমার ওটা একদম ভালো লাগবে না। বরং কয়েকজন বন্ধুকে এসে শুনতে বলি। তাহলে তাকানোর মতো সত্যিকারের মুখ থাকবে।
D Good idea. And should we divide the work in another way? You could do all the slides. | ভালো ভাবনা। কাজটা কি অন্যভাবে ভাগ করব? তুমি সব slide বানাতে পারো।
M No, I think that worked well last time. Let's keep it. What I'd really like is to begin with a question to the audience, and not with a list of what we're going to say. | না, গতবার ওটা ভালোই হয়েছে। ওভাবেই থাক। আমি আসলে চাই শ্রোতাদের একটা প্রশ্ন দিয়ে শুরু করতে, কী কী বলব তার তালিকা দিয়ে নয়।
D Yes, lists are boring. I'm happy with that. Do we need a handout? | হ্যাঁ, তালিকা একঘেয়ে। আমি রাজি। Handout লাগবে?
M People only read it while you're talking. | কথা বলার সময় মানুষ শুধু ওটাই পড়ে।
D Fair enough. No handout, then. | ঠিক কথা। তাহলে handout থাক।
P 10
`,
      [
        two(
          "Which TWO problems did the teacher find in their last presentation?",
          `
It was too long.
The slides were hard to read.
The sources were weak.
The students did not look at the audience.
They spoke too fast.
`,
          `
1 | A | We had ten minutes and we took fourteen. | The teacher praised the slides and the sources. | Slide আর উৎসের প্রশংসা করেছেন। সমস্যা ছিল সময়।
2 | D | we both looked at the screen all the time, and not at the people in the room | Speaking too fast is Mei's own worry. The teacher does not mention it. | তাড়াতাড়ি বলার চিন্তাটা Mei-র নিজের, teacher সে কথা বলেননি।
`,
        ),
        two(
          "Which TWO things will they do for the next presentation?",
          `
record themselves on a camera
practise in front of friends
share the work in a new way
start with a question
give out a handout
`,
          `
3 | B | Let's ask a few friends to come and listen. | The camera is Daniel's idea, and Mei says no to it. | Camera-র কথা Daniel বলে, Mei রাজি হয় না।
4 | D | What I'd really like is to begin with a question to the audience | "I'm happy with that" shows that both of them agree. | "I'm happy with that" মানে দুজনেই রাজি।
`,
        ),
      ],
    ),
  ),

  drill(
    "drill-matching-2",
    ["Sources for an essay", "Essay-র উৎস"],
    listening(
      1,
      "Sources for an essay",
      "drills/matching-2",
      { T: ["Tom", "am_puck"], A: ["Anika", "bf_isabella"] },
      `
N You will hear two students, Tom and Anika, talking about sources for an essay on the history of tea. Look at questions 1 to 5.
P 30
T Right, Anika. Five sources for the tea essay. Shall we go through them? | আচ্ছা Anika। চায়ের essay-র জন্য পাঁচটা উৎস। একে একে দেখি?
A Let's. I started with the textbook, the big green one. I thought it would be dull, but I read two chapters without stopping. The trouble is that it came out in nineteen eighty-one, and a lot has been discovered since then. | দেখি। আমি শুরু করেছি textbook দিয়ে, বড় সবুজটা। ভেবেছিলাম নীরস হবে, কিন্তু একটানা দুই অধ্যায় পড়ে ফেলেছি। সমস্যা হলো, এটা বেরিয়েছে ১৯৮১ সালে, তারপর অনেক কিছু জানা গেছে।
T We'd better be careful with it, then. I looked at the company website. | তাহলে এটা সাবধানে ব্যবহার করতে হবে। আমি company-র website দেখেছি।
A The tea company? Was there anything useful? | চা company-র? কাজের কিছু ছিল?
T Some nice pictures. But of course it tells you only the good things. There isn't one word about how the workers lived. | কিছু সুন্দর ছবি। কিন্তু স্বাভাবিকভাবেই শুধু ভালো কথাগুলো বলে। শ্রমিকেরা কীভাবে থাকত সে নিয়ে একটা শব্দও নেই।
A No surprise there. What about the journal article that Dr Reid gave us? | অবাক হওয়ার কিছু নেই। Dr Reid যে journal article দিয়েছিলেন সেটা?
T I had to read it three times, and I still don't understand the middle part. It's full of words I've never seen. | তিনবার পড়তে হয়েছে, মাঝের অংশটা তবু বুঝিনি। এমন সব শব্দে ভরা যা কখনো দেখিনি।
A Me neither. Let's ask her about it. Now, the one I'm really pleased with is the diary. A woman who worked on a plantation wrote it, and we can read her own words. Nobody else will have that. | আমিও না। চলো ওঁকে জিজ্ঞেস করি। আমি সত্যিই খুশি diary-টা নিয়ে। চা বাগানে কাজ করা একজন নারী এটা লিখেছেন, আর আমরা তাঁর নিজের কথা পড়তে পারি। আর কারো কাছে এটা থাকবে না।
T Brilliant. And the documentary? I watched the first hour last night. | দারুণ। আর documentary-টা? কাল রাতে প্রথম এক ঘণ্টা দেখেছি।
A Did you like it? | ভালো লেগেছে?
T It's beautiful, but it's about tea in Japan, and our essay is on India. I don't think we can use any of it. | সুন্দর, কিন্তু এটা Japan-এর চা নিয়ে, আর আমাদের essay India নিয়ে। এর কিছুই কাজে লাগবে বলে মনে হয় না।
P 10
`,
      [
        matching(
          ["What do the students say about each source?", "প্রতিটা উৎস নিয়ে ছাত্র দুজন কী বলে?"],
          `
It is hard to understand.
It is too old to trust completely.
It is boring to read.
It shows only one side.
It is on the wrong subject.
It gives a first-hand account.
It is too expensive.
`,
          `
1 textbook | B | a lot has been discovered since then | She expected it to be boring, and it was not. | একঘেয়ে হবে ভেবেছিল, কিন্তু হয়নি। সমস্যা হলো বইটা পুরোনো।
2 company website | D | it tells you only the good things | Only the good things means one side of the story. | শুধু ভালো কথা মানে গল্পের একটা দিক।
3 journal article | A | I still don't understand the middle part | Three readings and new words: it is hard. | তিনবার পড়া আর অচেনা শব্দ মানে কঠিন।
4 diary | F | we can read her own words | A first-hand account comes from somebody who was there. | First-hand মানে যিনি নিজে সেখানে ছিলেন তাঁর কথা।
5 documentary | E | it's about tea in Japan, and our essay is on India | It is beautiful, but it does not fit the essay. | দেখতে সুন্দর, কিন্তু essay-র বিষয়ের সাথে মেলে না।
`,
        ),
      ],
    ),
  ),

  drill(
    "drill-matching-3",
    ["Changes at the community centre", "Community centre-এ যা বদলাচ্ছে"],
    listening(
      1,
      "Changes at the community centre",
      "drills/matching-3",
      { M: ["Manager", "bm_george"] },
      `
N You will hear the manager of a community centre talking about changes to the building. Look at questions 1 to 5.
P 30
M Thank you all for coming. The building work begins next month, so let me tell you what's going to happen to each room. | আসার জন্য সবাইকে ধন্যবাদ। আগামী মাসে building-এর কাজ শুরু, তাই কোন ঘরের কী হবে বলি।
M First, the main hall. Some of you heard that we were going to divide it in two. We looked at that, and it cost too much. What you'll get is a new floor, which the dance groups have been asking for. | প্রথমে বড় হলঘর। কেউ কেউ শুনেছেন ওটা দুই ভাগ করা হবে। আমরা ভেবে দেখেছি, খরচ অনেক। যা হবে তা হলো নতুন মেঝে, যা নাচের দলগুলো অনেক দিন ধরে চাইছিল।
M The kitchen is fine as it is. The equipment is almost new. But at the moment only the staff can use it, and from January any group will be able to book it in the evenings. | রান্নাঘর যেমন আছে ভালোই আছে। জিনিসপত্র প্রায় নতুন। কিন্তু এখন শুধু কর্মীরা ব্যবহার করতে পারেন, জানুয়ারি থেকে যেকোনো দল সন্ধ্যায় book করতে পারবে।
M Now, the library. I know how much people love it, and no, we're not closing it. It's just moving. The stairs are difficult for many of our older readers, so the books are coming down to the ground floor. | এবার library। জানি মানুষ এটা কত ভালোবাসে, আর না, এটা বন্ধ হচ্ছে না। শুধু জায়গা বদলাচ্ছে। সিঁড়ি আমাদের অনেক বয়স্ক পাঠকের জন্য কষ্টের, তাই বইগুলো নিচতলায় আসছে।
M The computer room is another story. Everybody has a phone these days, and last month four people used it. So the computers are going, and it'll become a music room, with thick walls, you'll be glad to hear. | Computer ঘরের কথা আলাদা। আজকাল সবার phone আছে, আর গত মাসে এটা ব্যবহার করেছেন চারজন। তাই computer-গুলো যাচ্ছে, আর এটা হবে গানের ঘর, মোটা দেয়াল সহ, শুনে খুশি হবেন।
M Finally, the garden. There's a little more land behind the wall, and the owner has sold it to us. So the wall comes down, and the garden will be twice the size. | সবশেষে বাগান। দেয়ালের পেছনে আরও একটু জমি আছে, আর মালিক সেটা আমাদের কাছে বেচেছেন। তাই দেয়ালটা ভাঙা হবে, আর বাগান হবে দ্বিগুণ বড়।
P 10
`,
      [
        matching(
          ["What will happen to each place?", "কোন জায়গার কী হবে?"],
          `
It will be closed.
It will be made bigger.
It will be used for something else.
It will be divided into two.
It will get a new floor.
It will be open to more people.
It will move to another part of the building.
`,
          `
1 main hall | E | What you'll get is a new floor | Dividing the hall was only an idea, and it cost too much. | ভাগ করার কথা শুধু ভাবা হয়েছিল, খরচ বেশি বলে বাদ।
2 kitchen | F | from January any group will be able to book it in the evenings | Now only the staff use it. Soon every group can. | এখন শুধু কর্মীরা, জানুয়ারি থেকে সব দল।
3 library | G | the books are coming down to the ground floor | The manager says clearly that it is not closing. | Manager স্পষ্ট বলেছেন বন্ধ হচ্ছে না, নিচতলায় আসছে।
4 computer room | C | it'll become a music room | The room stays, but its use changes. | ঘরটা থাকছে, ব্যবহারটা বদলাচ্ছে।
5 garden | B | the garden will be twice the size | Twice the size means bigger. | দ্বিগুণ মানে আরও বড়।
`,
        ),
      ],
    ),
  ),

  drill(
    "drill-map-2",
    ["A plan of a station", "Station-এর নকশা"],
    listening(
      1,
      "A plan of a station",
      "drills/map-2",
      { G: ["Station manager", "bf_emma"] },
      `
N You will hear a station manager talking to new staff about a plan of the station. Look at the plan, and at questions 1 to 6.
P 35
G Welcome to Linford Station. You'll be answering questions from passengers all day, so let's learn the plan. Imagine that you've just come in through the main entrance, at the bottom of the plan. The big clock is right in front of you, in the middle of the hall. | Linford Station-এ স্বাগতম। সারা দিন যাত্রীদের প্রশ্নের উত্তর দেবেন, তাই নকশাটা শিখে নিই। ধরুন এইমাত্র মূল প্রবেশপথ দিয়ে ঢুকেছেন, নকশার নিচের দিকে। বড় ঘড়িটা ঠিক সামনে, হলঘরের মাঝখানে।
G Everyone asks for the ticket office first. Go in, and it's on your left, just beside the entrance. It was behind the clock once, and some old signs still say so. | সবাই প্রথমে ticket office খোঁজে। ভেতরে ঢুকলে বাঁ দিকে, প্রবেশপথের ঠিক পাশে। একসময় ঘড়ির পেছনে ছিল, কিছু পুরোনো সাইনবোর্ডে এখনও তাই লেখা।
G If people want a coffee, send them past the clock, straight on towards the platforms. The cafe is exactly half way between the clock and the platform gates. | কেউ coffee চাইলে ঘড়ি পার করে সোজা platform-এর দিকে পাঠাবেন। Cafe-টা ঘড়ি আর platform-এর gate-এর ঠিক মাঝামাঝি।
G The waiting room is on the right side of the hall. There are two rooms on that side. The waiting room is the one nearer to the platforms, so that you can hear the trains. | Waiting room হলঘরের ডান দিকে। ওই দিকে দুটো ঘর। Waiting room হলো platform-এর কাছেরটা, যাতে train-এর শব্দ শোনা যায়।
G Lost property is also on the right, next to the entrance, so it's opposite the ticket office. It's small, and people walk past it all the time. | Lost property-ও ডান দিকে, প্রবেশপথের পাশে, অর্থাৎ ticket office-এর উল্টো দিকে। ঘরটা ছোট, মানুষ সবসময় খেয়াল না করে পার হয়ে যায়।
G For the lift, go through the gates onto the platform, and turn left. It's at the very end. I'm afraid it's a long walk with a suitcase. | Lift-এর জন্য gate পেরিয়ে platform-এ গিয়ে বাঁয়ে ঘুরবেন। একেবারে শেষ মাথায়। Suitcase নিয়ে একটু লম্বা হাঁটা, দুঃখের কথা।
G And bicycles. They aren't allowed in the hall. The bicycle park is outside the building, on the left side, and you get to it from the street. | আর সাইকেল। হলঘরে আনা নিষেধ। সাইকেল রাখার জায়গা building-এর বাইরে, বাঁ দিকে, রাস্তা থেকে যেতে হয়।
P 10
`,
      [
        plan(
          "linford-station",
          "H",
          `
1 Ticket office | C | it's on your left, just beside the entrance | You look in from the entrance, at the bottom. Left is C. | নিচের প্রবেশপথ থেকে ভেতরে তাকাচ্ছেন। বাঁ দিক হলো C।
2 Cafe | F | exactly half way between the clock and the platform gates | F is the only letter between the clock and the gates. | ঘড়ি আর gate-এর মাঝে শুধু F।
3 Waiting room | A | The waiting room is the one nearer to the platforms | There are two rooms on the right. A is closer to the platforms, at the top. | ডানে দুটো ঘর। ওপরের দিকে, platform-এর কাছে হলো A।
4 Lost property | G | so it's opposite the ticket office | On the right, next to the entrance: G. | ডান দিকে, প্রবেশপথের পাশে: G।
5 Lift | D | It's at the very end. | On the platform, turn left and go to the end: D. H is at the other end. | Platform-এ গিয়ে বাঁয়ে একদম শেষে: D। H হলো উল্টো মাথায়।
6 Bicycle park | B | The bicycle park is outside the building, on the left side | The only letter outside on the left is B. | বাইরে বাঁ দিকে শুধু B।
`,
        ),
      ],
    ),
  ),

  drill(
    "drill-flow-2",
    ["What happens to an old bottle", "পুরোনো বোতলের যাত্রা"],
    listening(
      1,
      "What happens to an old bottle",
      "drills/flow-2",
      { E: ["Engineer", "af_bella"] },
      `
N You will hear an engineer explaining how glass is recycled. Look at questions 1 to 6.
P 25
E Glass is a wonderful material, because you can melt it again and again and it never gets worse. So what happens to your empty bottle? | কাচ দারুণ একটা উপাদান, কারণ বারবার গলালেও মান কমে না। তাহলে আপনার খালি বোতলটার কী হয়?
E When it arrives here, it's first sorted by colour. Brown glass can't be used for clear bottles, so this step really matters. Most of it is done by cameras now, not by hand. | এখানে এলে প্রথমে রং অনুযায়ী আলাদা করা হয়। বাদামি কাচ দিয়ে স্বচ্ছ বোতল হয় না, তাই ধাপটা সত্যিই জরুরি। বেশির ভাগ কাজ এখন camera করে, হাতে নয়।
E Next, it goes under a big magnet, which pulls out any metal, mostly the tops of the bottles. | এরপর বড় একটা চুম্বকের নিচে যায়, যা ধাতু টেনে নেয়, বেশির ভাগই বোতলের মুখ।
E After that comes the noisy part. The bottles are crushed into small pieces, about the size of a fingernail. Only then do we wash them. People are always surprised by that, they think we wash the bottles first. But paper labels come off much more easily from small pieces. | তারপর আসে শব্দের অংশটা। বোতলগুলো ভেঙে ছোট টুকরো করা হয়, নখের সমান। তার পরেই ধোয়া হয়। এতে সবাই অবাক হয়, ভাবে আগে বোতল ধোয়া হয়। কিন্তু ছোট টুকরো থেকে কাগজের label অনেক সহজে ওঠে।
E The clean pieces are then mixed with sand, and the whole lot goes into the furnace at about fifteen hundred degrees. The more old glass there is in the mix, the less heat we need, so we save energy. | পরিষ্কার টুকরোগুলো তারপর বালির সাথে মেশানো হয়, আর সব যায় প্রায় পনেরোশো ডিগ্রির চুল্লিতে। মিশ্রণে পুরোনো কাচ যত বেশি, তাপ তত কম লাগে, তাই শক্তি বাঁচে।
E Finally, drops of the hot glass fall into a mould, and air is blown in to give the bottle its shape. It can be back in a shop within a month. | সবশেষে গরম কাচের ফোঁটা ছাঁচে পড়ে, আর ভেতরে বাতাস ঢুকিয়ে বোতলের আকার দেওয়া হয়। এক মাসের মধ্যেই তা আবার দোকানে ফিরতে পারে।
P 10
`,
      [
        flow(
          "word",
          "How glass is recycled",
          `
The bottles are sorted by {1}
A magnet takes out the {2}
The glass is crushed into small {3}
It is washed, and the paper {4} come off
It is mixed with {5} and melted
{6} is blown in to shape the new bottle
`,
          `
1 | colour;color | it's first sorted by colour | Both spellings, colour and color, are right. | Colour আর color, দুই বানানই ঠিক।
2 | metal | pulls out any metal | The tops are an example. The word "any" comes before the general word. | বোতলের মুখ শুধু উদাহরণ। "Any"-র পরে মূল শব্দটা।
3 | pieces | The bottles are crushed into small pieces | The steps follow the order of the talk. | ধাপগুলো কথার ক্রমেই আসে।
4 | labels | paper labels come off much more easily from small pieces | The verb is "come", so the noun is plural. | Verb হলো "come", তাই noun plural।
5 | sand | The clean pieces are then mixed with sand | This is the last step before the furnace. | চুল্লির আগের শেষ ধাপ।
6 | air | air is blown in to give the bottle its shape | "To give its shape" becomes "to shape". | "To give its shape" এখানে "to shape"।
`,
        ),
      ],
    ),
  ),

  drill(
    "drill-sentence-listening-1",
    ["The town that moved", "যে শহর সরে গেল"],
    listening(
      1,
      "The town that moved",
      "drills/sentence-1",
      { L: ["Lecturer", "bm_fable"] },
      `
N You will hear part of a lecture about Kiruna, a town in the north of Sweden. Look at questions 1 to 6.
P 25
L Most towns grow, and some slowly die. Kiruna, in the far north of Sweden, has done something else. It has moved. | বেশির ভাগ শহর বড় হয়, কোনোটা ধীরে মরে যায়। Sweden-এর একেবারে উত্তরের Kiruna অন্য কিছু করেছে। সেটা সরে গেছে।
L The town was founded in nineteen hundred for one reason only, and that was iron. The mine beside it became one of the largest in the world, and almost every family had somebody who worked there. | ১৯০০ সালে শহরটা গড়া হয় একটাই কারণে, লোহা। পাশের খনিটা পৃথিবীর সবচেয়ে বড়গুলোর একটা হয়ে ওঠে, আর প্রায় প্রতিটা পরিবারের কেউ না কেউ সেখানে কাজ করত।
L But the iron runs down under the town at an angle. The deeper the miners went, the less support there was for the ground above. In two thousand and four the company wrote a letter to the council. Cracks were on their way, it said, and in time they would reach the houses. | কিন্তু লোহার স্তর বাঁকা হয়ে শহরের নিচে নেমে গেছে। খনি যত গভীরে গেছে, ওপরের মাটির ভর তত কমেছে। ২০০৪ সালে company council-কে একটা চিঠি লেখে। তাতে বলা হয়, ফাটল আসছে, একসময় তা বাড়িঘর পর্যন্ত পৌঁছাবে।
L Nobody wanted to close the mine, so the town had to go. A new centre was planned about three kilometres to the east. Many buildings were simply pulled down, but a few were too precious for that. | খনি বন্ধ করতে কেউ চায়নি, তাই শহরকেই সরতে হলো। প্রায় তিন কিলোমিটার পূর্বে নতুন কেন্দ্রের পরিকল্পনা হলো। অনেক ভবন স্রেফ ভেঙে ফেলা হয়, কিন্তু কয়েকটা ছিল তার জন্য খুব মূল্যবান।
L The best known is the church, which is built of wood and painted red. They didn't take it apart. In August twenty twenty-five the whole building, more than six hundred tonnes of it, was lifted onto trailers and driven to its new place at half a kilometre an hour. It took two days, and the road had to be made wider first. | সবচেয়ে পরিচিত হলো গির্জাটা, কাঠের তৈরি, লাল রং করা। সেটা খুলে আলাদা করা হয়নি। ২০২৫ সালের আগস্টে ছয়শো টনের বেশি ওজনের পুরো ভবনটা trailer-এ তুলে ঘণ্টায় আধা কিলোমিটার গতিতে নতুন জায়গায় নেওয়া হয়। দুই দিন লাগে, আর আগে রাস্তা চওড়া করতে হয়।
L Not everyone is pleased. The new flats are warmer and better, but the rent is higher. And older people say that what they miss isn't a building at all. It's their neighbours, who now live on other streets. | সবাই খুশি নন। নতুন flat-গুলো বেশি গরম আর ভালো, কিন্তু ভাড়া বেশি। আর বয়স্করা বলেন, তাঁরা কোনো ভবনের অভাব বোধ করেন না। অভাব বোধ করেন প্রতিবেশীদের, যাঁরা এখন অন্য রাস্তায় থাকেন।
P 10
`,
      [
        sentences(
          "word",
          `
The town was founded because there was {1} in the ground.
In 2004 the company warned that {2} would reach the houses.
The new centre is about three kilometres to the {3}.
The church, which is made of {4}, was moved in one piece.
Before the church could be moved, a {5} had to be widened.
Older people say that they miss their {6}.
`,
          `
1 | iron | for one reason only, and that was iron | The mine is the place. What was in the ground is iron. | খনি হলো জায়গা। মাটির নিচে যা ছিল তা লোহা।
2 | cracks | Cracks were on their way | The next words, "they would reach the houses", tell you who "they" are. | পরের "they would reach the houses"-এ "they" হলো ফাটল।
3 | east | about three kilometres to the east | A direction is expected after "to the". | "To the"-র পরে একটা দিক আসবে, আগেই অনুমান করা যায়।
4 | wood | which is built of wood and painted red | Red is its colour, not what it is made of. | লাল হলো রং, কী দিয়ে তৈরি তা নয়।
5 | road | the road had to be made wider first | "Made wider" becomes "widened". | "Made wider" এখানে "widened"।
6 | neighbours;neighbors | It's their neighbours, who now live on other streets. | "Isn't a building at all" warns you that the answer is not a place. | "Isn't a building at all" বলে দেয় উত্তরটা কোনো জায়গা নয়।
`,
        ),
      ],
    ),
  ),

  drill(
    "drill-summary-listening-1",
    ["The smell of rain", "বৃষ্টির গন্ধ"],
    listening(
      1,
      "The smell of rain",
      "drills/summary-1",
      { L: ["Lecturer", "bf_isabella"] },
      `
N You will hear part of a lecture about the smell of rain. Look at questions 1 to 6.
P 25
L You all know it. The first rain falls after a dry month, and a fresh smell comes up from the earth. Rain itself has no smell. So where does it come from? | আপনারা সবাই এটা চেনেন। শুকনো এক মাস পরে প্রথম বৃষ্টি নামে, আর মাটি থেকে একটা তাজা গন্ধ ওঠে। বৃষ্টির নিজের কোনো গন্ধ নেই। তাহলে আসে কোথা থেকে?
L Two scientists in Australia, Isabel Bear and Richard Thomas, gave it a name in nineteen sixty-four. They had taken dry rocks into the laboratory, and from them they got a yellow oil. It comes from plants. During dry weather the plants let it out, and the rocks and the soil take it in. | ১৯৬৪ সালে Australia-র দুই বিজ্ঞানী Isabel Bear আর Richard Thomas এর একটা নাম দেন। তাঁরা শুকনো পাথর গবেষণাগারে নিয়ে তা থেকে হলুদ একটা তেল পান। তেলটা আসে গাছ থেকে। শুকনো আবহাওয়ায় গাছ এটা ছাড়ে, আর পাথর ও মাটি শুষে নেয়।
L The oil is only half of the story, though. The soil is also full of bacteria, and these produce a second substance, with a smell like fresh earth. Our noses are extraordinarily good at finding it. A few drops in a swimming pool would be enough. | তবে তেলটা গল্পের অর্ধেক মাত্র। মাটি ব্যাকটেরিয়ায়ও ভরা, আর এগুলো দ্বিতীয় একটা পদার্থ বানায়, যার গন্ধ তাজা মাটির মতো। আমাদের নাক এটা খুঁজে পেতে অসাধারণ পটু। একটা swimming pool-এ কয়েক ফোঁটাই যথেষ্ট।
L But how do these things get from the ground into the air? That wasn't understood until twenty fifteen, when a team in the United States filmed falling drops with very fast cameras. When a drop lands, it traps tiny bubbles of air underneath. The bubbles race up through the drop and burst at the top, just as they do in a glass of lemonade, and they throw a fine mist into the wind. | কিন্তু এসব মাটি থেকে বাতাসে যায় কীভাবে? ২০১৫ সালের আগে তা বোঝা যায়নি, যখন যুক্তরাষ্ট্রের একটা দল খুব দ্রুত camera দিয়ে পড়ন্ত ফোঁটার film তোলে। ফোঁটা পড়লে নিচে বাতাসের ক্ষুদ্র বুদবুদ আটকা পড়ে। বুদবুদগুলো ফোঁটার ভেতর দিয়ে ছুটে উঠে ওপরে ফেটে যায়, এক গ্লাস lemonade-এ যেমন হয়, আর বাতাসে সূক্ষ্ম কণা ছুড়ে দেয়।
L They also found that it isn't the storm that does this best. Heavy rain hits the ground too hard, and no bubbles form. It's light rain that fills the air with that wonderful smell. | তাঁরা আরও দেখেন, কাজটা ঝড়বৃষ্টিতে সবচেয়ে ভালো হয় না। জোর বৃষ্টি মাটিতে এত জোরে পড়ে যে বুদবুদ হয় না। হালকা বৃষ্টিই বাতাসকে ওই চমৎকার গন্ধে ভরিয়ে দেয়।
P 10
`,
      [
        summary(
          "word",
          "The smell of rain",
          `
In 1964 two scientists took a yellow {1} from dry rocks. It is made by {2} when the weather is dry. Another part of the smell comes from {3} that live in the soil, and the human nose can notice very small amounts of it. In 2015, films made with fast {4} showed how the smell reaches the air. Falling drops trap small {5}, which rise and burst. This works best when the rain is {6}.
`,
          `
1 | oil | from them they got a yellow oil | "Took from" replaces "got from". | "Got from" এর জায়গায় "took from"।
2 | plants | It comes from plants. | The rocks take the oil in, but the plants make it. | পাথর তেল শুষে নেয়, বানায় গাছ।
3 | bacteria | The soil is also full of bacteria | Bacteria is already plural, so there is no s. | Bacteria নিজেই plural, তাই s বসে না।
4 | cameras | filmed falling drops with very fast cameras | The word before the gap, "fast", is the same as in the talk. | ফাঁকের আগের "fast" শব্দটা কথাতেও আছে।
5 | bubbles | it traps tiny bubbles of air underneath | "Tiny" becomes "small". | "Tiny" এখানে "small"।
6 | light | It's light rain that fills the air with that wonderful smell. | Heavy rain comes first, and it does not work. | আগে জোর বৃষ্টির কথা আসে, তাতে কাজ হয় না।
`,
        ),
      ],
    ),
  ),
];
