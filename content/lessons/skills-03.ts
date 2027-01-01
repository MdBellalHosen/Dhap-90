import { point, skill, speak, t, write } from "./format";

/* Weeks 5 to 7: the Writing and Speaking lessons. */

export const SKILLS_03 = [
  skill(30, "second", {
    why: t("Part 3 is no longer about you. It asks what people in general do, and why.", "Part 3 আর আপনাকে নিয়ে নয়। সাধারণভাবে মানুষ কী করে আর কেন, সেটা জানতে চায়।"),
    points: [
      point("Give an opinion, a reason and an example, as in writing, but with spoken phrases: I'd say that..., The main reason is probably..., Take ... for instance.", "লেখার মতোই মত, কারণ, উদাহরণ দিন, তবে মুখের ভাষায়: I'd say that..., The main reason is probably..., Take ... for instance।"),
      point("Speak about groups: people, many families, teenagers, most employers. Not I, I, I.", "দল নিয়ে বলুন: people, many families, teenagers, most employers। শুধু I, I, I নয়।"),
      point("You do not have to be sure. Probably, tend to and might are good English.", "নিশ্চিত হতে হবে না। Probably, tend to, might ভালো English।"),
    ],
    practice: `
"Why do people move to cities?" Which answer suits Part 3? | I'd say mostly for work, because there are few jobs in the villages. / I moved to the city in 2019. / Cities are big. | It is about people, with a reason. | মানুষ নিয়ে, কারণ সহ।
Young people ___ to spend more time online than their parents. | =tend | Tend to: usually do. | Tend to মানে সাধারণত করে থাকে।
Take my village, ___ instance. | =for | For instance means for example. | For instance মানে for example।
Which phrase gives an opinion softly? | I suppose it depends on the family. / It is exactly so. / Everybody knows that. | I suppose leaves room for other views. | I suppose অন্য মতের জায়গা রাখে।
* People is more busy now. | =People are busier now. | People is plural, and busy becomes busier. | People বহুবচন, আর busy থেকে busier।`,
    task: speak([20, 90], ["Who should protect the environment, governments or ordinary people? Give your opinion, two reasons and an example.", "পরিবেশ কে রক্ষা করবে, সরকার নাকি সাধারণ মানুষ? মত, দুটো কারণ আর একটা উদাহরণ দিন।"],
      [["I spoke about people in general.", "সাধারণভাবে মানুষ নিয়ে বলেছি।"], ["I used I'd say or I suppose.", "I'd say বা I suppose ব্যবহার করেছি।"], ["There was one real example.", "একটা বাস্তব উদাহরণ ছিল।"]],
      "I'd say both, but governments have to go first. The main reason is that they make the rules. If it's cheap for a factory to throw waste into a river, it will do that, whatever ordinary people think. Take plastic bags, for instance. When shops had to charge for them, people simply started bringing their own. On the other hand, a law doesn't help much if nobody cares. So I suppose governments open the door, and ordinary people have to walk through it.",
      "বলব দুজনেই, তবে সরকারকে আগে এগোতে হবে। মূল কারণ, নিয়ম তারাই বানায়। নদীতে বর্জ্য ফেলা সস্তা হলে কারখানা তা-ই করবে, সাধারণ মানুষ যা-ই ভাবুক। যেমন plastic ব্যাগ। দোকানে দাম নেওয়া শুরু হতেই মানুষ নিজের ব্যাগ আনতে লাগল। অন্যদিকে, কেউ পরোয়া না করলে আইনেও তেমন কাজ হয় না। তাই মনে হয়, সরকার দরজা খোলে, আর সাধারণ মানুষকে তার ভেতর দিয়ে হাঁটতে হয়।"),
    prompt: "s2-weather-event",
  }),
  skill(31, "main", {
    why: t("Some essays ask two questions, often why and what to do. Half an answer cannot get more than 5 for Task Response.", "কিছু essay-তে দুটো প্রশ্ন থাকে, প্রায়ই কেন আর কী করা যায়। অর্ধেক উত্তরে Task Response 5-এর বেশি হয় না।"),
    points: [
      point("One body paragraph for each question. The introduction says in one sentence what both answers will be.", "প্রতি প্রশ্নের জন্য একটা body paragraph। ভূমিকার এক sentence-এ দুটো উত্তরেরই আভাস দিন।"),
      point("A solution should answer a cause. If the cause is a lack of time, a solution about money does not fit.", "সমাধান যেন কারণের জবাব হয়। কারণ যদি সময়ের অভাব হয়, টাকার সমাধান মেলে না।"),
      point("Language: This is largely due to..., One reason is that..., The most effective step would be to..., This would mean that...", "ভাষা: This is largely due to..., One reason is that..., The most effective step would be to..., This would mean that..."),
    ],
    practice: `
Cause: people do not know how to cook. Which solution fits? | Cooking lessons at school / Cheaper cinema tickets / Longer working days | It answers the cause. | কারণটার জবাব দেয়।
The problem is largely due ___ a lack of parks. | =to | Due to is followed by a noun. | Due to-এর পরে noun।
One reason is ___ flats are expensive. | that / because of / due | One reason is that + a whole sentence. | One reason is that + পুরো sentence।
The most effective step would ___ to lower the price. | =be | Would be. | would-এর পরে মূল রূপ be।
* The reason is because people are busy. | =The reason is that people are busy. | The reason is that, not because. | The reason is that, because নয়।`,
    task: write(150, ["Many young people sleep less than their parents did. Why? What can be done? Write the introduction and both body paragraphs.", "অনেক তরুণ বাবা-মায়ের চেয়ে কম ঘুমায়। কেন? কী করা যায়? ভূমিকা আর দুটো body paragraph লিখুন।"],
      [["Both questions have their own paragraph.", "দুই প্রশ্নেরই নিজের paragraph আছে।"], ["Each solution answers one of my causes.", "প্রতিটা সমাধান কোনো একটা কারণের জবাব।"], ["I used due to or the reason is that.", "due to বা the reason is that আছে।"]],
      "Young adults today go to bed later than any generation before them. This is mainly due to screens and long days, and the solutions have to begin in the same places. The first cause lies on the bedside table. A phone offers films, games and messages without an end, and its light keeps the brain awake. The second cause is work. Many students have classes in the morning and a job in the evening, so sleep is the only thing left to cut. To change this, families could agree on a simple rule: all phones stay in the kitchen after ten. It costs nothing, and it works best when parents follow it too. Universities, for their part, could start lectures later. Where this has been tried, students came to class more often. Neither step would solve the problem completely, but together they would give many young people an extra hour.",
      "আজকের তরুণরা আগের যেকোনো প্রজন্মের চেয়ে দেরিতে ঘুমায়। এর মূল কারণ screen আর লম্বা দিন, আর সমাধানও শুরু হতে হবে সেখানেই। প্রথম কারণ বিছানার পাশের টেবিলে। Phone-এ film, game আর message-এর শেষ নেই, আর তার আলো মস্তিষ্ককে জাগিয়ে রাখে। দ্বিতীয় কারণ কাজ। অনেক শিক্ষার্থীর সকালে class, সন্ধ্যায় চাকরি, তাই কমানোর মতো থাকে শুধু ঘুম। বদলাতে পরিবার একটা সহজ নিয়ম করতে পারে: দশটার পর সব phone রান্নাঘরে। খরচ নেই, বাবা-মা নিজেরাও মানলে সবচেয়ে ভালো কাজ করে। বিশ্ববিদ্যালয় class দেরিতে শুরু করতে পারে। যেখানে চেষ্টা হয়েছে, উপস্থিতি বেড়েছে। কোনোটাতেই পুরো সমাধান নয়, তবে দুটো মিলে অনেকে এক ঘণ্টা বেশি ঘুমাতে পারবে।"),
    prompt: "w2-food-waste",
  }),
  skill(32, "main", {
    why: t("Part 3 likes questions about things that are not real: What would happen if...? Would life be better...?", "Part 3 কল্পনার প্রশ্ন ভালোবাসে: What would happen if...? Would life be better...?"),
    points: [
      point("Use would, could and might. If + past, would + verb: If cars were banned, the air would be cleaner.", "would, could, might ব্যবহার করুন। If + past, would + verb: If cars were banned, the air would be cleaner।"),
      point("For the real future, use will, be likely to, or may: Cities are likely to grow.", "সত্যিকারের ভবিষ্যতের জন্য will, be likely to, may: Cities are likely to grow।"),
      point("Think in two steps: first this would happen, and then that would follow.", "দুই ধাপে ভাবুন: আগে এটা হতো, তারপর তার ফলে ওটা।"),
    ],
    practice: `
If school ___ (start) at ten, children would sleep more. | =started | Imagined: if + past. | কল্পনা: if + past।
If nobody had a car, buses ___ be very full. | would / will / are | The other half takes would. | অন্য অংশে would।
Robots are ___ to do more of our work in the future. | likely / probably / maybe | Be likely to + verb. | ঠিক রূপ: be likely to + verb।
* If I would be rich, I would travel. | =If I were rich, I would travel.;If I was rich, I would travel. | No would in the if half. | If অংশে would বসে না।
"Will people still read books in fifty years?" Which answer shows a real future? | They probably will, though perhaps not on paper. / They would read if they had books. / They read books yesterday. | Will asks for will, probably or may. | Will দিয়ে প্রশ্ন হলে will, probably বা may।`,
    task: speak([20, 100], ["How would life change if everybody had to live without a phone for a month? Talk about families, work and young people.", "সবাইকে এক মাস phone ছাড়া থাকতে হলে জীবন কীভাবে বদলাত? পরিবার, কাজ আর তরুণদের নিয়ে বলুন।"],
      [["I used would in every main sentence.", "প্রতিটা মূল sentence-এ would আছে।"], ["I did not say if ... would.", "if-এর সাথে would বলিনি।"], ["I followed one idea for two steps.", "একটা ভাবনা দুই ধাপ এগিয়েছি।"]],
      "I think the first week would be terrible. People wouldn't know how to find an address or even what time it was. Work would slow down, especially for delivery drivers and journalists. But after that, something interesting might happen. Families would have to talk at dinner, and you'd plan to meet a friend at six and really be there at six, because you couldn't send a message. Young people would probably suffer the most at the beginning, but I suspect they'd also gain the most, because they'd discover what they actually like doing. In the end, most of us would be happy to get our phones back, but we might use them a little less.",
      "মনে হয় প্রথম সপ্তাহটা ভয়াবহ হতো। মানুষ ঠিকানা খুঁজে পেত না, এমনকি কয়টা বাজে তা-ও না। কাজ ধীর হতো, বিশেষ করে delivery driver আর সাংবাদিকদের। কিন্তু তারপর মজার কিছু হতে পারত। রাতের খাবারে পরিবারকে কথা বলতেই হতো, ছয়টায় বন্ধুর সাথে দেখা ঠিক করলে সত্যিই ছয়টায় যেতে হতো, কারণ message পাঠানো যেত না। তরুণরা শুরুতে সবচেয়ে কষ্ট পেত, কিন্তু সম্ভবত লাভও তাদেরই বেশি হতো, কারণ আসলে কী ভালো লাগে তা খুঁজে পেত। শেষে বেশির ভাগই phone ফিরে পেয়ে খুশি হতাম, তবে হয়তো একটু কম ব্যবহার করতাম।"),
  }),
  skill(32, "second", {
    why: t("A body paragraph is where bands are won. One idea, taken four steps further, is better than four ideas.", "Band ওঠে body paragraph-এ। চারটা ভাবনার চেয়ে একটা ভাবনা চার ধাপ এগিয়ে নেওয়া ভালো।"),
    points: [
      point("Step 1, the point. Step 2, explain: this means that. Step 3, an example. Step 4, the result: as a result, therefore.", "ধাপ ১ মূল কথা। ধাপ ২ ব্যাখ্যা: this means that। ধাপ ৩ উদাহরণ। ধাপ ৪ ফল: as a result, therefore।"),
      point("The first sentence tells the examiner what the whole paragraph is about. Everything else has to fit under it.", "প্রথম sentence জানিয়ে দেয় পুরো paragraph কী নিয়ে। বাকি সব তার নিচে মানাতে হবে।"),
    ],
    practice: `
First sentence: "Public libraries help children from poor families." Which sentence does NOT belong? | Libraries are also warm in winter. / Many of these families cannot buy books. / A library card opens hundreds of them for free. | It is true, but it is another idea. | কথাটা সত্যি, কিন্তু অন্য ভাবনা।
Put in one word: This ___ that children can read at home. | =means | It begins the explanation. | ব্যাখ্যা শুরু হয়।
Which word shows a result? | therefore / although / for instance | Therefore means for this reason. | Therefore মানে এই কারণে।
Which is the better example? | In my town, the library lends each child five books for the summer. / Many people like books. / Books are examples of things to read. | It shows who, where and how. | কে, কোথায়, কীভাবে দেখায়।
* As a result the children reads more. | =As a result, the children read more.;As a result, children read more. | Children is plural: read. | Children বহুবচন: read।`,
    task: write(80, ["Write one body paragraph with this first sentence: Learning a musical instrument teaches patience.", "এই প্রথম sentence দিয়ে একটা body paragraph লিখুন: Learning a musical instrument teaches patience."],
      [["I can find all four steps.", "চারটা ধাপই খুঁজে পাই।"], ["No sentence leaves the subject.", "কোনো sentence বিষয়ের বাইরে নয়।"], ["The last sentence says what follows.", "শেষ sentence ফলটা বলে।"]],
      "Learning a musical instrument teaches patience. Nobody can play a song on the first day, and for months the results are painful to hear. This means that a learner has to go on without quick rewards, which is unusual in a world of instant messages. My cousin, for example, needed almost a year before he could play one simple tune on the violin. He told me later that mathematics had become easier for him, because he no longer expected to understand everything at once. Skills like this therefore reach far beyond the music room.",
      "বাদ্যযন্ত্র শেখা ধৈর্য শেখায়। প্রথম দিনেই কেউ গান বাজাতে পারে না, মাসের পর মাস শুনতে কষ্টই হয়। অর্থাৎ দ্রুত পুরস্কার ছাড়াই চালিয়ে যেতে হয়, তাৎক্ষণিক message-এর যুগে যা বিরল। যেমন আমার চাচাতো ভাইয়ের violin-এ একটা সহজ সুর বাজাতে প্রায় এক বছর লেগেছিল। পরে বলেছিল, অঙ্ক তার কাছে সহজ হয়ে গেছে, কারণ সব একবারে বুঝে ফেলার আশা আর করে না। তাই এমন দক্ষতা গানের ঘরের অনেক বাইরেও কাজে লাগে।"),
  }),
  skill(34, "main", {
    why: t("A process has no numbers and no opinions. It needs the passive, the right order, and a count of the stages.", "Process-এ সংখ্যা নেই, মতও নেই। লাগে passive, ঠিক ক্রম, আর ধাপের সংখ্যা।"),
    points: [
      point("Use the present passive when a person or a machine does it: The paper is collected and sorted. Use the active when nature does it: The water rises and cools.", "মানুষ বা machine করলে present passive: The paper is collected and sorted। প্রকৃতি করলে active: The water rises and cools।"),
      point("Overview: how many stages, where it begins and ends, and whether it goes round in a circle.", "Overview: কয়টা ধাপ, কোথায় শুরু ও শেষ, আর চক্রাকারে ঘোরে কিনা।"),
      point("Order: first, next, after that, once it is dry, before it is packed, finally. Use them where the order is not clear by itself, not in every sentence.", "ক্রম: first, next, after that, once it is dry, before it is packed, finally। যেখানে ক্রম স্পষ্ট নয় সেখানে দিন, প্রতি sentence-এ নয়।"),
    ],
    practice: `
The stems ___ in water for two weeks. | are left / leave / are leaving | Somebody leaves them there: passive. | কেউ রেখে দেয়: passive।
The steam ___ the cool glass and becomes water. | touches / is touched / touch | Nature does it: active. | প্রকৃতি করছে: active।
___ the fibres are dry, they are spun into thread. | Once / During / While to | Once means as soon as. | Once মানে হওয়ামাত্র।
Which is the best overview of a process? | The process has eight stages, which begin on the farm and end in the shop. / First the plants are cut. / It is a good way to make bags. | It counts the stages and names the ends. | ধাপ গোনে আর শুরু-শেষ বলে।
* The paper is mix with water. | =The paper is mixed with water. | Is + third form. | Is + তৃতীয় রূপ।
The pulp is pressed flat ___ it is dried. | before / until / unless | Press first, dry later. | আগে চাপ, পরে শুকানো।`,
    task: write(100, ["Describe how tea is made in your home, as if it were a Task 1 process. Use the passive and count the stages.", "আপনার বাসায় চা কীভাবে বানানো হয় তা Task 1-এর process-এর মতো লিখুন। Passive ব্যবহার করুন, ধাপ গুনুন।"],
      [["There is an overview with the number of stages.", "ধাপের সংখ্যাসহ overview আছে।"], ["I used the passive at least four times.", "Passive অন্তত চারবার আছে।"], ["There is no I or you.", "I বা you নেই।"]],
      "The process shows how milk tea is prepared at home. Overall, there are six stages, which begin with boiling the water and end when the tea is served. First, water is heated in a small pan. When it boils, two spoons of black tea are added, and the mixture is left on the fire for about three minutes until it turns dark. After that, milk and sugar are poured in. The tea is then brought to the boil again, and it is stirred all the time so that the milk does not burn. Finally, it is passed through a sieve, which holds back the leaves, and served in small cups.",
      "এই process দেখায় বাসায় কীভাবে দুধ চা বানানো হয়। মোট ছয়টা ধাপ, পানি ফোটানো দিয়ে শুরু, পরিবেশনে শেষ। প্রথমে ছোট পাত্রে পানি গরম করা হয়। ফুটলে দুই চামচ কালো চা দেওয়া হয়, গাঢ় হওয়া পর্যন্ত প্রায় তিন মিনিট আগুনে রাখা হয়। তারপর দুধ আর চিনি ঢালা হয়। আবার ফোটানো হয়, আর দুধ যেন পুড়ে না যায় তাই সারাক্ষণ নাড়া হয়। শেষে ছাঁকনিতে পাতা আটকে রেখে ছোট কাপে পরিবেশন করা হয়।"),
    prompt: "w1-paper",
  }),
  skill(34, "second", {
    why: t("Part 3 grows out of your card. If you talk about a place in Part 2, the questions after it are about nature and travel.", "Part 3 আসে আপনার card থেকেই। Part 2-এ জায়গা নিয়ে বললে পরের প্রশ্ন হয় প্রকৃতি আর ভ্রমণ নিয়ে।"),
    points: [
      point("Useful words: pollution, wildlife, to run out of water, to cut down trees, renewable energy, to have an effect on.", "কাজের শব্দ: pollution (দূষণ), wildlife (বন্যপ্রাণী), run out of water (পানি ফুরানো), cut down trees (গাছ কাটা), renewable energy (নবায়নযোগ্য শক্তি), have an effect on (প্রভাব ফেলা)।"),
      point("Move from your own story to the general question: In my case it was a river, but the same thing is happening in many places.", "নিজের গল্প থেকে সাধারণ প্রশ্নে যান: In my case it was a river, but the same thing is happening in many places।"),
    ],
    practice: `
Many villages are running ___ of clean water. | =out | Run out of: have no more. | Run out of মানে ফুরিয়ে যাওয়া।
Plastic has a terrible effect ___ the sea. | =on | An effect on something. | Effect-এর পরে on।
Too many trees have been cut ___. | =down | Cut down trees. | গাছ কাটা: cut down।
* The people should not to throw rubbish in rivers. | =People should not throw rubbish in rivers.;People should not throw rubbish into rivers. | Should not + verb, and people in general has no the. | Should not + verb, আর সাধারণভাবে মানুষ বোঝাতে the লাগে না।
Which answer goes from the story to the general question? | My river is dirty now, and I think the same is true of most rivers near cities. / My river is dirty. / Rivers are water. | It starts small and becomes general. | ছোট থেকে বড় কথায় যায়।`,
    task: speak([60, 150], ["Describe a natural place you would like to visit again. Then answer: What are the biggest environmental problems in your country?", "আবার যেতে চান এমন একটা প্রাকৃতিক জায়গার কথা বলুন। তারপর উত্তর দিন: আপনার দেশের সবচেয়ে বড় পরিবেশ সমস্যা কী?"],
      [["I spoke for about 90 seconds about the place.", "জায়গাটা নিয়ে প্রায় ৯০ সেকেন্ড বলেছি।"], ["My second answer was about the country, not about me.", "দ্বিতীয় উত্তর দেশ নিয়ে, নিজেকে নিয়ে নয়।"], ["I used three words from the list.", "তালিকার তিনটা শব্দ বলেছি।"]],
      "I'd love to go back to Ratargul, a forest that stands in the water. I went there three years ago with my brother, in the rainy season. You sit in a small wooden boat, and the trees come out of the river all around you. What I remember best is the silence. There was only the sound of the paddle and some birds. As for environmental problems, I'd say water is the biggest one, which sounds strange in a country with so many rivers. But factories still let dirty water run into them, and that has an effect on the fish and on people's health. In the dry months, some villages even run out of clean water.",
      "রাতারগুলে আবার যেতে চাই, পানির ভেতর দাঁড়ানো একটা বন। তিন বছর আগে বর্ষায় ভাইয়ের সাথে গিয়েছিলাম। ছোট কাঠের নৌকায় বসলে চারপাশে নদী থেকে গাছ উঠে এসেছে। সবচেয়ে মনে আছে নীরবতা। শুধু বৈঠার শব্দ আর কিছু পাখি। পরিবেশের সমস্যার কথা বললে, সবচেয়ে বড় বলব পানি, এত নদীর দেশে শুনতে অদ্ভুত লাগলেও। কারখানা এখনও নোংরা পানি নদীতে ফেলে, মাছ আর মানুষের স্বাস্থ্যে তার প্রভাব পড়ে। শুকনো মাসে কিছু গ্রামে পরিষ্কার পানি ফুরিয়েও যায়।"),
    prompt: "s2-clean-place",
  }),
  skill(37, "second", {
    why: t("Cards about objects look easy and end quickly. You need words for what a thing is like, and a story that belongs to it.", "জিনিসের card সহজ মনে হয়, কিন্তু কথা তাড়াতাড়ি ফুরায়। জিনিসটা কেমন তার শব্দ লাগে, আর তার সাথে জড়ানো একটা গল্প।"),
    points: [
      point("Describe: It's made of wood. It's about the size of a hand. It's used for keeping tea hot. It belonged to my father.", "বর্ণনা: It's made of wood। It's about the size of a hand। It's used for keeping tea hot। It belonged to my father।"),
      point("If you forget a word, describe it: the thing you use to open a bottle. That is a skill, not a mistake.", "শব্দ ভুলে গেলে বর্ণনা দিন: the thing you use to open a bottle। এটা ভুল নয়, দক্ষতা।"),
    ],
    practice: `
The box is made ___ glass. | =of | Made of + material. | Made of + উপকরণ।
It is used ___ cutting paper. | =for | Used for + -ing. | ঠিক রূপ: used for + -ing।
The watch ___ to my grandfather. | belonged / was belonging / is belonged | Belong has no -ing form and no passive. | Belong-এর -ing বা passive হয় না।
You forgot the word "umbrella". What can you say? | The thing you carry when it rains / I don't know this word in English / Nothing | Describe it and go on. | বর্ণনা দিয়ে এগিয়ে যান।
* I have this phone since two years. | =I have had this phone for two years. | Have had, and for with a length of time. | Have had, আর সময়ের দৈর্ঘ্যে for।`,
    task: speak([60, 120], ["Describe a thing that you use almost every day. Say what it is, how long you have had it, what you use it for, and how your life would be different without it.", "প্রায় প্রতিদিন ব্যবহার করেন এমন একটা জিনিসের কথা বলুন: কী, কতদিন ধরে আছে, কী কাজে লাগে, না থাকলে জীবন কেমন হতো।"],
      [["I said what it is made of or what it looks like.", "কী দিয়ে তৈরি বা দেখতে কেমন বলেছি।"], ["I used have had.", "have had ব্যবহার করেছি।"], ["The last part used would.", "শেষ অংশে would আছে।"]],
      "I'm going to talk about my bicycle. It's nothing special, just an old blue one with a basket in front. I've had it for about five years. I bought it second-hand from a neighbour who was moving away. I use it for nearly everything: going to work, shopping, and visiting my parents, who live four kilometres away. The basket is the best part, because you can put a whole week's vegetables in it. Without it, I'd have to take the bus, and that would cost me at least an hour a day. But it's more than that. Those twenty minutes in the morning are the only time when nobody can call me. I arrive awake and in a good mood, and I can't say that about the bus.",
      "আমার সাইকেলের কথা বলব। বিশেষ কিছু নয়, সামনে ঝুড়িওয়ালা পুরোনো একটা নীল সাইকেল। প্রায় পাঁচ বছর ধরে আছে। চলে যাচ্ছিলেন এমন এক প্রতিবেশীর কাছ থেকে পুরোনো কিনেছিলাম। প্রায় সব কাজেই লাগে: অফিস, বাজার, চার কিলোমিটার দূরে বাবা-মায়ের বাসা। ঝুড়িটাই সেরা, পুরো সপ্তাহের সবজি ধরে। এটা না থাকলে bus নিতে হতো, দিনে অন্তত এক ঘণ্টা যেত। কিন্তু শুধু তা-ই নয়। সকালের ওই বিশ মিনিটেই কেউ আমাকে ফোন করতে পারে না। চনমনে আর ভালো মেজাজে পৌঁছাই, bus-এ সেটা হয় না।"),
    prompt: "s2-useful-thing",
  }),
  skill(38, "main", {
    why: t("Maps frighten many people because there are no numbers. In fact they only ask three things: what is new, what is gone, what is the same.", "Map দেখে অনেকে ভয় পান, কারণ সংখ্যা নেই। আসলে প্রশ্ন তিনটাই: কী নতুন, কী নেই, কী আগের মতো।"),
    points: [
      point("New: has been built, has been added. Gone: has been removed, was demolished, has been replaced by. Changed: has been extended, has been converted into.", "নতুন: has been built, has been added। নেই: has been removed, was demolished, has been replaced by। বদলেছে: has been extended, has been converted into।"),
      point("Where: in the north-east, to the south of the river, next to, on the site of the old school.", "কোথায়: in the north-east, to the south of the river, next to, on the site of the old school।"),
      point("Then and now: use the present perfect. Two past years: use the past simple. A plan: will be built, is going to be.", "তখন আর এখন: present perfect। দুটো অতীত বছর: past simple। পরিকল্পনা: will be built, is going to be।"),
    ],
    practice: `
1995 and today. A car park ___ built next to the forest. | has been / was been / will be | From the past until now: present perfect. | অতীত থেকে এখন: present perfect।
The plan for next year. A café ___ added. | will be / has been / was | A plan: will be. | পরিকল্পনা: will be।
1980 and 2020. The fish market ___ replaced by restaurants. | was / has been / will be | Both years are over: past simple. | দুটো বছরই শেষ: past simple।
The shop has been converted ___ a hotel. | =into | Convert something into something. | Convert-এর পরে into।
The school is ___ the south of the river. | =to | To the south of: outside it, in that direction. | To the south of মানে তার বাইরে, ওই দিকে।
* They have builded a new bridge. | =They have built a new bridge.;A new bridge has been built. | Build, built, built. | তিন রূপ: build, built, built।`,
    task: write(90, ["Draw or imagine your neighbourhood ten years ago and today. Describe the changes in the style of Task 1, with an overview.", "দশ বছর আগের আর আজকের নিজের এলাকা আঁকুন বা কল্পনা করুন। Overview সহ Task 1-এর ধরনে পরিবর্তনগুলো লিখুন।"],
      [["I said what is new, what is gone and what is the same.", "কী নতুন, কী নেই, কী আগের মতো: তিনটাই বলেছি।"], ["I used has been at least three times.", "has been অন্তত তিনবার আছে।"], ["Every change has a place.", "প্রতিটা পরিবর্তনের জায়গা বলা আছে।"]],
      "The two pictures show the same neighbourhood ten years ago and today. Overall, it has become much more crowded, and nearly all of the open land has disappeared, although the main street and the mosque are still in their old places. The biggest change can be seen in the north, where the football field has been replaced by two blocks of flats. To the east of them, a small supermarket has been built on the site of the old tea stalls. The pond in the south has been made smaller to create space for a road. The school next to the mosque has not been moved, but another floor has been added.",
      "দুটো ছবিতে দশ বছর আগের আর আজকের একই এলাকা। মোটের ওপর, অনেক ঘনবসতি হয়েছে, প্রায় সব খোলা জমি হারিয়ে গেছে, যদিও মূল রাস্তা আর মসজিদ আগের জায়গাতেই। সবচেয়ে বড় পরিবর্তন উত্তরে, football মাঠের জায়গায় দুটো flat-এর building। তার পূর্বে পুরোনো চায়ের দোকানের জায়গায় ছোট supermarket। দক্ষিণের পুকুরটা রাস্তার জন্য ছোট করা হয়েছে। মসজিদের পাশের স্কুল সরানো হয়নি, তবে একতলা বাড়ানো হয়েছে।"),
    prompt: "w1-village",
  }),
  skill(39, "main", {
    why: t("If you begin your answer with the examiner's own words, you show nothing. If you turn them round, you show vocabulary and win time to think.", "Examiner-এর শব্দ দিয়েই উত্তর শুরু করলে কিছু দেখানো হয় না। ঘুরিয়ে বললে শব্দভাণ্ডারও দেখা যায়, ভাবার সময়ও মেলে।"),
    points: [
      point("Change one or two words, not all: Why do people like living near water? People are drawn to rivers and the sea, I think, because...", "সব নয়, এক-দুটো শব্দ বদলান: Why do people like living near water? People are drawn to rivers and the sea, I think, because..."),
      point("Phrases that give you time: That's an interesting question. I've never really thought about that. It depends what you mean by...", "সময় দেয় এমন phrase: That's an interesting question। I've never really thought about that। It depends what you mean by..."),
      point("Use such a phrase once or twice, not before every answer.", "এমন phrase এক-দুবার বলুন, প্রতিটা উত্তরের আগে নয়।"),
    ],
    practice: `
"Is it important to keep old buildings?" Which beginning says it in other words? | I think we should preserve them, yes, because... / It is important to keep old buildings because... / Old buildings, yes. | Preserve means keep. | Preserve মানে keep।
"Why do young people leave the countryside?" Which means the same? | Why do young adults move away from rural areas? / Why do young people like villages? / When did they leave? | Rural areas are the countryside. | Rural areas মানে গ্রামাঞ্চল।
Put in one word: That's an interesting question. I've ___ thought about it before. | =never | Never ... before. | Never ... before মানে আগে কখনো না।
"Are children less active now?" Which beginning is best? | They do seem to move around less, especially in cities. / Children less active now yes. / Are children less active now? Yes. | Move around less is less active. | Move around less মানে less active।
It depends what you ___ by success. | =mean | It buys time and makes the question clearer. | সময় পাওয়া যায়, প্রশ্নও পরিষ্কার হয়।`,
    task: speak([10, 110], ["Answer these three, and begin each answer in your own words: Why do people enjoy shopping? Is it better to work for a large company or a small one? Should parks be free?", "তিনটার উত্তর দিন, প্রতিটা নিজের শব্দে শুরু করুন: মানুষ কেনাকাটা ভালোবাসে কেন? বড় company ভালো নাকি ছোট? Park কি ফ্রি হওয়া উচিত?"],
      [["I did not repeat the question.", "প্রশ্নটা হুবহু বলিনি।"], ["I used one phrase to win time.", "সময় পেতে একটা phrase বলেছি।"], ["Each answer had a reason.", "প্রতিটা উত্তরে কারণ ছিল।"]],
      "I suppose buying things gives people a small feeling of success. You go out with an idea and you come back with a bag, and that's satisfying. The second one, hm, I've never really thought about it. In a big firm you're safer, I'd say, but in a small one you learn more, because you have to do a bit of everything. And public gardens, yes, nobody should have to pay to sit under a tree. In many cities they're the only green place that a family without a car can reach.",
      "মনে হয় কিছু কেনা মানুষকে ছোট একটা সাফল্যের অনুভূতি দেয়। একটা ভাবনা নিয়ে বের হন, ব্যাগ নিয়ে ফেরেন, সেটা তৃপ্তির। দ্বিতীয়টা, হুম, কখনো সেভাবে ভাবিনি। বড় company-তে নিরাপত্তা বেশি, কিন্তু ছোটটায় বেশি শেখা যায়, কারণ সবই একটু একটু করতে হয়। আর park, হ্যাঁ, গাছের নিচে বসতে কারও টাকা লাগা উচিত নয়। অনেক শহরে গাড়ি নেই এমন পরিবারের নাগালে ওটাই একমাত্র সবুজ জায়গা।"),
  }),
  skill(39, "second", {
    why: t("Discuss both views means three things: one view, the other view, and yours. Plan where each of them goes before you write.", "Discuss both views মানে তিনটা কাজ: এক মত, অন্য মত, আর আপনারটা। লেখার আগে ঠিক করুন কোনটা কোথায় যাবে।"),
    points: [
      point("Plan: introduction with your opinion; paragraph for view A; paragraph for view B, usually the one you share; conclusion.", "পরিকল্পনা: নিজের মতসহ ভূমিকা; মত A-র paragraph; মত B-র paragraph, সাধারণত যেটা আপনার; উপসংহার।"),
      point("Write for each view who thinks so and why. A view without a reason is only a sentence from the question.", "প্রতিটা মতের জন্য লিখুন কারা এমন ভাবেন আর কেন। কারণ ছাড়া মত মানে প্রশ্নেরই একটা sentence।"),
    ],
    practice: `
How many opinions must the essay show? | Three: both views and your own / One: your own / Two: the views in the question | Discuss both views and give your own opinion. | দুই মত আর নিজের মত।
Which sentence introduces somebody else's view? | Supporters of this idea argue that it is fairer. / I am sure that it is fairer. / It is fairer. | Supporters argue: it is their opinion. | Supporters argue মানে মতটা তাদের।
Where can your own opinion appear? | In the introduction and again in the conclusion / Only in the title / Nowhere | From the start, so that it is clear. | শুরু থেকেই, যাতে পরিষ্কার থাকে।
Those who ___ (prefer) paper say that it is easier to read. | =prefer | Those who is plural. | Those who বহুবচন।
Put in one word: Others, on the other ___, believe that... | =hand | On the other hand. | ঠিক রূপ: on the other hand।`,
    task: write(60, ["Plan this essay in note form, not in sentences: Some people want taller buildings in the centre. Others want new areas around the city. Discuss both views and give your opinion.", "এই essay-র পরিকল্পনা note আকারে লিখুন, পুরো sentence নয়: কেউ কেন্দ্রে উঁচু building চান, কেউ শহরের চারপাশে নতুন এলাকা। দুই মত আলোচনা করুন, নিজের মত দিন।"],
      [["Each view has two reasons.", "প্রতিটা মতের দুটো কারণ আছে।"], ["My own opinion is in the plan.", "পরিকল্পনায় আমার মত আছে।"], ["The plan took less than five minutes.", "পরিকল্পনায় পাঁচ মিনিটের কম লেগেছে।"]],
      "Introduction: cities grow, two ways, I prefer up. View A, out: people want gardens, houses are cheaper there, children can play. But: long journeys, farmland is lost. View B, up, my view: one road and one water pipe serve many homes, people can walk to work, green land stays green. Example: a street with shops below and flats above is alive in the evening. Answer to critics: tower blocks feel cold only when there are no parks between them. Conclusion: build higher near stations, keep the land around the city.",
      "ভূমিকা: শহর বাড়ে, দুই পথ, আমার পছন্দ ওপরে। মত A, চারপাশে: মানুষ বাগান চায়, বাড়ি সস্তা, শিশুরা খেলতে পারে। কিন্তু: লম্বা যাতায়াত, ফসলের জমি যায়। মত B, ওপরে, আমার মত: এক রাস্তা আর এক পানির পাইপে অনেক বাসা, হেঁটে কাজে যাওয়া যায়, সবুজ জমি সবুজই থাকে। উদাহরণ: নিচে দোকান, ওপরে flat, সন্ধ্যায়ও রাস্তা জেগে থাকে। সমালোচনার জবাব: মাঝে park না থাকলে তবেই উঁচু building ঠান্ডা লাগে। উপসংহার: স্টেশনের কাছে উঁচু করুন, শহরের চারপাশের জমি রাখুন।"),
  }),
  skill(41, "main", {
    why: t("Today the plan becomes a whole essay. The hard part is to be fair to a view that you do not share.", "আজ পরিকল্পনা পুরো essay হবে। কঠিন অংশ হলো, যে মত আপনার নয় তার প্রতিও ন্যায্য থাকা।"),
    points: [
      point("Reporting words: argue, claim, point out, believe, feel. Point out means it is true, claim leaves it open.", "মত জানানোর শব্দ: argue, claim, point out, believe, feel। Point out মানে কথাটা সত্যি, claim মানে নিশ্চিত নয়।"),
      point("Move from one view to the other with one clear sentence: Against this, others point out that...", "এক মত থেকে আরেকটায় যেতে একটা পরিষ্কার sentence: Against this, others point out that..."),
      point("Say why you choose your side. In my view, the second argument is stronger, because...", "কেন আপনার পক্ষটা বেছেছেন বলুন: In my view, the second argument is stronger, because..."),
    ],
    practice: `
You agree that the fact is true. Which verb fits? | point out / claim / pretend | Point out introduces a fact. | Point out দিয়ে সত্যি তথ্য আসে।
Which sentence moves to the other view? | Against this, others point out that prisons are expensive. / Another example is my uncle. / In conclusion, both are right. | It names a new group with a new view. | নতুন দল, নতুন মত।
Some people ___ that thieves should go to prison. | argue / discuss / tell | Argue that. We discuss something, without that. | Argue that। Discuss-এর পরে that বসে না।
* I will discuss about both views. | =I will discuss both views. | Discuss takes no about. | Discuss-এর পরে about লাগে না।
The second argument is ___ (strong), because it looks at the causes. | =stronger | Two things: stronger. | দুটোর তুলনা: stronger।`,
    task: write(180, ["Write the essay that you planned, or this one: Some people get the news from people they follow online. Others trust only newspapers and television. Discuss both views and give your own opinion.", "যে essay-র পরিকল্পনা করেছেন সেটা লিখুন, বা এটা: কেউ online-এ যাদের follow করেন তাদের কাছ থেকে খবর নেন, কেউ শুধু পত্রিকা আর television বিশ্বাস করেন। দুই মত আলোচনা করুন, নিজের মত দিন।"],
      [["Both views have a paragraph with reasons.", "দুই মতেরই কারণসহ paragraph আছে।"], ["The reader knows which view is mine.", "কোনটা আমার মত পাঠক বোঝেন।"], ["I did not write discuss about.", "discuss about লিখিনি।"]],
      "When a city runs out of space, it can grow upwards or outwards. Both ideas have their supporters, and although I understand the wish for a garden, I believe that building higher is the wiser choice. Those who want new districts around the city often think of families. Houses at the edge are cheaper, the air is better, and children have somewhere to play. They also point out that many people simply do not enjoy living on the twentieth floor. These are real advantages, but they have a price. Every new district needs its own roads, pipes and buses, and the people who live there may lose two hours a day on the way to work. Others argue that taller buildings use the city better. One street can serve a thousand homes, shops have customers all day, and the fields outside the city remain. In my view, this second argument is stronger, because lost farmland never comes back. Tall blocks can feel cold, it is true, but usually only where planners forgot to put trees and benches between them. In conclusion, cities should build higher, above all near stations, and protect the land around them.",
      "শহরের জায়গা ফুরালে সে ওপরে বাড়তে পারে, বা চারপাশে। দুটোরই সমর্থক আছে, আর বাগানের ইচ্ছেটা বুঝলেও আমার মতে উঁচু করাই বুদ্ধিমানের। যাঁরা চারপাশে নতুন এলাকা চান তাঁরা প্রায়ই পরিবারের কথা ভাবেন। প্রান্তের বাড়ি সস্তা, বাতাস ভালো, শিশুদের খেলার জায়গা আছে। তাঁরা এটাও বলেন যে বিশতলায় থাকতে অনেকেরই ভালো লাগে না। সুবিধাগুলো সত্যি, কিন্তু তার দাম আছে। প্রতিটা নতুন এলাকায় রাস্তা, পাইপ আর bus লাগে, আর বাসিন্দারা দিনে দুই ঘণ্টা পথে হারাতে পারেন। অন্যরা বলেন, উঁচু building শহরকে ভালোভাবে কাজে লাগায়। এক রাস্তায় হাজার বাসা, দোকানে সারা দিন ক্রেতা, আর শহরের বাইরের মাঠ টিকে থাকে। আমার মতে দ্বিতীয় যুক্তিটাই শক্ত, কারণ হারানো ফসলের জমি আর ফেরে না। উঁচু building ঠান্ডা লাগতে পারে ঠিক, তবে সাধারণত যেখানে মাঝে গাছ আর বেঞ্চ দিতে ভুলে গেছে। শেষ কথা, শহরের উচিত উঁচু করা, বিশেষ করে স্টেশনের কাছে, আর চারপাশের জমি রক্ষা করা।"),
    prompt: "w2-news-source",
  }),
  skill(41, "second", {
    why: t("Technology comes up in nearly every interview. Have an opinion on phones, online learning and artificial intelligence ready.", "প্রায় প্রতিটা interview-তে প্রযুক্তি আসে। Phone, online পড়া আর artificial intelligence নিয়ে মত তৈরি রাখুন।"),
    points: [
      point("Useful words: a device, to rely on, to keep up with, out of date, face to face, privacy, to replace.", "কাজের শব্দ: device (যন্ত্র), rely on (ভরসা করা), keep up with (তাল মেলানো), out of date (সেকেলে), face to face (মুখোমুখি), privacy (গোপনীয়তা), replace (জায়গা নেওয়া)।"),
      point("Balance two sides quickly: It saves time, but it also means that...", "দ্রুত দুই দিক দেখান: It saves time, but it also means that..."),
    ],
    practice: `
Older people sometimes find it hard to keep ___ with new apps. | =up | Keep up with. | তাল মেলানো: keep up with।
We rely ___ our phones for everything. | =on | Rely on. | ভরসা করা: rely on।
I prefer talking face ___ face. | =to | Face to face. | মুখোমুখি: face to face।
"Will computers replace teachers?" Which answer balances two sides? | They can explain things patiently, but they can't tell when a child is sad. / Yes, they will. / Computers are machines. | One strength and one limit. | একটা শক্তি, একটা সীমা।
* The technology has made our life more easy. | =Technology has made our lives easier.;Technology has made our life easier. | Technology in general has no the, and easy becomes easier. | সাধারণভাবে technology-র আগে the নয়, আর easy থেকে easier।`,
    task: speak([15, 110], ["Answer: Do older people find new technology difficult? Does technology give us more free time or less? Should children learn to write computer programs?", "উত্তর দিন: বয়স্কদের কাছে কি নতুন প্রযুক্তি কঠিন? প্রযুক্তিতে অবসর বাড়ে না কমে? শিশুদের কি program লেখা শেখা উচিত?"],
      [["Each answer showed two sides or a reason.", "প্রতিটা উত্তরে দুই দিক বা কারণ ছিল।"], ["I used three words from the list.", "তালিকার তিনটা শব্দ বলেছি।"]],
      "Some do, but I don't think it's about age. My grandmother learned video calls in a day, because she wanted to see her grandchildren. People learn a device quickly when they have a reason. As for free time, it should give us more, but in fact we fill it at once. My emails reach me at the dinner table, so the office never really closes. And programming, yes, I'd teach the basics to everyone, not because they'll all become engineers, but because it shows you how to break a big problem into small steps.",
      "কারও কারও কাছে, তবে আমার মনে হয় না এটা বয়সের ব্যাপার। দাদি এক দিনে video call শিখেছেন, কারণ নাতি-নাতনিদের দেখতে চেয়েছিলেন। কারণ থাকলে মানুষ যন্ত্র দ্রুত শেখে। অবসরের কথা বললে, বাড়ার কথা, কিন্তু আমরা সাথে সাথে ভরে ফেলি। Email খাবার টেবিলেও পৌঁছায়, তাই office আসলে কখনো বন্ধ হয় না। আর programming, হ্যাঁ, সবাইকে গোড়ার দিকটা শেখাতাম, সবাই engineer হবে বলে নয়, বড় সমস্যাকে ছোট ধাপে ভাঙতে শেখায় বলে।"),
    prompt: "s2-news",
  }),
  skill(44, "second", {
    why: t("A decision is a good subject, because it has tension: two ways, and only one can be chosen.", "সিদ্ধান্ত ভালো বিষয়, কারণ এতে টান আছে: দুটো পথ, বাছতে হবে একটা।"),
    points: [
      point("Show the two sides: On the one hand I wanted to..., on the other hand... I was torn between ... and ...", "দুই দিক দেখান: On the one hand I wanted to..., on the other hand... I was torn between ... and ..."),
      point("Look back: Looking back, I think it was the right decision. If I had stayed, I would never have met...", "পেছনে তাকান: Looking back, I think it was the right decision. If I had stayed, I would never have met..."),
    ],
    practice: `
I was torn ___ two jobs. | =between | Torn between two things. | দুইয়ের মাঝে দোটানা: torn between।
In the end I ___ up my mind. | =made | Make up your mind: decide. | Make up your mind মানে সিদ্ধান্ত নেওয়া।
If I had stayed at home, I ___ have met my wife. | would never / will never / never | The past was different: would have. | অতীত অন্য রকম হলে: would have।
Looking ___, I am glad that I did it. | =back | Looking back: thinking of the past. | Looking back মানে পেছন ফিরে দেখলে।
* I decided to not go. | =I decided not to go. | Not comes before to. | Not বসে to-এর আগে।`,
    task: speak([60, 120], ["Describe a difficult decision that you made. Say what you had to decide, who you talked to, what you decided, and why it was difficult.", "আপনার নেওয়া একটা কঠিন সিদ্ধান্তের কথা বলুন: কী ঠিক করতে হয়েছিল, কার সাথে কথা বলেছেন, কী ঠিক করলেন, কেন কঠিন ছিল।"],
      [["I showed both sides of the decision.", "সিদ্ধান্তের দুই দিক দেখিয়েছি।"], ["I used if I had.", "if I had ব্যবহার করেছি।"], ["I said what I think about it today.", "আজ কী ভাবি তা বলেছি।"]],
      "The hardest decision I ever made was to leave a safe job. I was working in a bank, and everybody in my family was proud of me. But I spent my evenings learning to write programs, and I was much happier then than during the day. So I was torn between what was safe and what I enjoyed. I talked to my father first, and he was quiet for a long time. Then he said, \"Try it for a year. The bank will still be there.\" That helped me to make up my mind. I left in January, with enough money for eight months. It was difficult because I wasn't only deciding for myself; my parents depended on my salary. Looking back, I'm glad I did it. If I had stayed, I would always have wondered.",
      "জীবনের সবচেয়ে কঠিন সিদ্ধান্ত ছিল নিরাপদ চাকরি ছাড়া। Bank-এ কাজ করতাম, পরিবারের সবাই গর্বিত। কিন্তু সন্ধ্যায় program লেখা শিখতাম, আর দিনের চেয়ে তখনই বেশি খুশি থাকতাম। তাই নিরাপদ আর ভালো লাগার মাঝে দোটানায় ছিলাম। আগে বাবার সাথে কথা বললাম, তিনি অনেকক্ষণ চুপ। তারপর বললেন, এক বছর চেষ্টা করো, bank তো থাকবেই। তাতেই মন ঠিক হলো। জানুয়ারিতে ছাড়লাম, হাতে আট মাসের টাকা। কঠিন ছিল কারণ শুধু নিজের জন্য ঠিক করছিলাম না, বাবা-মা আমার বেতনে চলতেন। পেছন ফিরে দেখলে খুশি যে করেছি। থেকে গেলে সারা জীবন ভাবতাম।"),
    prompt: "s2-decision",
  }),
  skill(45, "main", {
    why: t("There are two questions that look alike. \"What are the advantages and disadvantages\" wants both. \"Do the advantages outweigh\" wants both and a decision.", "দেখতে এক রকম দুটো প্রশ্ন আছে। \"What are the advantages and disadvantages\" দুটোই চায়। \"Do the advantages outweigh\" দুটোর সাথে একটা রায়ও চায়।"),
    points: [
      point("Read the last line twice and underline outweigh. If it is there, your introduction has to say yes or no.", "শেষ লাইনটা দুবার পড়ুন, outweigh-এ দাগ দিন। থাকলে ভূমিকায় হ্যাঁ বা না বলতেই হবে।"),
      point("Give the weight: a minor drawback, a serious disadvantage, by far the greatest benefit.", "ওজন বলুন: a minor drawback (ছোট অসুবিধা), a serious disadvantage (বড় অসুবিধা), by far the greatest benefit (সবচেয়ে বড় সুবিধা)।"),
      point("Other words for advantage: benefit, strength, a point in its favour. For disadvantage: drawback, weakness, downside.", "Advantage-এর অন্য শব্দ: benefit, strength, a point in its favour। Disadvantage-এর: drawback, weakness, downside।"),
    ],
    practice: `
"Do the advantages outweigh the disadvantages?" Which thesis answers it? | Although there are some drawbacks, I believe the benefits are greater. / There are many advantages and disadvantages. / This essay is about advantages. | It decides. | রায় দেয়।
A drawback that does not matter much is a ___ drawback. | minor / major / serious | Minor is small. | Minor মানে ছোট।
The benefits ___ the risks. | outweigh / outweighs / are outweigh | Benefits is plural. | Benefits বহুবচন।
Which word does NOT mean disadvantage? | strength / downside / drawback | A strength is a good point. | Strength মানে ভালো দিক।
* One of the biggest advantage is the price. | =One of the biggest advantages is the price. | One of the + plural. | One of the + বহুবচন।`,
    task: write(150, ["Some countries plan to stop using cash. Do the advantages outweigh the disadvantages? Write the introduction, one paragraph for each side, and one sentence of conclusion.", "কিছু দেশ নগদ টাকা বন্ধ করতে চায়। সুবিধা কি অসুবিধার চেয়ে বেশি? ভূমিকা, দুই দিকের একটা করে paragraph, আর এক sentence-এ উপসংহার লিখুন।"],
      [["My introduction says yes or no.", "ভূমিকায় হ্যাঁ বা না আছে।"], ["I said how important each point is.", "প্রতিটা কথার গুরুত্ব বলেছি।"], ["I used two other words for advantage or disadvantage.", "advantage বা disadvantage-এর দুটো অন্য শব্দ আছে।"]],
      "A few governments would like to do without coins and notes. While this would make life easier for many people, I believe that the drawbacks are more serious at the moment. The greatest benefit is convenience. A payment by phone takes a second, nobody has to look for change, and shops no longer keep large sums that could be stolen. Governments also gain, because income that is paid digitally is harder to hide from the tax office. On the other side, the change would hit the weakest first. My grandmother does not own a smartphone, and in her village the signal disappears whenever it rains. For her, a country without cash would be a country without shopping. A further downside is that a power cut could stop all trade for hours. In short, digital payment should be encouraged, but for now cash must remain possible, so that nobody is left behind.",
      "কিছু সরকার মুদ্রা আর নোট ছাড়াই চলতে চায়। অনেকের জীবন সহজ হলেও, এই মুহূর্তে অসুবিধাগুলোই বেশি গুরুতর বলে মনে করি। সবচেয়ে বড় সুবিধা আরাম। Phone-এ এক সেকেন্ডে টাকা দেওয়া যায়, খুচরা খুঁজতে হয় না, দোকানে চুরির মতো বড় অঙ্কও থাকে না। সরকারেরও লাভ, কারণ digital আয় কর অফিস থেকে লুকানো কঠিন। অন্যদিকে, পরিবর্তনটা আগে আঘাত করবে দুর্বলদের। দাদির smartphone নেই, আর তাঁর গ্রামে বৃষ্টি হলেই signal যায়। তাঁর কাছে নগদ ছাড়া দেশ মানে কেনাকাটা ছাড়া দেশ। আরেকটা অসুবিধা, বিদ্যুৎ গেলে ঘণ্টার পর ঘণ্টা সব কেনাবেচা থেমে যেতে পারে। সংক্ষেপে, digital লেনদেনে উৎসাহ দেওয়া উচিত, তবে কেউ পেছনে না পড়া পর্যন্ত নগদ থাকা চাই।"),
    prompt: "w2-online-degree",
  }),
  skill(46, "main", {
    why: t("Many Part 3 questions compare: past and present, young and old, city and village. A clear comparison shows grammar and ideas at once.", "Part 3-এর অনেক প্রশ্নে তুলনা: আগে-এখন, তরুণ-বয়স্ক, শহর-গ্রাম। পরিষ্কার তুলনায় grammar আর ভাবনা একসাথে দেখা যায়।"),
    points: [
      point("Put both sides in one sentence: Older people save money, whereas younger people tend to spend it on experiences.", "এক sentence-এ দুই দিক রাখুন: Older people save money, whereas younger people tend to spend it on experiences।"),
      point("For the past: used to, in those days. For now: these days, nowadays. The biggest difference is that...", "অতীতের জন্য used to, in those days। এখনকার জন্য these days, nowadays। The biggest difference is that..."),
      point("Be careful with everybody and nobody. Most, many, on the whole are safer and truer.", "Everybody আর nobody-তে সাবধান। Most, many, on the whole নিরাপদ আর বেশি সত্যি।"),
    ],
    practice: `
People ___ write letters, but now they send messages. | used to / use to / are used to | A habit of the past. | অতীতের অভ্যাস।
City life is fast, ___ life in a village is much calmer. | whereas / because / so | It sets two sides against each other. | দুই দিক মুখোমুখি রাখে।
Which is the safest sentence? | Most young people prefer to text. / Every young person prefers to text. / No old person uses a phone. | Most is hard to prove wrong. | Most ভুল প্রমাণ করা কঠিন।
The biggest difference is ___ families are smaller now. | =that | The difference is that + sentence. | The difference is that-এর পরে পুরো sentence।
* In compare to the past, people live longer. | =Compared to the past, people live longer.;Compared with the past, people live longer.;In comparison with the past, people live longer.;In comparison to the past, people live longer. | Compared to, or in comparison with. | Compared to, বা in comparison with।`,
    task: speak([20, 110], ["Compare: How has teaching changed since your parents were at school? Are people in cities less helpful than people in villages?", "তুলনা করুন: বাবা-মায়ের সময়ের তুলনায় পড়ানো কীভাবে বদলেছে? শহরের মানুষ কি গ্রামের মানুষের চেয়ে কম সাহায্য করে?"],
      [["I used whereas or while.", "whereas বা while বলেছি।"], ["I used used to correctly.", "used to ঠিকভাবে বলেছি।"], ["I did not say that everybody is the same.", "সবাই একই রকম এমন বলিনি।"]],
      "It's changed a lot. My father says that his teachers used to talk and the pupils used to copy, whereas now children are expected to ask questions. The biggest difference, I think, is that teachers are no longer the only source of knowledge. Some of them find that hard. As for the second question, people often say that villagers are kinder, and on the whole there's some truth in it. In a village you know that you'll see the same person tomorrow. In a city you probably won't. But I've been helped by strangers in Dhaka more than once, so I'd say city people are just busier, not colder.",
      "অনেক বদলেছে। বাবা বলেন, তাঁর শিক্ষকেরা বলতেন আর ছাত্ররা লিখত, অথচ এখন শিশুদের প্রশ্ন করার কথা। সবচেয়ে বড় তফাত, শিক্ষক আর জ্ঞানের একমাত্র উৎস নন। কেউ কেউ এতে কষ্ট পান। দ্বিতীয় প্রশ্নে, লোকে বলে গ্রামের মানুষ বেশি দয়ালু, মোটের ওপর কিছুটা সত্যি। গ্রামে জানেন কাল আবার দেখা হবে। শহরে সম্ভবত হবে না। তবে ঢাকায় অচেনা মানুষ আমাকে একাধিকবার সাহায্য করেছেন, তাই বলব শহরের মানুষ শুধু ব্যস্ত, নির্দয় নয়।"),
  }),
  skill(46, "second", {
    why: t("Pie charts show parts of a whole. The language is always the same: accounts for, makes up, the largest share.", "Pie chart পুরোটার অংশ দেখায়। ভাষা সবসময় এক: accounts for, makes up, the largest share।"),
    points: [
      point("Food accounts for 38% of the budget. Housing makes up a fifth. Together they represent more than half.", "Food accounts for 38% of the budget. Housing makes up a fifth. Together they represent more than half। অর্থাৎ অংশ বোঝাতে accounts for, makes up, represent।"),
      point("Use fractions beside per cent: a quarter, a third, just under half, the vast majority.", "শতকরার পাশে ভগ্নাংশ দিন: a quarter, a third, just under half, the vast majority।"),
      point("With two pies, compare the same slice across both, and start with the one that changed the most.", "দুটো pie থাকলে একই অংশ দুটোতে মেলান, আর সবচেয়ে বেশি বদলানোটা দিয়ে শুরু করুন।"),
    ],
    practice: `
Food ___ for 38% of the money. | accounts / makes / takes | Account for. | অংশ বোঝাতে account for।
Housing makes ___ a fifth of the total. | =up | Make up: form a part. | Make up মানে অংশ গঠন করা।
33% is about a ___. | =third | One third is 33.3%. | এক-তৃতীয়াংশ 33.3%।
48% is | just under half / the vast majority / a small minority | A little less than 50%. | 50%-এর একটু কম।
The share of food ___ by more than half, from 38% to 17%. | fell / rose / made up | 17 is less than half of 38. | 17, 38-এর অর্ধেকেরও কম।`,
    task: write(70, ["How students pay for college. 1995: family 60%, loan 15%, own work 25%. 2025: family 35%, loan 40%, own work 25%. Compare the two years.", "শিক্ষার্থীরা কীভাবে college-এর খরচ দেয়। 1995: পরিবার 60%, ঋণ 15%, নিজের কাজ 25%। 2025: পরিবার 35%, ঋণ 40%, নিজের কাজ 25%। দুই বছরের তুলনা করুন।"],
      [["I used accounts for or makes up.", "accounts for বা makes up আছে।"], ["I used a fraction.", "একটা ভগ্নাংশ আছে।"], ["I said what stayed the same.", "কী একই থেকেছে বলেছি।"]],
      "The charts compare the ways in which students paid for college in 1995 and in 2025. Overall, families lost their leading role, and loans became the most important source of money. In 1995, parents covered 60% of the costs, four times as much as loans, which made up only 15%. Thirty years later, the share of loans had risen to 40%, while the contribution of families had dropped to just over a third. The only figure that did not change was students' own work, which accounted for exactly a quarter in both years.",
      "Chart দুটো 1995 আর 2025 সালে শিক্ষার্থীরা কীভাবে college-এর খরচ দিয়েছে তার তুলনা করে। মোটের ওপর, পরিবার প্রধান ভূমিকা হারিয়েছে, আর ঋণ হয়েছে সবচেয়ে বড় উৎস। 1995-এ বাবা-মা 60% দিতেন, ঋণের চার গুণ, ঋণ ছিল মাত্র 15%। ত্রিশ বছর পর ঋণ বেড়ে 40%, আর পরিবারের ভাগ কমে এক-তৃতীয়াংশের একটু বেশি। একমাত্র যা বদলায়নি তা শিক্ষার্থীর নিজের কাজ, দুই বছরেই ঠিক এক-চতুর্থাংশ।"),
    prompt: "w1-spending",
  }),
  skill(48, "main", {
    why: t("Positive or negative development asks for a judgement about a change. Describe the change first, then judge its effects.", "Positive or negative development একটা পরিবর্তনের বিচার চায়। আগে পরিবর্তনটা বলুন, তারপর তার ফল বিচার করুন।"),
    points: [
      point("You can say: positive, negative, or mainly positive with one danger. Say it in the introduction.", "বলতে পারেন: ভালো, খারাপ, বা মূলত ভালো তবে একটা ঝুঁকি আছে। ভূমিকাতেই বলুন।"),
      point("Ask who wins and who loses: children, workers, the state, the environment. Each group can be a paragraph.", "ভাবুন কার লাভ, কার ক্ষতি: শিশু, কর্মী, রাষ্ট্র, পরিবেশ। প্রতিটা দল একটা paragraph হতে পারে।"),
      point("Language: I regard this as a welcome change. This trend is worrying, because... provided that...", "ভাষা: I regard this as a welcome change. This trend is worrying, because... provided that... (শর্ত থাকলে)"),
    ],
    practice: `
Which sentence judges a development? | I regard this as a positive change, especially for women. / More women work today. / The number has doubled. | It gives a judgement. | রায় দেয়।
It is a good idea, ___ that parents agree. | =provided;providing | Provided that means only if. | Provided that মানে শর্ত হলো।
This trend is ___, because children move less and less. | worrying / worried / worry | The trend makes us worried: worrying. | যা চিন্তায় ফেলে তা worrying।
Who can be a group in such an essay? | workers, families, the state / firstly, secondly, thirdly / 2005, 2015, 2025 | Groups that win or lose. | যাদের লাভ বা ক্ষতি হয়।
* This development have both good and bad sides. | =This development has both good and bad sides. | This development is singular. | This development একবচন।`,
    task: write(160, ["In many cities people order meals several times a week and rarely cook. Is this positive or negative? Write the introduction and two paragraphs, one for each group that is affected.", "অনেক শহরে মানুষ সপ্তাহে কয়েকবার খাবার order করে, রান্না প্রায় করেই না। এটা ভালো না খারাপ? ভূমিকা আর দুটো paragraph লিখুন, প্রতিটা একটা দল নিয়ে যাদের ওপর প্রভাব পড়ে।"],
      [["My judgement is in the introduction.", "ভূমিকায় আমার রায় আছে।"], ["Each paragraph is about one group.", "প্রতিটা paragraph এক দল নিয়ে।"], ["I used worrying or welcome.", "worrying বা welcome আছে।"]],
      "In large cities, the kitchen is slowly turning into a place where deliveries are unpacked. Although this saves time, I regard it as a negative development, because it harms both health and the people who carry the food. Families are the first to be affected. A restaurant meal usually contains more salt and oil than anything cooked at home, and customers rarely know what is in it. When this happens once a month, it is a treat; when it happens four times a week, it becomes a diet. Children who never see vegetables being washed and cut also grow up without a skill that they will need all their lives. The second group is the riders. They bring hot food through heavy traffic for very little money, and many have no insurance if they fall. The low price of a delivered meal is therefore paid by somebody else. Ordering food is a welcome help on a difficult day, but as a way of life it costs more than it seems.",
      "বড় শহরে রান্নাঘর ধীরে ধীরে delivery খোলার জায়গা হয়ে যাচ্ছে। সময় বাঁচলেও এটাকে খারাপ পরিবর্তন মনে করি, কারণ স্বাস্থ্য আর যারা খাবার বয়ে আনে দুয়েরই ক্ষতি। আগে প্রভাব পড়ে পরিবারে। Restaurant-এর খাবারে সাধারণত ঘরের চেয়ে বেশি লবণ আর তেল, আর ক্রেতা প্রায়ই জানেন না ভেতরে কী আছে। মাসে একবার হলে আনন্দ, সপ্তাহে চারবার হলে খাদ্যাভ্যাস। সবজি ধোয়া-কাটা না দেখে বড় হওয়া শিশু এমন একটা দক্ষতা পায় না যা সারা জীবন লাগবে। দ্বিতীয় দল rider-রা। অল্প টাকায় ভারী যানজটে গরম খাবার আনেন, পড়ে গেলে অনেকের বীমা নেই। তাই সস্তা খাবারের দাম দেয় অন্য কেউ। কঠিন দিনে খাবার order করা স্বস্তির, কিন্তু জীবনযাপনের ধরন হিসেবে খরচ দেখতে যতটা মনে হয় তার চেয়ে বেশি।"),
    prompt: "w2-fathers-home",
  }),
  skill(48, "second", {
    why: t("Crime and law sound difficult, but you only need a small set of words and a calm opinion.", "অপরাধ আর আইন কঠিন শোনায়, কিন্তু লাগে অল্প কিছু শব্দ আর একটা শান্ত মত।"),
    points: [
      point("Useful words: to break the law, to commit a crime, a fine, a prison sentence, to prevent, a victim, community work.", "কাজের শব্দ: break the law (আইন ভাঙা), commit a crime (অপরাধ করা), a fine (জরিমানা), a prison sentence (কারাদণ্ড), prevent (ঠেকানো), a victim (ভুক্তভোগী), community work (সমাজসেবা)।"),
      point("Speak about causes and prevention, not only about punishment.", "শুধু শাস্তি নয়, কারণ আর ঠেকানো নিয়েও বলুন।"),
    ],
    practice: `
He had to pay a ___ for parking on the pavement. | =fine | Money that you pay as a punishment. | শাস্তি হিসেবে দেওয়া টাকা।
People who ___ crimes are often very young. | commit / make / do | We commit a crime. | অপরাধের সাথে commit বসে।
Better street lights can ___ crime. | =prevent;reduce | Stop it before it happens. | ঘটার আগেই থামানো।
Which answer goes deeper? | Punishment alone doesn't help if young people have no job when they come out. / Criminals are bad. / Prison is a building. | It looks at what happens next. | পরে কী হয় সেটাও দেখে।
* The police has caught the thief. | =The police have caught the thief. | Police is plural. | Police বহুবচন।`,
    task: speak([20, 110], ["Answer: Why do societies need rules? Are strict punishments the best way to stop crime? Is it ever right to break a rule?", "উত্তর দিন: সমাজে নিয়ম লাগে কেন? কড়া শাস্তি কি অপরাধ থামানোর সেরা উপায়? কখনো কি নিয়ম ভাঙা ঠিক?"],
      [["I used four words from the list.", "তালিকার চারটা শব্দ বলেছি।"], ["I spoke about causes, not only punishment.", "শুধু শাস্তি নয়, কারণও বলেছি।"], ["I gave an example for the last question.", "শেষ প্রশ্নে উদাহরণ দিয়েছি।"]],
      "Without rules, the strongest person would always win, so I'd say they protect the weak. Take traffic: if nobody stopped at a red light, old people could never cross the road. As for punishment, I don't think it's enough to make it stricter. Many people who commit a crime are sure that they won't be caught, so they don't think about the sentence at all. Jobs and good schools probably prevent more crime than prisons do. And is it ever right to break a rule? Sometimes, yes. If a driver goes through a red light to get somebody to hospital, I wouldn't want him to pay a fine.",
      "নিয়ম না থাকলে সবসময় সবচেয়ে শক্তিশালী জিতত, তাই বলব নিয়ম দুর্বলকে বাঁচায়। যেমন রাস্তা: লাল বাতিতে কেউ না থামলে বয়স্করা কখনো পার হতে পারতেন না। শাস্তির কথা বললে, আরও কড়া করাই যথেষ্ট মনে হয় না। যারা অপরাধ করে তাদের অনেকে নিশ্চিত যে ধরা পড়বে না, তাই শাস্তির কথা ভাবেই না। কাজ আর ভালো স্কুল সম্ভবত জেলের চেয়ে বেশি অপরাধ ঠেকায়। আর কখনো কি নিয়ম ভাঙা ঠিক? মাঝে মাঝে, হ্যাঁ। কাউকে হাসপাতালে নিতে driver লাল বাতি পার হলে চাইব না তিনি জরিমানা দিন।"),
    prompt: "s2-rule",
  }),
];
