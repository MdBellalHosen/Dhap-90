import { grammar, point, slip, t } from "./format";

/* Week 9: B2 */

export const GRAMMAR_09 = [
  grammar(49, {
    why: t("Passages are full of them: \"the people living here\", \"the book written in 1900\". Without the rule they look like broken sentences.", "Passage-এ ভরা থাকে: \"the people living here\", \"the book written in 1900\"। নিয়ম না জানলে ভাঙা sentence মনে হয়।"),
    points: [
      point("Active: who or which + verb becomes -ing.", "Active হলে who/which + verb-এর বদলে -ing।", [
        ["the man who is waiting outside = the man waiting outside", "বাইরে যে লোকটা অপেক্ষা করছে"],
        ["students who need help = students needing help", "যেসব student-এর সাহায্য দরকার"],
      ]),
      point("Passive: which is or was + participle becomes the participle alone.", "Passive হলে which is/was বাদ, শুধু past participle থাকে।", [["a bridge which was built in 1900 = a bridge built in 1900", "১৯০০ সালে তৈরি একটা সেতু"]]),
      point("After the first, the last, the only use to.", "The first, the last, the only-র পরে to।", [["She was the first woman to fly alone across the sea.", "তিনিই প্রথম নারী যিনি একা সমুদ্র পাড়ি দিয়ে উড়েছেন।"]]),
    ],
    slips: [
      slip("The people are living here are poor.", "The people living here are poor.", "One sentence, one main verb: are poor.", "এক sentence-এ মূল verb একটাই: are poor।", "The people who live here are poor."),
      slip("The car stealing last night was new.", "The car stolen last night was new.", "The car did not steal. It was stolen.", "গাড়ি চুরি করেনি, চুরি হয়েছে।", "The car that was stolen last night was new."),
    ],
    worked: ["Make it shorter: The languages which are spoken in India are very different.", "The languages spoken in India are very different.", [
      ["Which are spoken is passive.", "Which are spoken হলো passive।"],
      ["Drop which are. Keep the participle.", "Which are বাদ, participle থাকবে।"],
      ["The languages spoken in India.", "তাই: the languages spoken in India।"],
    ]],
    practice: `
The girl ___ next to me is my cousin. | sitting / sat / sits | She is sitting: active. | সে বসে আছে: active।
The food ___ at the party was delicious. | served / serving / was served | It was served: passive. | পরিবেশন করা হয়েছে: passive।
Anyone ___ to join should write to us. | wanting / wanted / wants | Anyone who wants: active. | যে চায়: active।
Neil Armstrong was the first person ___ on the moon. | to walk / walked / walks | After the first use to. | The first-এর পরে to।
Products ___ in this factory are sold abroad. | made / making / are made | They are made: passive. | তৈরি করা হয়: passive।
In "The report published last week shows a fall", the main verb is ___. | shows / published / fall | Published only describes the report. | Published শুধু report-এর বর্ণনা।
The man ___ (stand) by the door is my teacher. | =standing | He is standing: active. | তিনি দাঁড়িয়ে আছেন: active।
* The letter wrote by my father is here. | =The letter written by my father is here. | It was written: participle. | লেখা হয়েছে: past participle।
* Students are studying abroad often miss home. | =Students studying abroad often miss home;Students who are studying abroad often miss home;Students who study abroad often miss home. | The main verb is miss. Drop are. | মূল verb হলো miss। Are বাদ।
* The houses damaging by the storm are empty. | =The houses damaged by the storm are empty. | They were damaged: passive. | ক্ষতি হয়েছে: passive।`,
    use: t("In Reading, when a sentence seems to have two verbs, ask which one you could start with \"which is\". The other is the main verb.", "Reading-এ এক sentence-এ দুই verb মনে হলে দেখুন কোনটার আগে \"which is\" বসে। অন্যটাই মূল verb।"),
  }),
  grammar(50, {
    why: t("They join two actions of the same person without and or because. Band 7 writing uses them now and then.", "একই মানুষের দুই কাজ and বা because ছাড়া জোড়ে। Band 7-এর লেখায় মাঝে মাঝে দেখা যায়।"),
    points: [
      point("-ing for an action at the same time, or for a reason.", "একই সময়ের কাজ বা কারণ বলতে -ing।", [
        ["Feeling tired, she went to bed.", "ক্লান্ত লাগছিল বলে সে শুতে গেল।"],
        ["He sat by the window, reading.", "সে জানালার পাশে বসে পড়ছিল।"],
      ]),
      point("Having + participle for an action that was finished before.", "আগে শেষ হওয়া কাজে having + participle।", [["Having finished the work, they went home.", "কাজ শেষ করে তারা বাড়ি গেল।"]]),
      point("The participle alone for a passive meaning.", "Passive অর্থে শুধু past participle।", [["Written in simple English, the book is easy to read.", "সহজ ইংরেজিতে লেখা বলে বইটা পড়তে সুবিধা।"]]),
      point("Both parts must have the same subject.", "দুই অংশের subject একই হতে হবে।", []),
    ],
    slips: [
      slip("Walking home, the rain started.", "While I was walking home, the rain started.", "The rain was not walking.", "বৃষ্টি হাঁটছিল না।"),
      slip("Having finish my exam, I slept.", "Having finished my exam, I slept.", "Having takes the participle.", "Having-এর পরে past participle।"),
    ],
    worked: ["Join: Because he did not know the way, he asked a policeman.", "Not knowing the way, he asked a policeman.", [
      ["The subject is the same: he, he.", "Subject একই: he, he।"],
      ["Drop because he. Did not know becomes not knowing.", "Because he বাদ। Did not know হয় not knowing।"],
      ["Not goes before the -ing form.", "Not বসে -ing-এর আগে।"],
    ]],
    practice: `
___ hungry, he opened the fridge. | Feeling / Felt / Having feel | It gives the reason, same subject. | কারণ বলছে, subject একই।
Having ___ the letter, she began to cry. | read / reading / to read | Having takes the participle. | Having-এর পরে past participle।
___ by experts, this course is of high quality. | Designed / Designing / Having designed | The course was designed: passive. | Course-টা design করা হয়েছে: passive।
Which one is right? | Looking out of the window, I saw a fox. / Looking out of the window, a fox appeared. / Looking out of the window, there was a fox. | I was looking, so I is the subject. | তাকিয়েছিলাম আমি, তাই subject I।
Not ___ what to say, he kept quiet. | knowing / known / knew | Not + -ing. | Not-এর পরে -ing।
She left the room, ___ the door behind her. | closing / closed / having close | It happens at the same time. | একই সময়ের কাজ।
The factory closed, ___ (leave) five hundred people without work. | =leaving | The result follows with -ing. | ফল বলতে -ing।
* Having ate dinner, we played cards. | =Having eaten dinner, we played cards. | The participle of eat is eaten. | Eat-এর past participle eaten।
* Live in a small town, he knows everybody. | =Living in a small town, he knows everybody. | The reason takes -ing. | কারণ বলতে -ing।
* Compare with last year, sales are higher. | =Compared with last year, sales are higher. | Sales are compared: participle. | তুলনা করা হচ্ছে: participle।`,
    use: t("Two safe ones for Writing: Compared with 2010, ... and Having looked at both sides, I believe ...", "Writing-এর জন্য দুটো নিরাপদ গঠন: Compared with 2010, ... আর Having looked at both sides, I believe ..."),
  }),
  grammar(51, {
    why: t("In conversation people say find out, not discover. Listening and Speaking are full of phrasal verbs.", "কথায় মানুষ discover না বলে find out বলে। Listening আর Speaking phrasal verb-এ ভরা।"),
    points: [
      point("A phrasal verb is a verb and a small word with a new meaning. Learn it as one word.", "Verb আর ছোট একটা শব্দ মিলে নতুন অর্থ। একটা শব্দ হিসেবে শিখুন।", [], {
        table: { head: ["Phrasal verb", "Meaning", "Phrasal verb", "Meaning"], rows: [["find out", "discover", "put off", "delay"], ["give up", "stop trying", "carry out", "do (a plan, a study)"], ["look into", "investigate", "go up, go down", "rise, fall"], ["set up", "start (a business)", "run out of", "have no more"], ["turn down", "refuse", "come up with", "think of (an idea)"]] },
      }),
      point("With many of them the object can go in the middle. A pronoun must go there.", "অনেকগুলোতে object মাঝে বসতে পারে। Pronoun হলে মাঝেই বসতে হয়।", [["Turn the offer down. Turn it down.", "প্রস্তাবটা ফিরিয়ে দিন। ওটা ফিরিয়ে দিন।"]]),
      point("In essays choose the single verb where you can: carry out is fine, but tolerate is better than put up with.", "Essay-তে সম্ভব হলে এক শব্দের verb: carry out চলে, কিন্তু put up with-এর চেয়ে tolerate ভালো।", []),
    ],
    slips: [
      slip("I will call off it.", "I will call it off.", "A pronoun goes in the middle.", "Pronoun বসে মাঝে।"),
      slip("We ran out of from sugar.", "We ran out of sugar.", "Run out of already has its preposition.", "Run out of-এ preposition আগেই আছে।"),
    ],
    worked: ["Listening: \"They had to put off the meeting.\" The meeting was ___.", "delayed", [
      ["Put off does not mean put.", "Put off মানে put নয়।"],
      ["It means to move to a later time.", "মানে পরের সময়ে সরানো।"],
      ["One word: delayed.", "এক শব্দে: delayed (পেছানো হয়েছে)।"],
    ]],
    practice: `
"She turned down the job" means that she ___ it. | refused / lost / started | Turn down means refuse. | Turn down মানে ফিরিয়ে দেওয়া।
Scientists are trying to ___ out why bees are dying. | find / look / give | Find out means discover. | Find out মানে জানতে পারা।
We have run ___ of time. | out / off / up | Run out of means have no more. | Run out of মানে ফুরিয়ে যাওয়া।
He ___ up smoking two years ago. | gave / took / put | Give up means stop. | Give up মানে ছেড়ে দেওয়া।
The police are looking ___ the accident. | into / after / for | Look into means investigate. | Look into মানে তদন্ত করা।
Who will look ___ the children while you are away? | after / into / at | Look after means take care of. | Look after মানে দেখাশোনা।
They came up ___ a clever plan. | =with | Come up with means think of. | Come up with মানে ভেবে বের করা।
* The form is easy. Please fill in it. | =The form is easy. Please fill it in. | It goes in the middle. | It বসে মাঝে।
* The students carried on a survey about food. | =The students carried out a survey about food. | Carry out means do. Carry on means continue. | Carry out মানে করা। Carry on মানে চালিয়ে যাওয়া।
* She grew in a small village and moved away at twenty. | =She grew up in a small village and moved away at twenty. | Grow up means become an adult. | Grow up মানে বড় হওয়া।`,
    use: t("In Listening, the speaker says put off and the question says postponed. Collect such pairs.", "Listening-এ বক্তা বলেন put off, প্রশ্নে থাকে postponed। এমন জোড়া জমান।"),
  }),
  grammar(52, {
    why: t("When somebody does a job for you, English has a special pattern. Bangla shows it inside the verb: kata, katano.", "অন্য কেউ আপনার কাজ করে দিলে English-এ আলাদা গঠন। বাংলায় সেটা verb-এর ভেতরে: কাটা, কাটানো।"),
    points: [
      point("Have or get + object + participle: you do not do it yourself.", "Have বা get + object + participle: কাজটা নিজে করেন না।", [
        ["I cut my hair. I had my hair cut.", "আমি চুল কেটেছি (নিজে)। আমি চুল কাটিয়েছি।"],
        ["We are having the house painted.", "আমরা বাড়ি রং করাচ্ছি।"],
      ]),
      point("If you name the person: have somebody do, get somebody to do.", "মানুষটার নাম বললে: have somebody do, get somebody to do।", [["I had the mechanic check the car. I got him to check it.", "Mechanic-কে দিয়ে গাড়ি দেখালাম।"]]),
      point("Make somebody do means force. Let somebody do means allow.", "Make somebody do মানে বাধ্য করা। Let somebody do মানে করতে দেওয়া।", []),
    ],
    slips: [
      slip("I cut my hair at the salon yesterday.", "I had my hair cut at the salon yesterday.", "The hairdresser cut it, not you.", "কেটেছে নাপিত, আপনি নন।", "I got my hair cut at the salon yesterday."),
      slip("I will have repaired my phone by a shop.", "I will have my phone repaired.", "The object goes before the participle.", "Object বসে participle-এর আগে।", "I will get my phone repaired."),
    ],
    worked: ["A dentist will check my teeth. I will ___ next week.", "have my teeth checked", [
      ["Who checks? The dentist, not I.", "কে দেখবেন? Dentist, আমি নই।"],
      ["Have + object: have my teeth.", "Have + object: have my teeth (আমার দাঁত)।"],
      ["Then the participle: checked.", "তারপর past participle: checked।"],
    ]],
    practice: `
She has her car ___ every weekend. | washed / wash / washing | Have + object + participle. | Have-এর পরে object, তারপর past participle।
We had the roof ___ after the storm. | repaired / repairing / to repair | Somebody repaired it for us. | কেউ আমাদের হয়ে সারিয়েছে।
I got my brother ___ me with the boxes. | to help / help / helping | Get somebody to do. | Get somebody-র পরে to।
The teacher had us ___ the exercise again. | do / to do / done | Have somebody do, without to. | Have somebody-র পরে to ছাড়া verb।
"He had his phone stolen." Who took the phone? | a thief / he himself / his friend for him | The pattern is also used for bad things that happen to you. | খারাপ কিছু ঘটলেও এই গঠন চলে।
My parents made me ___ every evening. | study / to study / studying | After make there is no to. | Make-এর পরে to হয় না।
I need to get this document ___ (translate). | =translated | Get + object + participle. | Get-এর পরে object, তারপর past participle।
* I had cut my hair by a friend. | =I had my hair cut by a friend;I got my hair cut by a friend. | The object goes before the participle. | Object আগে, participle পরে।
* She had the electrician to fix the light. | =She had the electrician fix the light;She got the electrician to fix the light. | Have somebody do, without to. | Have somebody-র পরে to হয় না।
* They are having build a new house. | =They are having a new house built. | Have + object + participle. | Have-এর পরে object, তারপর past participle।`,
    use: t("Part 1 questions about hair, clothes or your home often need it: I usually have my hair cut once a month.", "চুল, কাপড় বা বাড়ি নিয়ে Part 1-এর প্রশ্নে লাগে: I usually have my hair cut once a month।"),
  }),
  grammar(53, {
    why: t("They say that reality is not what you want. In Part 3 they make opinions sound human.", "বাস্তব মনের মতো নয়, সেটা বলতে লাগে। Part 3-এ মতামত জীবন্ত শোনায়।"),
    points: [
      point("About now: wish + past. About the past: wish + had + participle.", "এখন নিয়ে: wish + past। অতীত নিয়ে: wish + had + participle।", [
        ["I wish I had more time.", "ইস, যদি আরও সময় থাকত।"],
        ["I wish I had studied law.", "ইস, যদি আইন পড়তাম।"],
      ]),
      point("About somebody's habit that annoys you: wish + would.", "কারও বিরক্তিকর অভ্যাস নিয়ে: wish + would।", [["I wish they would stop shouting.", "ওরা চেঁচানো থামালে বাঁচি।"]]),
      point("If only is stronger than wish. Would rather + verb says what you prefer; would rather you + past is about another person.", "If only-র জোর wish-এর চেয়ে বেশি। Would rather + verb নিজের পছন্দ; would rather you + past অন্যকে নিয়ে।", [
        ["I would rather walk. I'd rather you didn't smoke here.", "আমি বরং হাঁটব। আপনি এখানে smoke না করলেই ভালো।"],
      ]),
      point("For a real chance use hope, not wish: I hope you pass.", "বাস্তব সম্ভাবনায় hope, wish নয়: I hope you pass।", []),
    ],
    slips: [
      slip("I wish I can speak French.", "I wish I could speak French.", "Wish about now takes the past.", "এখন নিয়ে wish হলে past।"),
      slip("I wish you will pass the exam.", "I hope you will pass the exam.", "It is a real chance, so hope.", "বাস্তব সম্ভাবনা, তাই hope।", "I hope you pass the exam."),
    ],
    worked: ["You did not take the job, and now you are sorry. I wish I ___ the job.", "had taken", [
      ["When? In the past.", "কখনকার কথা? অতীতের।"],
      ["Wish about the past: had + participle.", "অতীত নিয়ে wish: had + participle।"],
      ["Had taken.", "তাই had taken।"],
    ]],
    practice: `
I wish I ___ taller. | were / am / will be | About now: past. | এখন নিয়ে: past।
I wish I ___ harder when I was at school. | had worked / worked / would work | About the past: had + participle. | অতীত নিয়ে: had + participle।
I wish my neighbour ___ playing loud music at night. | would stop / stops / stopping | A habit that annoys you. | বিরক্তিকর অভ্যাস: would।
I ___ you have a good journey. | hope / wish / would rather | It is a real chance. | বাস্তব সম্ভাবনা।
I would rather ___ at home tonight. | stay / to stay / staying | Would rather + plain verb. | Would rather-এর পরে সাদামাটা verb।
If only I ___ his number! I can't call him now. | knew / know / will know | About now: past. | এখন নিয়ে: past।
I'd rather you ___ (not tell) anybody about this. Write two words. | =didn't tell | Another person: would rather + past. | অন্যকে নিয়ে: would rather + past।
* I wish I have a bigger room. | =I wish I had a bigger room. | About now: past. | এখন নিয়ে: past।
* I would rather to go by train. | =I would rather go by train;I'd rather go by train. | No to after would rather. | Would rather-এর পরে to হয় না।
* She wishes she didn't sell her car last year. | =She wishes she hadn't sold her car last year;She wishes she had not sold her car last year. | Last year is past: had + participle. | গত বছরের কথা: had + participle।`,
    use: t("Part 3: \"What would you change about your city?\" I wish there were more trees, and if only the buses came on time!", "Part 3-এ \"What would you change about your city?\" উত্তরে: I wish there were more trees।"),
  }),
  grammar(54, {
    why: t("Repeating the same noun in every sentence sounds poor. These small words point back to it.", "প্রতি sentence-এ একই noun বললে একঘেয়ে লাগে। এই ছোট শব্দগুলো আগের কথার দিকে দেখায়।"),
    points: [
      point("This, these and such + noun point back to an idea.", "This, these, such + noun আগের কথা বোঝায়।", [["Many shops have closed. This trend worries experts.", "অনেক দোকান বন্ধ হয়েছে। এই ধারা বিশেষজ্ঞদের ভাবাচ্ছে।"]]),
      point("One and ones replace something you can count. Do so replaces an action.", "গোনা যায় এমন জিনিসের বদলে one, ones। কাজের বদলে do so।", [
        ["I need a pen. Do you have one?", "একটা কলম দরকার। আছে আপনার কাছে?"],
        ["People who want to vote can do so online.", "যারা ভোট দিতে চান, online-এ দিতে পারেন।"],
      ]),
      point("The former is the first of two, the latter is the second.", "The former দুটোর প্রথমটা, the latter দ্বিতীয়টা।", [["Tea and coffee are both popular, but the latter is more expensive.", "চা আর coffee দুটোই জনপ্রিয়, তবে দ্বিতীয়টা বেশি দামি।"]]),
      point("Be sure that the reader knows what it, they or this means.", "It, they, this বলতে কী বোঝাচ্ছেন তা যেন পাঠক বোঝেন।", []),
    ],
    slips: [
      slip("I don't have a car, but my brother has it.", "I don't have a car, but my brother has one.", "Any car, not the same one: one.", "যেকোনো একটা গাড়ি, একই গাড়ি নয়: one।"),
      slip("Such problem is common.", "Such a problem is common.", "Such takes a with one thing.", "একটা জিনিস হলে such a।", "Such problems are common."),
    ],
    worked: ["Reading: \"Some birds store food for the winter. Those that do so live longer.\" What does \"do so\" mean?", "store food for the winter", [
      ["Do so replaces an action.", "Do so একটা কাজের বদলে।"],
      ["Look back: which action came before?", "পেছনে দেখুন: আগে কোন কাজ?"],
      ["Store food for the winter.", "শীতের খাবার জমানো: store food for the winter।"],
    ]],
    practice: `
My phone is old. I want a new ___. | one / it / that | Any new phone: one. | যেকোনো নতুন ফোন: one।
The city banned cars from the centre. ___ decision made the air cleaner. | This / It / One | This + noun points back. | This + noun আগের কথা বোঝায়।
Rivers and lakes are both important, but the ___ move while the latter stand still. | former / first / one | The former is the first of two: rivers. | দুটোর প্রথমটা: rivers।
You may leave early, but you must ask before doing ___. | so / it is / such | Doing so replaces leaving early. | Doing so মানে আগে চলে যাওয়া।
"The older books are dusty, but the new ___ are clean." | ones / one / them | Books is plural. | Books বহুবচন।
Floods and storms are common. ___ events cost millions. | Such / So / Such a | Events is plural: such, without a. | Events বহুবচন, তাই a ছাড়া such।
"Tigers are losing their forests. They now live in only a few places." They means ___. | =tigers;the tigers | They points back to tigers. | They মানে tigers।
* I lost my umbrella, so I bought it yesterday. | =I lost my umbrella, so I bought one yesterday;I lost my umbrella, so I bought a new one yesterday. | Not the same umbrella: one. | একই ছাতা নয়: one।
* This problems are serious. | =These problems are serious;This problem is serious. | Problems is plural: these. | Problems বহুবচন: these।
* Some people eat meat, and others don't do it so. | =Some people eat meat, and others do not do so;Some people eat meat, and others don't;Some people eat meat, and others don't do so. | Do so, without it. | It ছাড়া do so।`,
    use: t("In Matching Information and in sentence endings, this and they tell you what came before. Follow them back.", "Reading-এ this আর they দেখে পেছনে যান: আগের কোন কথাটা বোঝাচ্ছে? উত্তর প্রায়ই সেখানে।"),
  }),
];
