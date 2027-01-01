import { point, skill, slip, speak, t, write } from "./format";

/* Weeks 2 to 4: the Writing and Speaking lessons. */

export const SKILLS_02 = [
  skill(9, "second", {
    why: t("Part 1 nearly always begins with your work, your studies or your home. You can be ready for all three.", "Part 1 প্রায় সবসময় কাজ, পড়াশোনা বা বাড়ি দিয়ে শুরু হয়। তিনটার জন্যই আগে থেকে তৈরি থাকা যায়।"),
    points: [
      point("Give two or three sentences: the answer, then a reason or a detail. One word is too short, a speech is too long.", "দুই-তিনটা sentence বলুন: উত্তর, তারপর কারণ বা একটা তথ্য। এক শব্দ খুব কম, আবার বক্তৃতা বেশি।", [["I'm a nurse. I work at a small clinic near my house, mostly with children.", "আমি নার্স। বাসার কাছের ছোট একটা clinic-এ কাজ করি, বেশির ভাগ শিশুদের সাথে।"]]),
      point("Use the present simple for what you do, and the past simple for what you studied before.", "এখন যা করেন তার জন্য present simple, আগে যা পড়েছেন তার জন্য past simple।"),
    ],
    slips: [slip("I am doing job in a bank.", "I work in a bank.", "In English you have a job or you work. You do not \"do job\".", "English-এ have a job বা work বলে, \"do job\" নয়।", "I have a job in a bank.")],
    practice: `
"Do you work or are you a student?" Which answer is best? | I'm a student. I'm in my second year, and I study law. / Student. / Yes, I do. | An answer and one more fact. | উত্তর, সাথে আরেকটা তথ্য।
I ___ (study) physics at school, but now I work in a shop. | =studied | School is over: the past simple. | স্কুল শেষ: past simple।
My office ___ (open) at nine every day. | =opens | The office is it, so add s. | Office মানে it, তাই s।
* I am working here since 2022. | =I have worked here since 2022.;I have been working here since 2022. | It began in 2022 and goes on: have worked, or have been working. | 2022-এ শুরু, এখনও চলছে: have worked বা have been working।
What can you say when you do not understand the question? | Could you say that again, please? / What? / I don't know English well. | You can ask, and it costs no marks. | জিজ্ঞেস করা যায়, এতে নম্বর কাটে না।`,
    task: speak([30, 60], ["What do you do? What do you like about it? What is difficult?", "আপনি কী করেন? কী ভালো লাগে? কোনটা কঠিন?"],
      [["I answered all three questions.", "তিনটা প্রশ্নেরই উত্তর দিয়েছি।"], ["I gave a reason at least once.", "কমপক্ষে একবার কারণ দিয়েছি।"], ["I did not stop for more than three seconds.", "তিন সেকেন্ডের বেশি থামিনি।"]],
      "I'm a software engineer. I work for a small company in Dhaka, and I build apps for shops. What I like best is solving problems, because every day is a bit different. The difficult part is explaining technical things to customers. I'm getting better at it, though.",
      "আমি software engineer। ঢাকার ছোট একটা company-তে কাজ করি, দোকানের জন্য app বানাই। সবচেয়ে ভালো লাগে সমস্যার সমাধান করতে, কারণ প্রতিদিন একটু আলাদা। কঠিন অংশ হলো ক্রেতাকে প্রযুক্তির কথা বোঝানো। তবে দিন দিন ভালো হচ্ছে।"),
    use: t("Write down your job or your subject in one clear sentence and learn to say it without thinking.", "নিজের কাজ বা পড়ার বিষয়টা এক পরিষ্কার sentence-এ লিখে রাখুন, আর না ভেবে বলতে শিখুন।"),
    prompt: "s1-study",
  }),
  skill(10, "main", {
    why: t("An opinion alone is worth little. Examiners look for the point, the reason and the example, in that order.", "শুধু মত দিলে তেমন দাম নেই। Examiner খোঁজেন মূল কথা, কারণ আর উদাহরণ, এই ক্রমে।"),
    points: [
      point("Point: one sentence that says what you think. Reason: because, since, this is because. Example: for example, for instance, such as.", "মূল কথা: এক sentence-এ কী ভাবেন। কারণ: because, since, this is because। উদাহরণ: for example, for instance, such as।", [["Children need sport. It teaches them to work together. For example, a football team can only win if everyone passes the ball.", "শিশুদের খেলাধুলা দরকার। এতে একসাথে কাজ করতে শেখে। যেমন, সবাই বল পাস দিলে তবেই football দল জেতে।"]]),
      point("\"For example\" begins a whole sentence and needs a comma. \"Such as\" comes inside a sentence, before a noun.", "\"For example\" পুরো একটা sentence শুরু করে, পরে comma বসে। \"Such as\" sentence-এর ভেতরে, noun-এর আগে বসে।"),
      point("An example is not a new point. It shows the same point in real life.", "উদাহরণ নতুন কথা নয়। একই কথা বাস্তবে দেখায়।"),
    ],
    worked: ["Small shops are important for a town. Give a reason and an example.", "Small shops are important for a town because they know their customers. For example, our grocer lets old people pay at the end of the month.", [
      ["Take the point as it stands.", "মূল কথাটা যেমন আছে তেমন রাখুন।"], ["Ask why. They know their customers.", "ভাবুন কেন। তারা ক্রেতাদের চেনে।"], ["Ask who or when. Our grocer, and old people.", "ভাবুন কে বা কখন। আমাদের মুদি, আর বয়স্ক মানুষ।"],
    ]],
    practice: `
"Mobile phones are useful for farmers." Which reason fits? | They can check prices before they go to market. / Phones are very popular. / Farmers work hard. | The reason must explain useful. | কারণটায় useful কথাটার ব্যাখ্যা থাকতে হবে।
Which example supports "Walking is good for the mind"? | After a walk, I find it easier to study. / My shoes are comfortable. / Many people own cars. | It shows the same idea in real life. | একই কথা বাস্তবে দেখাচ্ছে।
Many fruits, ___ mangoes and bananas, grow here. | such as / for example that / because | Such as comes before nouns. | Noun-এর আগে such as।
Which one is a whole sentence? | Many people buy it because it is cheap. / Because it is cheap. / Because many people buy it. | Because needs the other half in the same sentence. | Because-এর সাথে বাকি অংশ একই sentence-এ লাগে।
Put in one word: Public parks are necessary. This is ___ city children have nowhere else to play. | =because | This is because begins a reason. | This is because দিয়ে কারণ শুরু হয়।`,
    task: write(60, ["Should people read paper books or read on a screen? Write one paragraph: your point, a reason and an example.", "কাগজের বই পড়া উচিত, নাকি screen-এ? এক paragraph লিখুন: মূল কথা, কারণ আর উদাহরণ।"],
      [["My first sentence says what I think.", "প্রথম sentence-এ আমার মত আছে।"], ["There is a reason with because or since.", "because বা since দিয়ে কারণ আছে।"], ["The example is about real people or a real place.", "উদাহরণটা সত্যিকারের মানুষ বা জায়গার।"]],
      "I think that people should read paper books when they want to learn something. This is because a screen offers too many other things to do. For example, when I study on my phone, a message arrives every few minutes and I lose my place. With a book on the table, I can read for an hour without stopping, and I remember much more the next day.",
      "আমার মনে হয়, কিছু শিখতে হলে কাগজের বই পড়া উচিত। কারণ screen-এ অন্য অনেক কিছু করার থাকে। যেমন phone-এ পড়তে গেলে কয়েক মিনিট পরপর message আসে, আর কোথায় ছিলাম হারিয়ে ফেলি। টেবিলে বই থাকলে এক ঘণ্টা না থেমে পড়তে পারি, আর পরদিন অনেক বেশি মনে থাকে।"),
    use: t("Every paragraph in Task 2 and every answer in Speaking Part 3 is built like this.", "Task 2-এর প্রতিটা paragraph আর Speaking Part 3-এর প্রতিটা উত্তর এভাবেই গড়া।"),
  }),
  skill(11, "main", {
    why: t("Short answers stop the interview. With four small questions in your head you always have something to add.", "ছোট উত্তরে কথা থেমে যায়। মাথায় চারটা ছোট প্রশ্ন থাকলে সবসময় কিছু না কিছু যোগ করা যায়।"),
    points: [
      point("After your answer, ask yourself: why? when? who with? how often? One of them gives you the next sentence.", "উত্তরের পর নিজেকে জিজ্ঞেস করুন: কেন? কখন? কার সাথে? কত ঘন ঘন? যেকোনো একটা পরের sentence দিয়ে দেবে।", [["I like swimming. I go every Friday with my cousin, because the pool is almost empty then.", "সাঁতার ভালো লাগে। প্রতি শুক্রবার চাচাতো ভাইয়ের সাথে যাই, কারণ তখন pool প্রায় ফাঁকা থাকে।"]]),
      point("Linking words for speaking are simple: and, but, so, because, actually, to be honest.", "কথা বলার linking word সহজ: and, but, so, because, actually, to be honest।"),
      point("Do not learn answers by heart. The examiner hears it and will change the question.", "উত্তর মুখস্থ করবেন না। Examiner বুঝে ফেলেন আর প্রশ্ন বদলে দেন।"),
    ],
    practice: `
"Do you like cooking?" Which answer is long enough? | Yes, I do, especially at weekends, because then I have time to try something new. / Yes, very much. / Yes, cooking is my like. | It says when and why. | কখন আর কেন, দুটোই বলা হয়েছে।
"I go running ___ I want to stay fit." | because / so / but | It gives the reason. | কারণ বলছে।
"I wanted to study music, ___ my parents said no." | but / because / so | The two halves do not agree. | দুই অংশ উল্টো দিকে।
Which question helps you to go on after "I have a cat"? | How long have you had it? / Is it a cat? / Do cats exist? | A detail question gives you new words. | তথ্য চায় এমন প্রশ্ন নতুন কথা দেয়।
* I like very much tea. | =I like tea very much. | Very much goes to the end. | Very much শেষে বসে।`,
    task: speak([20, 75], ["Talk about something you do every week. Say what it is, when, who with, and why.", "প্রতি সপ্তাহে করেন এমন একটা কাজের কথা বলুন: কী, কখন, কার সাথে, কেন।"],
      [["I answered what, when, who and why.", "কী, কখন, কার সাথে, কেন: সব বলেছি।"], ["I used because, but and so.", "because, but, so ব্যবহার করেছি।"], ["I spoke for a minute.", "এক মিনিট বলেছি।"]],
      "Every Friday afternoon I play cricket with my old school friends. We've been doing it for about six years, so it's a kind of tradition now. We're not very good, to be honest, but that doesn't matter, because we mostly go there to talk and laugh. Afterwards we always have tea at the same little stall. If I miss a week, I really notice it. The next days feel longer.",
      "প্রতি শুক্রবার বিকেলে স্কুলের পুরোনো বন্ধুদের সাথে cricket খেলি। প্রায় ছয় বছর ধরে চলছে, তাই এখন একটা ঐতিহ্য হয়ে গেছে। সত্যি বলতে আমরা তেমন ভালো খেলি না, কিন্তু তাতে কিছু যায় আসে না, কারণ যাই মূলত গল্প আর হাসির জন্য। পরে সবসময় একই ছোট দোকানে চা খাই। এক সপ্তাহ না গেলে টের পাই। পরের দিনগুলো লম্বা লাগে।"),
    prompt: "s1-weekends",
  }),
  skill(11, "second", {
    why: t("Describing a place trains the sentences you need for maps in Task 1 and for cards about places in Part 2.", "জায়গার বর্ণনা শিখলে Task 1-এর map আর Part 2-এর জায়গার card, দুটোর sentence-ই তৈরি হয়।"),
    points: [
      point("Use There is and There are to say what you can see, then say where it is: on the left, in the middle, next to, behind, opposite.", "কী দেখা যায় বলতে There is, There are; তারপর কোথায়: on the left, in the middle, next to, behind, opposite।"),
      point("Go in one direction, for example from left to right, so that the reader can follow.", "এক দিকে এগোন, যেমন বাঁ থেকে ডানে, যাতে পাঠক সাথে থাকতে পারেন।"),
    ],
    practice: `
___ a small river behind the school. | There is / It has / There are | One river: There is. | একটা নদী: There is।
The bank is ___ the post office: they face each other across the street. | opposite / behind / between | Opposite means face to face. | Opposite মানে মুখোমুখি।
The library is ___ the park and the museum. | between / opposite of / among of | Two things, one on each side. | দুই পাশে দুটো জিনিস।
* In the room have two windows. | =There are two windows in the room.;The room has two windows. | English needs There are, or the room as the subject. | There are লাগবে, বা room-কে subject করতে হবে।
* The hotel is in front the station. | =The hotel is in front of the station. | In front of is always three words. | In front of সবসময় তিন শব্দ।`,
    task: write(70, ["Describe the street or the lane where you live. Start at one end and go to the other.", "যে রাস্তা বা গলিতে থাকেন তার বর্ণনা দিন। এক মাথা থেকে শুরু করে অন্য মাথায় যান।"],
      [["I used There is and There are correctly.", "There is আর There are ঠিকভাবে লিখেছি।"], ["I used at least four words for places, such as next to.", "জায়গা বোঝানোর অন্তত চারটা শব্দ আছে, যেমন next to।"], ["The reader can follow me in one direction.", "পাঠক এক দিকে আমার সাথে এগোতে পারেন।"]],
      "I live in a narrow street near the old railway station. At the beginning of the street there is a tea stall, and opposite it there is a small mosque. Next to the mosque there are three tall houses with many flats. In the middle of the street you can see a large mango tree. Children often play under it in the evening. At the other end there is a school, and behind the school there is a pond.",
      "পুরোনো রেল স্টেশনের কাছে একটা সরু রাস্তায় থাকি। শুরুতে একটা চায়ের দোকান, তার উল্টো দিকে ছোট একটা মসজিদ। মসজিদের পাশে তিনটা উঁচু বাড়ি, অনেক flat। রাস্তার মাঝখানে বড় একটা আমগাছ। সন্ধ্যায় শিশুরা তার নিচে খেলে। অন্য মাথায় একটা স্কুল, আর স্কুলের পেছনে একটা পুকুর।"),
  }),
  skill(13, "main", {
    why: t("A table is the easiest Task 1: the numbers are there. What counts is which ones you choose.", "Task 1-এ table সবচেয়ে সহজ: সংখ্যা চোখের সামনে। আসল কাজ হলো কোনগুলো বাছবেন।"),
    points: [
      point("Find the highest and the lowest number first, and then anything that surprises you. You do not have to report every cell.", "আগে সবচেয়ে বড় আর সবচেয়ে ছোট সংখ্যা খুঁজুন, তারপর যা অবাক করে। সব ঘর বলতে হয় না।"),
      point("Say what the number measures: 40% of students, not only 40%.", "সংখ্যাটা কীসের তা বলুন: 40% of students, শুধু 40% নয়।"),
      point("Compare two numbers in one sentence: while, whereas, but, compared with.", "এক sentence-এ দুটো সংখ্যার তুলনা করুন: while, whereas, but, compared with।", [["Tea cost 20 taka in the village, whereas it cost 50 taka in the city.", "গ্রামে চায়ের দাম ছিল ২০ টাকা, অথচ শহরে ৫০ টাকা।"]]),
    ],
    worked: ["Nursing 96%, Web design 72%, Photography 34% found a job.", "Nearly all nursing students found a job, whereas only a third of photography students did.", [
      ["The highest is Nursing, the lowest is Photography.", "সবচেয়ে বেশি Nursing, সবচেয়ে কম Photography।"], ["96% is nearly all, and 34% is about a third.", "96% মানে প্রায় সবাই, 34% মানে এক-তৃতীয়াংশের মতো।"], ["Join them with whereas.", "whereas দিয়ে জোড়া দিন।"],
    ]],
    practice: `
52% is | just over half / nearly half / two thirds | A little more than 50%. | 50%-এর একটু বেশি।
24% is | about a quarter / about a third / half | A quarter is 25%. | এক-চতুর্থাংশ 25%।
The bus is cheap, ___ the train is fast. | whereas / because / so | Whereas puts two different facts side by side. | Whereas দুটো আলাদা তথ্য পাশাপাশি রাখে।
Which sentence belongs in a Task 1 report? | The Park Hotel had the highest score for rooms. / I like the Park Hotel. / The Park Hotel should be cheaper. | Only what the table shows, no opinion. | শুধু table যা দেখায়, মত নয়।
* The number of student is 40%. | =The percentage of students is 40%.;The proportion of students is 40%. | With %, say percentage or proportion, and students is plural. | % থাকলে percentage বা proportion, আর students বহুবচন।`,
    task: write(60, ["Three courses at a college. Cooking: 12 months, $3,500, 79% finished. Web design: 9 months, $4,200, 61% finished. Photography: 6 months, $2,800, 90% finished. Write four or five sentences that compare them.", "এক college-এর তিনটা course। Cooking: 12 মাস, $3,500, 79% শেষ করেছে। Web design: 9 মাস, $4,200, 61%। Photography: 6 মাস, $2,800, 90%। চার-পাঁচটা sentence-এ তুলনা করুন।"],
      [["I named the highest and the lowest.", "সবচেয়ে বেশি আর কম বলেছি।"], ["I used whereas or while once.", "whereas বা while একবার আছে।"], ["There is no opinion.", "কোনো মত নেই।"]],
      "Photography was the shortest and the cheapest of the three courses, and 90% of its students finished it. Web design, on the other hand, cost the most, at $4,200, but only 61% of the students completed it. Cooking took the longest, twelve months, whereas Photography needed only half of that time. In general, more students finished the cheaper courses than the most expensive one.",
      "তিনটার মধ্যে Photography সবচেয়ে ছোট আর সস্তা, আর 90% শিক্ষার্থী শেষ করেছে। অন্যদিকে Web design-এর খরচ সবচেয়ে বেশি, $4,200, কিন্তু শেষ করেছে মাত্র 61%। Cooking-এ সবচেয়ে বেশি সময়, বারো মাস, অথচ Photography-তে তার অর্ধেক। মোটের ওপর, সবচেয়ে দামিটার চেয়ে সস্তাগুলো বেশি শিক্ষার্থী শেষ করেছে।"),
    prompt: "w1-hotels",
  }),
  skill(13, "second", {
    why: t("Many cards in Part 2 ask for something that happened. A short story in the past is easy to remember and easy to follow.", "Part 2-এর অনেক card-এ একটা ঘটনা বলতে হয়। অতীতের ছোট গল্প মনে রাখাও সহজ, বোঝাও সহজ।"),
    points: [
      point("Order: when and where, what happened, how it ended, how you felt.", "ক্রম: কখন ও কোথায়, কী হলো, শেষে কী হলো, কেমন লাগল।"),
      point("Use the past simple for each step, and was/were with -ing for what was already going on.", "প্রতিটা ধাপে past simple, আর যা আগে থেকে চলছিল তার জন্য was/were + -ing।", [["I was waiting for a bus when an old man asked me for help.", "Bus-এর জন্য দাঁড়িয়ে ছিলাম, তখন এক বৃদ্ধ সাহায্য চাইলেন।"]]),
    ],
    practice: `
We ___ (walk) home when it started to rain. | =were walking | It was already going on. | কাজটা আগে থেকে চলছিল।
Suddenly the lights ___ (go) out. | =went | One step in the story. | গল্পের একটা ধাপ।
Which word keeps a story moving? | Then / Although / Such as | Then, after that and in the end show the order. | Then, after that, in the end ক্রম দেখায়।
* Yesterday I have lost my keys. | =Yesterday I lost my keys.;I lost my keys yesterday. | Yesterday needs the past simple. | Yesterday থাকলে past simple।
I was very ___ when I found my phone again. | relieved / relieving / relief | People are relieved. | মানুষের অনুভূতিতে -ed: relieved।`,
    task: speak([45, 90], ["Tell a story about something small that happened to you last month.", "গত মাসে আপনার সাথে ঘটা ছোট একটা ঘটনা বলুন।"],
      [["I said when and where at the beginning.", "শুরুতে কখন ও কোথায় বলেছি।"], ["My verbs were in the past.", "Verb অতীতে ছিল।"], ["I said how I felt at the end.", "শেষে কেমন লেগেছে বলেছি।"]],
      "Last month I was going to work by bus, as usual. It was very crowded, and I was standing near the door. When I got off, I noticed that my bag was open and my wallet was gone. I was really upset. I went to work and called the bank. Then, in the evening, a boy came to our house with my wallet. He had found it under a seat, and my address was inside. Everything was still there. I was so happy that I asked him to stay for dinner.",
      "গত মাসে রোজকার মতো bus-এ কাজে যাচ্ছিলাম। খুব ভিড়, দরজার কাছে দাঁড়িয়ে ছিলাম। নেমে দেখি ব্যাগ খোলা, wallet নেই। খুব মন খারাপ হলো। অফিসে গিয়ে bank-এ ফোন করলাম। সন্ধ্যায় একটা ছেলে আমার wallet নিয়ে বাসায় এলো। সিটের নিচে পেয়েছিল, ভেতরে ঠিকানা ছিল। সব ঠিকঠাক আছে। এত খুশি হলাম যে রাতে খেয়ে যেতে বললাম।"),
  }),
  skill(16, "second", {
    why: t("Food and health come up again and again in Part 1. Ten useful phrases are enough for most questions.", "Part 1-এ খাবার আর স্বাস্থ্য বারবার আসে। দশটা কাজের phrase থাকলে বেশির ভাগ প্রশ্নই সামলানো যায়।"),
    points: [
      point("Useful phrases: home-cooked food, to eat out, to skip breakfast, to cut down on sugar, to stay in shape, to feel under the weather.", "কাজের phrase: home-cooked food (ঘরের রান্না), eat out (বাইরে খাওয়া), skip breakfast (নাশতা বাদ দেওয়া), cut down on sugar (চিনি কমানো), stay in shape (ফিট থাকা), feel under the weather (শরীর ভালো না লাগা)।"),
      point("Say how often: hardly ever, now and then, a couple of times a week, nearly every day.", "কত ঘন ঘন তা বলুন: hardly ever, now and then, a couple of times a week, nearly every day।"),
    ],
    practice: `
I'm trying to cut ___ on sugar. | down / off / out of | Cut down on means eat or use less. | Cut down on মানে কমানো।
"I hardly ever eat out" means | I almost never eat in restaurants / I often eat in restaurants / I never cook | Hardly ever is almost never. | Hardly ever মানে প্রায় কখনোই না।
If I don't feel well, I feel under the ___. | weather / climate / water | It means a little ill. | মানে শরীরটা একটু খারাপ।
* I am eating breakfast at seven every day. | =I eat breakfast at seven every day.;I have breakfast at seven every day. | Every day needs the present simple. | Every day থাকলে present simple।
* I take my lunch at home. | =I have my lunch at home.;I have lunch at home.;I eat lunch at home.;I eat my lunch at home. | English has or eats lunch. | English-এ have বা eat lunch বলে।`,
    task: speak([15, 90], ["Answer these one after the other: What did you eat yesterday? Do you prefer eating at home or outside? What do you do to stay healthy?", "একটার পর একটা উত্তর দিন: গতকাল কী খেয়েছেন? বাসায় খেতে ভালো লাগে, নাকি বাইরে? সুস্থ থাকতে কী করেন?"],
      [["Each answer had two sentences or more.", "প্রতিটা উত্তরে দুই বা বেশি sentence ছিল।"], ["I used two phrases from this lesson.", "এই lesson-এর দুটো phrase ব্যবহার করেছি।"]],
      "Yesterday I had rice with fish for lunch and just some fruit in the evening. I prefer home-cooked food, because my mother knows exactly what I like, but I eat out now and then with friends. To stay healthy, I walk to work nearly every day. I'm also trying to cut down on sugar, although that's hard, because I love sweet tea.",
      "গতকাল দুপুরে ভাত আর মাছ, সন্ধ্যায় শুধু ফল খেয়েছি। ঘরের রান্নাই বেশি ভালো লাগে, কারণ মা ঠিক জানেন আমার কী পছন্দ, তবে মাঝে মাঝে বন্ধুদের সাথে বাইরে খাই। সুস্থ থাকতে প্রায় প্রতিদিন হেঁটে কাজে যাই। চিনি কমানোরও চেষ্টা করছি, যদিও কঠিন, কারণ মিষ্টি চা খুব ভালোবাসি।"),
    prompt: "s1-meals",
  }),
  skill(17, "main", {
    why: t("In Task 1 the overview decides a lot: without a clear one, Task Achievement stays at 6 or lower.", "Task 1-এ overview অনেক কিছু ঠিক করে: পরিষ্কার overview না থাকলে Task Achievement 6 বা তার নিচে থাকে।"),
    points: [
      point("Four parts: say what the chart shows in your own words; the overview; then two paragraphs with details.", "চার অংশ: chart কী দেখায় তা নিজের ভাষায়; overview; তারপর তথ্যসহ দুটো paragraph।"),
      point("The overview answers one question: if somebody looks at the chart for five seconds, what do they see? No numbers.", "Overview এক প্রশ্নের উত্তর: কেউ পাঁচ সেকেন্ড chart দেখলে কী চোখে পড়বে? সংখ্যা ছাড়া।", [["Overall, the car was still the most common choice, but bicycles became much more popular.", "মোটের ওপর, গাড়িই সবচেয়ে বেশি থাকল, কিন্তু bicycle অনেক জনপ্রিয় হলো।"]]),
      point("In the details, put similar bars together. Do not walk from left to right.", "বিস্তারিত অংশে এক রকম bar একসাথে রাখুন। বাঁ থেকে ডানে একটার পর একটা বলবেন না।"),
    ],
    practice: `
Which is the best overview? | Overall, sales rose in every shop, and the largest growth was in the north. / Overall, sales were 45, 50, 62 and 70. / Overall, this is a very interesting chart. | It names the main change and has no numbers. | মূল পরিবর্তন বলছে, সংখ্যা নেই।
Where does the overview usually go? | After the first sentence / In the middle of the details / Only at the end, if there is time | Early, so the examiner finds it. | শুরুর দিকে, যাতে examiner সহজে পান।
"The chart below shows how people travelled to work." Which first sentence is best? | The chart compares the ways in which people got to work. / The chart below shows how people travelled to work. / I am going to describe a chart. | Say it in your own words: copied words do not count. | নিজের ভাষায় বলুন: হুবহু নেওয়া শব্দ গোনা হয় না।
The figure for bicycles ___ (rise) from 4% to 16% between 2005 and 2025. | =rose | A finished time needs the past simple. | সময়টা শেষ, তাই past simple।
* The number of cars decrease in 2025. | =The number of cars decreased in 2025.;The number of cars fell in 2025. | The number is one thing, and the time is past. | The number একবচন, আর সময়টা অতীত।`,
    task: write(70, ["Look at the chart \"Books from the library\" in the Chart Lab, or any bar chart from your book. Write only the first sentence and the overview, and then one paragraph of details.", "Chart Lab-এর \"Library-র বই\" chart, বা বইয়ের যেকোনো bar chart দেখুন। শুধু প্রথম sentence আর overview, তারপর তথ্যসহ এক paragraph লিখুন।"],
      [["The first sentence is in my own words.", "প্রথম sentence নিজের ভাষায়।"], ["The overview has no exact numbers.", "Overview-তে নির্দিষ্ট সংখ্যা নেই।"], ["The details begin with the biggest change.", "বিস্তারিত অংশ সবচেয়ে বড় পরিবর্তন দিয়ে শুরু।"]],
      "The bar chart gives information about the number of books that people of three age groups borrowed from a town library. Overall, adults under sixty borrowed fewer and fewer books, while older people borrowed more. Young people read less at first, but became the largest group in the end. The clearest fall was among adults from 18 to 60. They took out 62,000 books in 1995, but only 24,000 in 2025, which is less than half. By contrast, the figure for people over sixty nearly doubled, from 20,000 to 38,000.",
      "Bar chart-টা দেখায়, তিন বয়সের মানুষ শহরের library থেকে কত বই নিয়েছেন। মোটের ওপর, ষাটের কমবয়সী বড়রা দিন দিন কম বই নিয়েছেন, বয়স্করা বেশি। কমবয়সীরা প্রথমে কম পড়েছে, কিন্তু শেষে সবচেয়ে বড় দল হয়েছে। সবচেয়ে স্পষ্ট পতন ১৮ থেকে ৬০ বছরের মধ্যে: 1995-এ 62,000, 2025-এ মাত্র 24,000, অর্ধেকেরও কম। উল্টো দিকে ষাটের বেশি বয়সীদের সংখ্যা প্রায় দ্বিগুণ, 20,000 থেকে 38,000।"),
    prompt: "w1-commute",
  }),
  skill(18, "main", {
    why: t("In Part 2 you speak alone. One minute of notes and a simple plan carry you through.", "Part 2-এ একা কথা বলতে হয়। এক মিনিটের note আর সহজ একটা পরিকল্পনাই পার করে দেয়।"),
    points: [
      point("Do not write sentences. Write one or two words for each point on the card.", "Sentence লিখবেন না। Card-এর প্রতিটা point-এর জন্য এক-দুই শব্দ লিখুন।"),
      point("Start at once: I'd like to talk about... Then follow the points, and spend the most time on the last one, explain why.", "সাথে সাথে শুরু করুন: I'd like to talk about... তারপর point ধরে এগোন, আর শেষেরটায়, explain why, সবচেয়ে বেশি সময় দিন।"),
      point("If you get stuck, go back to a detail: what it looked like, what somebody said, what the weather was.", "আটকে গেলে একটা খুঁটিনাটিতে ফিরুন: দেখতে কেমন, কে কী বলল, আবহাওয়া কেমন ছিল।"),
    ],
    practice: `
Which notes are the best for one minute? | grandmother, village, winter, pitha, whole family / I want to talk about a meal that I had last winter in my grandmother's house / food | Single words leave your eyes free and your speech natural. | একটা একটা শব্দে চোখ মুক্ত থাকে, কথাও স্বাভাবিক হয়।
How do you begin? | I'd like to talk about a meal I had last winter. / Hello, my name is Rafi and my topic is meal. / Um, so, I don't know, maybe a meal. | Straight into the subject. | সরাসরি বিষয়ে।
Which point usually needs the most time? | and explain why / where it was / who you were with | The reason has the most to say. | কারণ নিয়েই বলার সবচেয়ে বেশি থাকে।
What made it special ___ that everyone was there. | was / were / is being | What made it special is one thing, in the past. | What made it special একটাই কথা, অতীতে।
You finish after 50 seconds. What can you do? | Add a detail or a feeling about the same subject / Start again from the beginning / Say that you have finished | There is always one more detail. | আরেকটা খুঁটিনাটি সবসময় থাকে।`,
    task: speak([60, 75], ["Describe a meal that you enjoyed. Say what you ate, where you were, who you were with, and why you enjoyed it.", "ভালো লেগেছিল এমন একটা খাবারের কথা বলুন: কী খেয়েছেন, কোথায়, কার সাথে, আর কেন ভালো লেগেছে।"],
      [["I made notes with single words.", "একটা একটা শব্দে note নিয়েছি।"], ["I spoke for at least one minute.", "কমপক্ষে এক মিনিট বলেছি।"], ["The last part was the longest.", "শেষ অংশটা সবচেয়ে লম্বা ছিল।"]],
      "I'd like to talk about a meal I had last winter at my grandmother's house. She lives in a village near Jashore. We had rice, duck curry, and small rice cakes that we call pitha. My parents were there, and my two cousins, so there were eight of us around a small table. Why did I enjoy it so much? Well, the food was wonderful, but it was more than that. We don't often meet, and that evening nobody looked at a phone. My uncle told stories about my father as a boy, and we laughed until it hurt.",
      "গত শীতে দাদির বাড়িতে খাওয়া একটা খাবারের কথা বলতে চাই। তিনি যশোরের কাছে একটা গ্রামে থাকেন। ভাত, হাঁসের মাংস আর পিঠা খেয়েছিলাম। বাবা-মা ছিলেন, দুই চাচাতো ভাইবোনও, ছোট টেবিলে আমরা আটজন। এত ভালো লাগল কেন? খাবার দারুণ ছিল, কিন্তু শুধু তা-ই নয়। আমাদের দেখা কম হয়, আর সেই সন্ধ্যায় কেউ phone-এর দিকে তাকায়নি। চাচা বাবার ছোটবেলার গল্প বললেন, আর আমরা হাসতে হাসতে শেষ।"),
    prompt: "s2-meal",
  }),
  skill(18, "second", {
    why: t("Nearly every Task 1 asks for comparisons. A few sentence patterns cover them all.", "প্রায় সব Task 1-এ তুলনা লাগে। কয়েকটা sentence-এর ছাঁচ দিয়েই সব হয়।"),
    points: [
      point("Two things: bigger than, more expensive than, not as big as.", "দুটো জিনিস: bigger than, more expensive than, not as big as।"),
      point("How much: slightly, considerably, far; twice as many as, three times as much as.", "কতটা: slightly (সামান্য), considerably (বেশ), far (অনেক); twice as many as, three times as much as।", [["Twice as many people chose tea as coffee.", "Coffee-র চেয়ে দ্বিগুণ মানুষ চা বেছেছেন।"]]),
      point("Many and fewer go with things you can count, much and less with things you cannot.", "গোনা যায় এমন জিনিসে many, fewer; গোনা যায় না এমন জিনিসে much, less।"),
    ],
    practice: `
20 people chose A, 10 chose B. ___ as many people chose A as B. | Twice / Two / Double of | Twice as many as. | ঠিক রূপ: twice as many as।
There were ___ cars in 2025 than in 2005. | fewer / less / lesser | You can count cars. | গাড়ি গোনা যায়।
People used ___ water in winter. | less / fewer / few | You cannot count water. | পানি গোনা যায় না।
* Dhaka is more bigger than Sylhet. | =Dhaka is bigger than Sylhet.;Dhaka is much bigger than Sylhet. | One sign of comparison is enough. | তুলনার চিহ্ন একটাই যথেষ্ট।
* The price of rice was higher than wheat. | =The price of rice was higher than that of wheat.;The price of rice was higher than the price of wheat. | Compare price with price: that of. | দামের সাথে দামের তুলনা: that of।
The train is not ___ fast as the plane. | =as;so | Not as ... as. | ঠিক রূপ: not as ... as।`,
    task: write(50, ["Compare your town with another town that you know. Write five sentences, each with a different kind of comparison.", "নিজের শহরের সাথে চেনা আরেকটা শহরের তুলনা করুন। পাঁচটা sentence, প্রতিটায় আলাদা ধরনের তুলনা।"],
      [["I used than at least twice.", "than অন্তত দুবার আছে।"], ["I used as ... as once.", "as ... as একবার আছে।"], ["I did not write more bigger or more cheaper.", "more bigger বা more cheaper লিখিনি।"]],
      "Khulna is much quieter than Dhaka, and the air is cleaner. Houses there are not as expensive as in the capital, so families can live in larger flats. There are fewer jobs, however, and young people earn less. Dhaka has far more universities, hospitals and restaurants. Travelling takes longer in Dhaka, because the traffic is considerably heavier. For me, Khulna is the better place to live, but Dhaka is the better place to work.",
      "খুলনা ঢাকার চেয়ে অনেক শান্ত, বাতাসও পরিষ্কার। বাড়ির দাম রাজধানীর মতো বেশি নয়, তাই পরিবারগুলো বড় flat-এ থাকতে পারে। তবে চাকরি কম, তরুণদের আয়ও কম। ঢাকায় বিশ্ববিদ্যালয়, হাসপাতাল আর restaurant অনেক বেশি। ঢাকায় যাতায়াতে সময় বেশি লাগে, কারণ যানজট বেশ বেশি। আমার কাছে থাকার জন্য খুলনা ভালো, কাজের জন্য ঢাকা।"),
  }),
  skill(20, "main", {
    why: t("A Task 2 essay always has the same skeleton. Once you know it, you only have to think about ideas.", "Task 2 essay-র কাঠামো সবসময় এক। একবার জানলে শুধু ভাবনা নিয়েই ভাবতে হয়।"),
    points: [
      point("1 Introduction: the subject in your own words, and your answer. 2 First main idea. 3 Second main idea. 4 Conclusion: your answer again, in new words.", "১ ভূমিকা: বিষয়টা নিজের ভাষায়, আর আপনার উত্তর। ২ প্রথম মূল ভাবনা। ৩ দ্বিতীয় মূল ভাবনা। ৪ উপসংহার: উত্তরটা আবার, নতুন শব্দে।"),
      point("Each body paragraph has one idea only: point, reason, example, and what follows from it.", "মাঝের প্রতিটা paragraph-এ একটাই ভাবনা: মূল কথা, কারণ, উদাহরণ, আর তার ফল।"),
      point("Plan for five minutes, write for thirty, check for five. 250 words are enough, 290 are plenty.", "পাঁচ মিনিট পরিকল্পনা, ত্রিশ মিনিট লেখা, পাঁচ মিনিট দেখা। 250 শব্দই যথেষ্ট, 290 অনেক।"),
    ],
    practice: `
How many main ideas belong in one body paragraph? | One / Three or four / As many as possible | One idea, well explained. | একটাই, ভালোভাবে বোঝানো।
Which sentence belongs in the conclusion? | In short, the benefits of free museums are greater than their cost. / Another important point is the price of food. / For example, my brother never visits museums. | A conclusion brings no new idea. | উপসংহারে নতুন ভাবনা আসে না।
Where does your opinion appear first? | In the introduction / In the last line / In the second body paragraph | The examiner wants to know it from the start. | Examiner শুরু থেকেই জানতে চান।
What do you leave between two paragraphs? | An empty line / A picture / Nothing at all | So the examiner can see them. | যাতে paragraph আলাদা চেনা যায়।
Put in one word: In ___, I believe that schools should teach cooking. | =conclusion;short | In conclusion, or In short. | In conclusion, বা In short।`,
    task: write(120, ["Question: Should children under twelve have homework? Write a plan of four lines, and then the introduction and one body paragraph.", "প্রশ্ন: বারো বছরের কম বয়সী শিশুদের কি homework থাকা উচিত? চার লাইনের পরিকল্পনা লিখুন, তারপর ভূমিকা আর একটা body paragraph।"],
      [["My plan has one idea for each paragraph.", "পরিকল্পনায় প্রতি paragraph-এ একটা ভাবনা।"], ["The introduction gives my answer.", "ভূমিকায় আমার উত্তর আছে।"], ["The paragraph has a reason and an example.", "Paragraph-এ কারণ আর উদাহরণ আছে।"]],
      "Plan: 1 no homework under twelve, 2 children need play, 3 homework is unfair, 4 conclusion. In many countries, even small children bring home exercises every day. I believe that this should stop, because young children learn more from playing and because homework is not fair. The main reason is that children need time to move and to play. A child who has sat at a desk for six hours is tired, and more writing in the evening does not help. When children build something or play with others, however, they practise language, numbers and patience without noticing it. For instance, my niece learned to count money by playing shop with her friends, not from a worksheet. Free time is therefore not wasted time.",
      "পরিকল্পনা: ১ বারোর নিচে homework নয়, ২ শিশুদের খেলা দরকার, ৩ homework ন্যায্য নয়, ৪ উপসংহার। অনেক দেশে ছোট শিশুরাও রোজ কাজ নিয়ে বাড়ি ফেরে। আমার মতে এটা বন্ধ হওয়া উচিত, কারণ ছোট শিশুরা খেলতে খেলতে বেশি শেখে, আর homework সবার জন্য সমান নয়। মূল কারণ হলো, শিশুদের ছুটোছুটি আর খেলার সময় দরকার। ছয় ঘণ্টা বসে থাকা শিশু ক্লান্ত, সন্ধ্যায় আরও লেখায় লাভ নেই। কিন্তু কিছু বানাতে বা অন্যদের সাথে খেলতে গিয়ে টের না পেয়েই ভাষা, সংখ্যা আর ধৈর্য শেখে। যেমন আমার ভাগনি দোকান-দোকান খেলে টাকা গুনতে শিখেছে, worksheet থেকে নয়। তাই অবসর মানে নষ্ট সময় নয়।"),
    prompt: "w2-homework",
  }),
  skill(20, "second", {
    why: t("Health cards are common and personal. Talk about a habit, not about an illness, if you like.", "স্বাস্থ্যের card প্রায়ই আসে, আর ব্যক্তিগত। চাইলে অসুখ নয়, অভ্যাস নিয়ে বলুন।"),
    points: [
      point("To talk about a habit: I've been doing this for two years. It takes about twenty minutes. I do it before work.", "অভ্যাস নিয়ে বলতে: I've been doing this for two years. It takes about twenty minutes. I do it before work।"),
      point("To talk about a change: I used to feel tired all the time. Now I sleep much better.", "পরিবর্তন নিয়ে বলতে: I used to feel tired all the time. Now I sleep much better।"),
    ],
    practice: `
I ___ (walk) every morning for two years now. | have been walking / am walking / walked | It began two years ago and goes on. | দুই বছর আগে শুরু, এখনও চলছে।
I ___ to drink three cups of coffee a day, but I stopped. | =used | Used to: a past habit that is over. | Used to: অতীতের অভ্যাস, এখন নেই।
It ___ about half an hour. | takes / needs to / goes | We say that something takes time. | সময় লাগে বোঝাতে takes।
* It helps me for sleeping. | =It helps me to sleep.;It helps me sleep. | Help somebody to do something. | Help-এর পরে to + verb, বা শুধু verb।
I feel much ___ since I gave up smoking. | better / good / more good | Good, better, best. | ক্রমটা: good, better, best।`,
    task: speak([60, 90], ["Describe something you do to stay healthy. Say what it is, how often you do it, when you started, and how it helps you.", "সুস্থ থাকতে করেন এমন একটা কাজের কথা বলুন: কী, কত ঘন ঘন, কবে শুরু, আর কীভাবে সাহায্য করে।"],
      [["I used I've been doing or I used to.", "I've been doing বা I used to ব্যবহার করেছি।"], ["I covered all four points.", "চারটা point-ই বলেছি।"], ["I spoke for more than a minute.", "এক মিনিটের বেশি বলেছি।"]],
      "I'd like to tell you about my evening walk. I go out nearly every day after dinner, for about half an hour. I started three years ago, when I had a new job and sat in front of a computer all day. I used to feel tired all the time, and I couldn't sleep. A friend said, just walk, don't buy any equipment. So I did. At first I was bored, but then I began to listen to stories in English, and now I look forward to it. I sleep much better, and some of my best ideas come when I'm walking.",
      "সন্ধ্যার হাঁটার কথা বলতে চাই। রাতের খাবারের পর প্রায় প্রতিদিন আধা ঘণ্টা বের হই। তিন বছর আগে শুরু, তখন নতুন চাকরি, সারা দিন computer-এর সামনে। সবসময় ক্লান্ত লাগত, ঘুম হতো না। এক বন্ধু বলল, শুধু হাঁটো, কিছু কিনতে হবে না। তা-ই করলাম। প্রথমে একঘেয়ে লাগত, পরে English গল্প শুনতে শুরু করলাম, এখন অপেক্ষায় থাকি। ঘুম অনেক ভালো হয়, আর সেরা ভাবনাগুলো হাঁটতে হাঁটতেই আসে।"),
    prompt: "s2-healthy-habit",
  }),
  skill(23, "second", {
    why: t("A story with one clear moment is easier to tell than a list of facts. Examiners remember it too.", "তথ্যের তালিকার চেয়ে একটা স্পষ্ট মুহূর্তের গল্প বলা সহজ। Examiner-ও মনে রাখেন।"),
    points: [
      point("Choose one moment, not a whole holiday. Say what you saw, heard and thought.", "পুরো ছুটি নয়, একটা মুহূর্ত বাছুন। কী দেখলেন, শুনলেন, ভাবলেন বলুন।"),
      point("Use had + third form for what happened before: The train had already left.", "আগে ঘটে যাওয়া কথার জন্য had + তৃতীয় রূপ: The train had already left।"),
    ],
    practice: `
When we arrived, the shop ___ already closed. | =had | It closed before we arrived. | আমরা পৌঁছানোর আগেই বন্ধ হয়েছে।
Which opening is best for "Describe a journey that went wrong"? | The worst journey of my life began with a wrong ticket. / Journeys are very important in our life. / I have many journeys. | It starts the story at once. | গল্পটা সাথে সাথে শুরু হয়।
I couldn't ___ my eyes. | believe / trust to / think | A fixed phrase: I was very surprised. | বাঁধা phrase: খুব অবাক হয়েছিলাম।
In the ___, we had to walk home. | =end | In the end means finally, after problems. | In the end মানে শেষ পর্যন্ত।
* We were reached at midnight. | =We arrived at midnight.;We got there at midnight.;We reached home at midnight. | Reach needs a place, and it takes no were. | Reach-এর পরে জায়গা লাগে, were লাগে না।`,
    task: speak([60, 100], ["Describe a journey that did not go as you had planned. Say where you were going, how, what went wrong, and how you felt afterwards.", "পরিকল্পনামতো হয়নি এমন একটা যাত্রার কথা বলুন: কোথায়, কীভাবে, কী গোলমাল হলো, পরে কেমন লাগল।"],
      [["I told one moment in detail.", "একটা মুহূর্ত খুঁটিয়ে বলেছি।"], ["I used had at least once.", "had অন্তত একবার ব্যবহার করেছি।"], ["I said what I think about it now.", "এখন কী ভাবি তা বলেছি।"]],
      "The worst journey of my life began with a wrong ticket. I was going to my cousin's wedding in Sylhet, and I got to the station feeling very proud, because I was early. Then the man at the gate looked at my ticket and said, \"This is for tomorrow.\" I couldn't believe my eyes. I had clicked on the wrong date. All the trains were full, so I took a night bus, and that bus broke down at two in the morning. We stood by the road for three hours. In the end I arrived an hour before the ceremony, without any sleep and in dirty shoes. At the time I was furious, but now it's the story everybody asks me to tell.",
      "জীবনের সবচেয়ে বাজে যাত্রা শুরু হয়েছিল ভুল ticket দিয়ে। সিলেটে চাচাতো ভাইয়ের বিয়েতে যাচ্ছিলাম, আগে আগে স্টেশনে পৌঁছে বেশ গর্ব হচ্ছিল। গেটের লোকটা ticket দেখে বললেন, এটা তো কালকের। নিজের চোখকে বিশ্বাস হলো না। ভুল তারিখে click করেছিলাম। সব train ভর্তি, তাই রাতের bus নিলাম, রাত দুটোয় সেটা নষ্ট। তিন ঘণ্টা রাস্তায় দাঁড়িয়ে। শেষে অনুষ্ঠানের এক ঘণ্টা আগে পৌঁছালাম, না ঘুমিয়ে, ময়লা জুতোয়। তখন রাগ হয়েছিল, এখন সবাই এই গল্পটাই শুনতে চায়।"),
    prompt: "s2-journey",
  }),
  skill(24, "main", {
    why: t("Line graphs are about change. You need verbs for up and down, and words for how fast.", "Line graph মানে পরিবর্তন। ওঠা-নামার verb লাগবে, আর কত দ্রুত তার শব্দ।"),
    points: [
      point("Up: rise, increase, grow, climb. Down: fall, drop, decline, decrease. Same: remain stable, level off. Top: reach a peak.", "বাড়া: rise, increase, grow, climb। কমা: fall, drop, decline, decrease। একই থাকা: remain stable, level off। চূড়া: reach a peak।", [], {
        table: { head: ["Now", "Past", "With have"], rows: [["rise", "rose", "risen"], ["fall", "fell", "fallen"], ["grow", "grew", "grown"], ["drop", "dropped", "dropped"]] },
      }),
      point("How: slightly, gradually, steadily, sharply, dramatically. A sharp rise and rose sharply say the same.", "কেমন: slightly (সামান্য), gradually (ধীরে), steadily (একটানা), sharply (তীব্র), dramatically (নাটকীয়)। A sharp rise আর rose sharply একই কথা।"),
      point("Prepositions: rose by 10 is the difference, rose to 50 is the new number, from 40 to 50.", "Preposition: rose by 10 মানে পার্থক্য, rose to 50 মানে নতুন সংখ্যা, from 40 to 50।"),
    ],
    practice: `
Sales went from 40 to 50. They rose ___ 10. | by / to / with | The difference. | পার্থক্য।
Sales went from 40 to 50. They rose ___ 50. | to / by / at | The new number. | নতুন সংখ্যা।
There was a ___ fall in prices. | sharp / sharply / sharpness | Before a noun: an adjective. | Noun-এর আগে adjective।
Prices fell ___ . | steadily / steady / steadiness | After a verb: an adverb. | Verb-এর পরে adverb।
The number of visitors ___ (rise) sharply in 2010. | =rose | Rise, rose, risen. | তিন রূপ: rise, rose, risen।
* The price was raised to a peak in May. | =The price reached a peak in May.;The price peaked in May. | A price reaches a peak, or peaks. | দাম চূড়ায় পৌঁছায়: reached a peak, বা peaked।`,
    task: write(80, ["Passengers on a bus line, in thousands: 2000: 20, 2005: 22, 2010: 35, 2015: 34, 2020: 18. Describe the graph: a first sentence, an overview, and the details.", "একটা bus line-এর যাত্রী, হাজারে: 2000: 20, 2005: 22, 2010: 35, 2015: 34, 2020: 18। বর্ণনা দিন: প্রথম sentence, overview, তারপর বিস্তারিত।"],
      [["I used four different verbs for change.", "পরিবর্তনের চারটা আলাদা verb আছে।"], ["by and to are right.", "by আর to ঠিক আছে।"], ["The overview names the peak and the end.", "Overview-তে চূড়া আর শেষ অবস্থা আছে।"]],
      "The graph shows how many people used one bus line between 2000 and 2020. Overall, the number of passengers grew during the first half of the period, but it had fallen below its original level by the end. In 2000, the line carried 20,000 passengers. After a slight rise to 22,000 in 2005, the figure climbed sharply and reached a peak of 35,000 in 2010. It then remained almost stable for five years. Between 2015 and 2020, however, it dropped by 16,000 to only 18,000, the lowest number of all.",
      "Graph-টা দেখায় 2000 থেকে 2020 পর্যন্ত একটা bus line কত মানুষ ব্যবহার করেছে। মোটের ওপর, প্রথম অর্ধেকে যাত্রী বেড়েছে, কিন্তু শেষে শুরুর চেয়েও কমে গেছে। 2000-এ যাত্রী ছিল 20,000। 2005-এ সামান্য বেড়ে 22,000, তারপর দ্রুত উঠে 2010-এ চূড়া, 35,000। পাঁচ বছর প্রায় একই থাকল। কিন্তু 2015 থেকে 2020-এ 16,000 কমে মাত্র 18,000, সবচেয়ে কম।"),
    prompt: "w1-underground",
  }),
  skill(25, "main", {
    why: t("Two minutes feel long. The trick is not to speak faster but to go deeper at two places.", "দুই মিনিট লম্বা মনে হয়। কৌশল দ্রুত বলা নয়, দুই জায়গায় একটু গভীরে যাওয়া।"),
    points: [
      point("Divide the time: 20 seconds for the start, 60 for the story, 40 for why it matters to you.", "সময় ভাগ করুন: শুরু ২০ সেকেন্ড, গল্প ৬০, আপনার কাছে কেন জরুরি ৪০।"),
      point("Go deeper with: What I remember best is... The funny thing was... If I could go back, I would...", "গভীরে যেতে: What I remember best is... The funny thing was... If I could go back, I would..."),
      point("Keep going until the examiner says thank you. Being stopped is normal and costs nothing.", "Examiner thank you না বলা পর্যন্ত বলে যান। থামিয়ে দেওয়া স্বাভাবিক, এতে নম্বর কমে না।"),
    ],
    practice: `
What do you do when the examiner stops you after two minutes? | Nothing. It is normal. / Say sorry and finish your sentence slowly / Ask for more time | The clock decides, not your English. | সময়ের হিসাব, আপনার English-এর দোষ নয়।
If I could go back, I ___ take more photos. | =would | An imagined situation: would. | কল্পনা: would।
Which phrase gives you time to think in a natural way? | Let me think for a second / I have no idea / Repeat please, repeat please | It fills the gap in good English. | ভালো English-এ ফাঁকটা ভরে।
What I remember best ___ the smell of the sea. | is / are / being | What I remember best is one thing. | What I remember best একবচন।
Your talk has one story and lasts 70 seconds. What do you add? | How it changed you, and what you would do differently / A second story about another subject / The same story again | Stay on the card, and go deeper. | Card-এই থাকুন, আরও গভীরে যান।`,
    task: speak([60, 120], ["Describe a teacher who helped you to enjoy a subject. Say who it was, what the subject was, what the lessons were like, and how this teacher changed the way you felt.", "যে শিক্ষক একটা বিষয় ভালো লাগাতে সাহায্য করেছেন তাঁর কথা বলুন: কে, কোন বিষয়, class কেমন ছিল, আর আপনার মনোভাব কীভাবে বদলালেন।"],
      [["I spoke for at least 100 seconds.", "কমপক্ষে ১০০ সেকেন্ড বলেছি।"], ["I used one phrase to go deeper.", "গভীরে যাওয়ার একটা phrase বলেছি।"], ["I covered every point on the card.", "Card-এর সব point বলেছি।"]],
      "I'd like to talk about Mrs Begum, who taught us history when I was fifteen. Before that, history was just a list of dates to me. She never opened the book at the start of a lesson. She'd put an old thing on the table, a coin or a letter, and ask us who might have held it. We'd guess, we'd argue, and only then would she tell us the story behind it. What I remember best is a bus ticket from 1971. She let us think about it for twenty minutes, and nobody in that room was bored. The funny thing was that our marks went up, although we hardly wrote anything down. If I could go back, I'd tell her how much it meant to me. I didn't become a historian, but I still look at old things and wonder who owned them. She taught me to be curious, and I think that's worth more than any date.",
      "বেগম ম্যাডামের কথা বলতে চাই, আমার পনেরো বছর বয়সে ইতিহাস পড়াতেন। তার আগে ইতিহাস মানে ছিল তারিখের তালিকা। তিনি class-এর শুরুতে বই খুলতেন না। টেবিলে পুরোনো একটা জিনিস রাখতেন, মুদ্রা বা চিঠি, আর জিজ্ঞেস করতেন কার হাতে ছিল। আমরা আন্দাজ করতাম, তর্ক করতাম, তারপর তিনি আসল গল্পটা বলতেন। সবচেয়ে মনে আছে 1971 সালের একটা bus ticket। বিশ মিনিট ভাবতে দিয়েছিলেন, কেউ বিরক্ত হয়নি। মজার ব্যাপার, প্রায় কিছু না লিখেও নম্বর বেড়ে গেল। ফিরে যেতে পারলে বলতাম এটা আমার কাছে কতটা। ইতিহাসবিদ হইনি, কিন্তু পুরোনো জিনিস দেখলে এখনও ভাবি কার ছিল। তিনি কৌতূহলী হতে শিখিয়েছেন, যেকোনো তারিখের চেয়ে তার দাম বেশি।"),
    prompt: "s2-teacher",
  }),
  skill(25, "second", {
    why: t("The introduction is the first thing the examiner reads. Two sentences are enough, if the second one gives your answer.", "Examiner সবার আগে ভূমিকা পড়েন। দুটো sentence-ই যথেষ্ট, যদি দ্বিতীয়টায় আপনার উত্তর থাকে।"),
    points: [
      point("Sentence 1: the subject, in your own words. Sentence 2, the thesis: your answer and your two reasons.", "Sentence ১: বিষয়টা, নিজের ভাষায়। Sentence ২, thesis: আপনার উত্তর আর দুটো কারণ।", [["I agree with this view, because it would save money and keep families together.", "আমি এই মতের সাথে একমত, কারণ এতে টাকা বাঁচবে আর পরিবার একসাথে থাকবে।"]]),
      point("Leave out: Nowadays it is a hot topic. Since the beginning of time. I will discuss this essay. They say nothing.", "বাদ দিন: Nowadays it is a hot topic. Since the beginning of time. I will discuss this essay। এগুলোতে কোনো কথা নেই।"),
    ],
    practice: `
Which is a thesis? | I believe that cities should limit cars, because this would make them safer and healthier. / Cars are a hot topic these days. / There are many cars in cities. | It gives an answer and reasons. | উত্তর আর কারণ দুটোই আছে।
The question says "Some people think that zoos should be closed." Which first sentence is best? | It is sometimes argued that there is no place for zoos any more. / Some people think that zoos should be closed. / Zoos were invented a long time ago. | The same subject in other words. | একই বিষয়, অন্য শব্দে।
How long is a good introduction? | Two or three sentences / Half a page / One word | Save your time for the main ideas. | সময়টা মূল ভাবনার জন্য রাখুন।
* In my opinion, I think that schools should be free. | =In my opinion, schools should be free.;I think that schools should be free. | In my opinion and I think say the same thing. | In my opinion আর I think একই কথা।
This essay ___ argue that the benefits are greater. | will / is / has | This essay will argue. | ঠিক রূপ: this essay will argue।`,
    task: write(50, ["Write an introduction for each question. 1: Should exams be taken on computers only? 2: Some people want shops to close on one day a week. Do you agree?", "প্রতিটা প্রশ্নের জন্য একটা ভূমিকা লিখুন। ১: পরীক্ষা কি শুধু computer-এ হওয়া উচিত? ২: কেউ কেউ চান সপ্তাহে এক দিন দোকান বন্ধ থাকুক। আপনি কি একমত?"],
      [["Each introduction has two or three sentences.", "প্রতিটায় দুই-তিনটা sentence।"], ["My answer is clear in each one.", "প্রতিটায় আমার উত্তর পরিষ্কার।"], ["I did not copy the question.", "প্রশ্ন হুবহু নিইনি।"]],
      "1. More and more exams can now be taken on a screen, and some people would like paper to disappear completely. I do not agree, because not every student can type well and because technical problems are still common. 2. It is sometimes suggested that shops should be shut for one day every week. I support this idea, since it gives workers a day with their families and makes city centres quieter.",
      "১. দিন দিন বেশি পরীক্ষা screen-এ দেওয়া যায়, আর কেউ কেউ চান কাগজ একেবারে উঠে যাক। আমি একমত নই, কারণ সব শিক্ষার্থী ভালো type করতে পারে না, আর যান্ত্রিক সমস্যা এখনও হয়। ২. কখনো কখনো প্রস্তাব আসে, সপ্তাহে এক দিন দোকান বন্ধ থাকুক। আমি এটা সমর্থন করি, কারণ এতে কর্মীরা পরিবারের সাথে একটা দিন পান, আর শহরের কেন্দ্র শান্ত থাকে।"),
  }),
  skill(27, "main", {
    why: t("Agree or disagree is the most common kind of essay. You are free to choose a side, but you have to stay there.", "Agree or disagree সবচেয়ে বেশি আসা essay। যেকোনো পক্ষ নিতে পারেন, কিন্তু সেখানেই থাকতে হবে।"),
    points: [
      point("Three honest answers: I completely agree, I completely disagree, or I agree only partly because... All can reach band 8.", "তিনটা সৎ উত্তর: পুরো একমত, পুরো দ্বিমত, বা আংশিক একমত কারণ... তিনটাতেই band 8 সম্ভব।"),
      point("Show the other side in one or two sentences, and answer it: Critics say that... However, ...", "উল্টো দিকটা এক-দুই sentence-এ দেখান, আর জবাব দিন: Critics say that... However, ..."),
      point("Language for to what extent: to a large extent, only in some cases, with one exception.", "To what extent-এর ভাষা: to a large extent, only in some cases, with one exception।"),
    ],
    practice: `
You agree partly. Which thesis is clear? | I agree that phones should be banned in lessons, but not during breaks. / I agree and I disagree. / There are two sides to this question. | It says exactly where the line is. | সীমাটা কোথায় তা ঠিক বলে দেয়।
Critics say that it costs too much. ___, the money comes back within a few years. | However / Because / Such as | However turns to your answer. | However দিয়ে জবাবে ফেরা যায়।
Which sentence changes sides by mistake? | In conclusion, both opinions are right. / In conclusion, I still believe that this is fair. / In short, the idea deserves support. | After agreeing for two paragraphs, this gives up the position. | দুই paragraph একমত থেকে শেষে মত ছেড়ে দেয়।
* I am agree with this statement. | =I agree with this statement. | Agree is a verb: no am. | Agree নিজেই verb: am লাগে না।
* I am totally disagree. | =I totally disagree.;I disagree totally. | The same with disagree. | Disagree-তেও তাই।`,
    task: write(150, ["To what extent do you agree: People who work from home are less useful to their company? Write the introduction, one body paragraph, and a paragraph that answers the other side.", "কতটা একমত: ঘরে বসে কাজ করা কর্মী company-র কম কাজে লাগেন? ভূমিকা, একটা body paragraph, আর উল্টো দিকের জবাব দেয় এমন একটা paragraph লিখুন।"],
      [["My position is the same from start to end.", "শুরু থেকে শেষ একই মত।"], ["The other side gets one or two sentences.", "উল্টো দিক এক-দুই sentence পেয়েছে।"], ["However or nevertheless is used correctly.", "However বা nevertheless ঠিক আছে।"]],
      "It is sometimes said that employees who work from home do less for their company than those who come to the office. I largely disagree, because results matter more than presence, although some tasks do need people in one room. The strongest argument for working at home is concentration. An open office is full of noise, and a question from a colleague can break up half an hour of thinking. At home, a designer or a writer can finish in four hours what would take a whole day at a shared desk. The time saved on the road can be used for work or rest, and a rested employee makes fewer mistakes. Critics say that new ideas appear when people meet by chance at the coffee machine. There is some truth in this. However, one or two days a week in the office are enough for that, and most firms already organise it this way.",
      "কখনো কখনো বলা হয়, ঘরে বসে কাজ করা কর্মী office-এ আসা কর্মীর চেয়ে কম কাজ করেন। আমি মূলত একমত নই, কারণ উপস্থিতির চেয়ে ফলাফল জরুরি, যদিও কিছু কাজে সবাইকে এক ঘরে লাগে। ঘরে কাজের সবচেয়ে বড় যুক্তি মনোযোগ। খোলা office-এ শব্দ, সহকর্মীর এক প্রশ্নে আধা ঘণ্টার ভাবনা ভেঙে যায়। বাসায় একজন designer বা লেখক চার ঘণ্টায় শেষ করেন যা ভাগাভাগির টেবিলে পুরো দিন নিত। রাস্তার বাঁচা সময় কাজে বা বিশ্রামে লাগে, আর বিশ্রাম পাওয়া কর্মী কম ভুল করেন। সমালোচকেরা বলেন, coffee-র পাশে হঠাৎ দেখা হলে নতুন ভাবনা আসে। কথাটায় কিছু সত্যি আছে। তবে তার জন্য সপ্তাহে এক-দুই দিন office-ই যথেষ্ট, আর বেশির ভাগ company এখন তা-ই করে।"),
    prompt: "w2-home-work",
  }),
  skill(27, "second", {
    why: t("Part 1 takes four to five minutes and has about twelve questions. Today you practise the speed.", "Part 1 চার-পাঁচ মিনিটের, প্রায় বারোটা প্রশ্ন। আজ গতিটা practice করবেন।"),
    points: [
      point("Aim for 15 to 25 seconds for each answer. Then stop and look at the examiner.", "প্রতিটা উত্তরে ১৫ থেকে ২৫ সেকেন্ড। তারপর থেমে examiner-এর দিকে তাকান।"),
      point("Answer the tense of the question: Did you... needs the past, Would you... needs would.", "প্রশ্নের কাল ধরে উত্তর দিন: Did you... হলে অতীত, Would you... হলে would।"),
    ],
    practice: `
"Did you enjoy school?" Yes, I ___, especially sport. | did / do / have | Did you: I did. | Did you দিয়ে প্রশ্ন, উত্তরে I did।
"Would you like to live abroad?" | I would, but only for a year or two. / I like, but only for a year. / I lived abroad. | Would you: I would. | Would you দিয়ে প্রশ্ন, উত্তরে I would।
"How often do you read?" | Nearly every night, before I go to sleep. / Since three years. / I read a book yesterday. | How often asks for a habit. | How often মানে কত ঘন ঘন।
"What kind of music do you like?" | Mostly folk music, because I grew up with it. / Yes, I like music. / Music is the food of life. | What kind needs a name. | What kind হলে ধরনের নাম লাগে।
"Is there a park near your home?" | There is, actually. It's small, but I go there a lot. / Yes, it is park. / Park is good for health. | Is there: There is. | Is there দিয়ে প্রশ্ন, উত্তরে There is।`,
    task: speak([10, 120], ["Answer aloud, 20 seconds each: Where do you live? What do you like about it? What did you do last weekend? Would you like to change your job or your course? How often do you see your friends?", "জোরে উত্তর দিন, প্রতিটায় ২০ সেকেন্ড: কোথায় থাকেন? সেখানে কী ভালো লাগে? গত ছুটিতে কী করেছেন? চাকরি বা course বদলাতে চান? বন্ধুদের সাথে কত ঘন ঘন দেখা হয়?"],
      [["I used the same tense as the question.", "প্রশ্নের কালেই উত্তর দিয়েছি।"], ["No answer was longer than half a minute.", "কোনো উত্তর আধা মিনিটের বেশি নয়।"], ["No answer was only one sentence.", "কোনো উত্তর মাত্র এক sentence নয়।"]],
      "I live in Mirpur, in the north of Dhaka, with my wife and her parents. What I like about it is that everything is close, the market, the school, even a small park. Last weekend I didn't do much, to be honest. I slept late, and then we visited my aunt. Would I change my job? Not at the moment. I've only been there for a year, and I'm still learning. And my friends, I see them about twice a month, usually over dinner.",
      "ঢাকার উত্তরে মিরপুরে থাকি, স্ত্রী আর তাঁর বাবা-মায়ের সাথে। ভালো লাগে যে সব কাছে: বাজার, স্কুল, এমনকি ছোট একটা park। গত ছুটিতে সত্যি বলতে তেমন কিছু করিনি। দেরি করে উঠেছি, তারপর খালার বাসায় গেছি। চাকরি বদলাব? এখন না। মাত্র এক বছর হলো, এখনও শিখছি। আর বন্ধুদের সাথে মাসে দুবারের মতো দেখা হয়, সাধারণত রাতের খাবারে।"),
    prompt: "s1-home",
  }),
];
