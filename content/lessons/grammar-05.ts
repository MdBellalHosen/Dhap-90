import { grammar, point, slip, t } from "./format";

/* Week 5: B1 */

export const GRAMMAR_05 = [
  grammar(25, {
    why: t("It shows which of two past events came first. Stories become clear.", "অতীতের দুই ঘটনার কোনটা আগে তা দেখায়। গল্প পরিষ্কার হয়।"),
    points: [
      point("Past perfect is had + past participle, for every person.", "Past perfect মানে had + past participle, সবার জন্য একই।", [["The train had left.", "ট্রেন চলে গিয়েছিল।"]]),
      point("Use it for the earlier event when you already talk about the past.", "অতীতের কথা বলতে বলতে তারও আগের ঘটনায় এটা লাগে।", [["When we arrived, the train had left.", "আমরা পৌঁছানোর আগেই ট্রেন চলে গিয়েছিল।"]]),
      point("If you tell events in order, past simple is enough. Before and after also show the order.", "ঘটনা ক্রমে বললে past simple-ই যথেষ্ট। Before, after দিয়েও ক্রম বোঝা যায়।", [["He locked the door and left.", "সে দরজায় তালা দিয়ে চলে গেল।"]]),
    ],
    slips: [
      slip("When I reached, the class started already.", "When I arrived, the class had already started.", "The class started first. Reach also needs a place after it.", "Class আগে শুরু হয়েছিল। Reach-এর পরে জায়গার নাম লাগে।"),
      slip("I had went home.", "I had gone home.", "Had takes the participle: gone.", "Had-এর পরে participle: gone।", "I went home."),
    ],
    worked: ["She couldn't pay because she ___ (forget) her purse.", "had forgotten", [
      ["Which came first? She forgot the purse at home.", "কোনটা আগে? বাসায় ব্যাগ ভুলে আসা।"],
      ["Then she could not pay.", "তারপর টাকা দিতে পারল না।"],
      ["The earlier one takes had: had forgotten.", "আগেরটায় had: had forgotten।"],
    ]],
    practice: `
The film ___ when we got there, so we missed the beginning. | had started / started / has started | It started before we got there. | আমরা পৌঁছানোর আগে শুরু হয়েছিল।
I didn't watch the film because I ___ it before. | had seen / saw / have seen | I saw it earlier. | আগেই দেখা ছিল।
She was sad because she ___ her job. | had lost / loses / has lost | The job went first, then she was sad. | আগে চাকরি গেছে, তারপর মন খারাপ।
He had never ___ snow until he went to Japan. | seen / saw / see | Had takes the participle. | Had-এর পরে past participle।
He got up, had breakfast and ___ to work. | went / had gone / has gone | The events are told in order. | ঘটনাগুলো ক্রমে বলা।
By 2010 the city ___ (grow) to two million people. | =had grown | By 2010 means before that year. | By 2010 মানে তার আগেই।
When I opened the fridge, somebody ___ (eat) my cake. | =had eaten | It was eaten before I opened it. | খোলার আগেই খাওয়া শেষ।
* After he had ate, he slept. | =After he had eaten, he slept. | The participle of eat is eaten. | Eat-এর past participle eaten।
* I was late, and the bus has left already. | =I was late, and the bus had left already;I was late, and the bus had already left. | The story is in the past: had. | গল্প অতীতে, তাই had।
* They had not finish when I called. | =They had not finished when I called;They hadn't finished when I called. | Had takes the participle. | Had-এর পরে past participle।`,
    use: t("In Part 2, one past perfect is a strong point: I was nervous because I had never spoken in public before.", "Part 2-তে একটা past perfect-ই ভালো ছাপ ফেলে: I was nervous because I had never spoken in public before।"),
  }),
  grammar(26, {
    why: t("It answers \"how long\" and shows that an activity goes on. After this lesson you have met all the main tenses.", "\"কতদিন ধরে\" বলতে লাগে, কাজটা এখনও চলছে বোঝায়। এই lesson-এর পর মূল সব tense শেখা হয়ে গেল।"),
    points: [
      point("Have or has + been + verb-ing. Use it for an activity that began earlier and goes on, or has just stopped.", "Have বা has + been + verb-ing। আগে শুরু হয়ে চলছে, বা এইমাত্র থামল এমন কাজ।", [
        ["I have been waiting for an hour.", "এক ঘণ্টা ধরে অপেক্ষা করছি।"],
      ]),
      point("The simple form counts results. The continuous form looks at the activity and its length.", "Simple গোনে ফল। Continuous দেখে কাজটা আর কতক্ষণ।", [
        ["I have written three emails. I have been writing emails all morning.", "তিনটা email লিখেছি। সারা সকাল email লিখছি।"],
      ]),
      point("All tenses at a glance.", "এক নজরে সব tense।", [], {
        table: { head: ["Tense", "Sign words", "Example"], rows: [["present simple", "usually, every day", "She works."], ["present continuous", "now, these days", "She is working."], ["present perfect", "ever, since, so far", "She has worked."], ["present perfect continuous", "for, all day", "She has been working."], ["past simple", "yesterday, ago", "She worked."], ["past continuous", "while, at that moment", "She was working."], ["past perfect", "before that, by then", "She had worked."]] },
      }),
    ],
    slips: [
      slip("I am waiting for you since morning.", "I have been waiting for you since morning.", "Since needs the perfect.", "Since থাকলে perfect লাগে।"),
      slip("I have been knowing her for years.", "I have known her for years.", "Know is a state, so there is no -ing.", "Know একটা অবস্থা, তাই -ing হয় না।"),
    ],
    worked: ["Your eyes are red. ___ you ___ (cry)?", "Have, been crying", [
      ["You see a result now: red eyes.", "এখন ফল দেখছেন: লাল চোখ।"],
      ["The activity was a little earlier and had some length.", "কাজটা একটু আগে, কিছুক্ষণ ধরে।"],
      ["So: Have you been crying?", "তাই: Have you been crying?"],
    ]],
    practice: `
She ___ English for five years, and she still is. | has been studying / studies / studied | It began earlier and goes on. | আগে শুরু, এখনও চলছে।
I ___ five cups of tea today. | have drunk / have been drinking / am drinking | You count the result. | ফল গুনছেন: পাঁচ কাপ।
It has been ___ all day, and the streets are under water. | raining / rained / rain | The activity goes on all day. | সারাদিন ধরে কাজটা চলছে।
How long have you ___ for the bus? | been waiting / waited / waiting | The question is about length. | প্রশ্নটা কতক্ষণ নিয়ে।
I ___ him since school. | have known / have been knowing / know | Know is a state. | Know একটা অবস্থা।
While I ___ to work, I saw an accident. | was driving / drove / have driven | It was going on at that moment. | সেই সময় কাজটা চলছিল।
They ___ (build) this bridge since 2023, and it is not ready yet. | =have been building;have been constructing | The work goes on. | কাজ এখনও চলছে।
* He has been work here since May. | =He has been working here since May. | After been the verb needs -ing. | Been-এর পরে verb-এ -ing।
* We are living in this house for ten years. | =We have been living in this house for ten years;We have lived in this house for ten years. | For ten years needs the perfect. | For ten years থাকলে perfect।
* I have been finishing the report. | =I have finished the report. | Finishing is a result, not a long activity. | শেষ করা একটা ফল, লম্বা কাজ নয়।`,
    use: t("Make your own sentence for each of the seven tenses in the table today. All of them about your study.", "Table-এর সাতটা tense দিয়ে আজ নিজের পড়াশোনা নিয়ে সাতটা sentence বানান।"),
  }),
  grammar(27, {
    why: t("If is the heart of Task 2: if this happens, that follows.", "Task 2-র প্রাণ if: এটা হলে ওটা হবে।"),
    points: [
      point("Zero conditional is for what is always true: present, present.", "Zero conditional সবসময় সত্য এমন কিছুতে: দুই দিকেই present।", [["If you heat ice, it melts.", "বরফ গরম করলে গলে।"]]),
      point("First conditional is for a real chance in the future: present after if, will in the other part.", "First conditional ভবিষ্যতের বাস্তব সম্ভাবনায়: if-এর পরে present, অন্য অংশে will।", [["If it rains, we will stay at home.", "বৃষ্টি হলে আমরা বাসায় থাকব।"]]),
      point("Put a comma when the if part comes first. Can, may and should can stand in place of will.", "If অংশ আগে এলে comma দিন। Will-এর জায়গায় can, may, should-ও বসে।", [["You may fail if you don't practise.", "Practice না করলে fail করতে পারেন।"]]),
      point("The same rule goes for when, as soon as, until and before: no will after them.", "When, as soon as, until, before-এর পরেও একই নিয়ম: will নয়।", [["I will call you when I arrive.", "পৌঁছে ফোন করব।"]]),
    ],
    slips: [
      slip("If it will rain, we will stay.", "If it rains, we will stay.", "No will after if.", "If-এর পরে will হয় না।"),
      slip("I will tell him when he will come.", "I will tell him when he comes.", "No will after when.", "When-এর পরে will হয় না।"),
    ],
    worked: ["If governments ___ (invest) in trains, fewer people ___ (drive).", "invest, will drive", [
      ["It is a real chance in the future: first conditional.", "ভবিষ্যতের বাস্তব সম্ভাবনা: first conditional।"],
      ["After if: present. Governments invest.", "If-এর পরে present: governments invest।"],
      ["The result: will drive.", "ফল: will drive।"],
    ]],
    practice: `
If you ___ water to 100 degrees, it boils. | heat / will heat / heated | It is always true. | সবসময় সত্য: present।
If she ___ hard, she will pass. | works / will work / worked | After if: present. | If-এর পরে present।
We will miss the train if we ___ hurry. | don't / won't / didn't | After if: present. | If-এর পরে present।
Plants die if they ___ no light. | get / will get / got | It is a fact. | এটা একটা সত্য।
If prices rise, people ___ less. | will buy / bought / would bought | It is the result in the future. | ভবিষ্যতের ফল।
I'll phone you as soon as I ___ home. | get / will get / got | No will after as soon as. | As soon as-এর পরে will হয় না।
If you ___ (not) leave now, you will be late. | =do not;don't | After if: present. | If-এর পরে present।
* If he will ask me, I will help him. | =If he asks me, I will help him. | No will after if. | If-এর পরে will হয় না।
* When I will finish my degree, I will look for a job. | =When I finish my degree, I will look for a job. | No will after when. | When-এর পরে will হয় না।
* If the weather is good we going out. | =If the weather is good, we will go out;If the weather is good, we go out. | The result needs will go. | ফলের অংশে will go।`,
    use: t("Write one if sentence in every body paragraph: If schools teach cooking, children will eat better.", "প্রতিটা body paragraph-এ একটা if sentence দিন: If schools teach cooking, children will eat better।"),
  }),
  grammar(28, {
    why: t("Part 3 asks about imagined things: What would happen if...?", "Part 3-এ কল্পনার প্রশ্ন আসে: What would happen if...?"),
    points: [
      point("Second conditional is for what is not real now, or not likely: past after if, would in the other part.", "এখন সত্যি নয় বা হওয়ার কথা নয় এমন কিছু: if-এর পরে past, অন্য অংশে would।", [
        ["If I had more time, I would learn music.", "সময় বেশি থাকলে গান শিখতাম (কিন্তু নেই)।"],
      ]),
      point("The form is past, but the meaning is now or the future.", "দেখতে past, কিন্তু অর্থ এখনকার বা ভবিষ্যতের।", [["If cars were free, the roads would be full.", "গাড়ি বিনামূল্যে হলে রাস্তা ভরে যেত।"]]),
      point("With be, were is used for everybody in careful English: If I were you...", "Be থাকলে সতর্ক ইংরেজিতে সবার সাথে were: If I were you...", [["If I were you, I would take the job.", "আপনার জায়গায় হলে চাকরিটা নিতাম।"]]),
    ],
    slips: [
      slip("If I would be rich, I would travel.", "If I were rich, I would travel.", "No would after if.", "If-এর পরে would হয় না।", "If I was rich, I would travel."),
      slip("If I know the answer, I would tell you.", "If I knew the answer, I would tell you.", "It is not real, so use the past.", "সত্যি নয়, তাই past।", "If I know the answer, I will tell you."),
    ],
    worked: ["If public transport ___ (be) free, more people ___ (use) it.", "were, would use", [
      ["Is it free now? No, we imagine it.", "এখন কি বিনামূল্যে? না, কল্পনা করছি।"],
      ["After if: past. Were.", "If-এর পরে past: were।"],
      ["The other part: would use.", "অন্য অংশে: would use।"],
    ]],
    practice: `
If I ___ a car, I would drive to work. | had / have / would have | It is not real now, so past. | এখন সত্যি নয়, তাই past।
What would you do if you ___ a million dollars? | won / win / would win | It is not likely, so past. | হওয়ার কথা নয়, তাই past।
If I were you, I ___ talk to the teacher. | would / will / am | The other part takes would. | অন্য অংশে would।
He ___ be healthier if he didn't smoke. | would / will / did | He smokes, so we imagine. | তিনি smoke করেন, তাই এটা কল্পনা।
If everyone ___ a tree, our cities would be cooler. | planted / plants / would plant | We imagine it. | কল্পনা করছি, তাই past।
If it ___ tomorrow, we will cancel the trip. | rains / rained / would rain | This is a real chance: will cancel. | এটা বাস্তব সম্ভাবনা: will cancel দেখে বুঝুন।
If she ___ (know) his number, she would call him. | =knew | She does not know it. | সে জানে না, তাই past।
* If I would have time, I would help you. | =If I had time, I would help you. | No would after if. | If-এর পরে would হয় না।
* If I was you, I will accept the offer. | =If I were you, I would accept the offer;If I was you, I would accept the offer. | The other part takes would. | অন্য অংশে would।
* What you would do if you lost your phone? | =What would you do if you lost your phone? | In a question would goes before you. | প্রশ্নে would আগে, তারপর you।`,
    use: t("In Part 3, answer \"What would happen if...\" with would in every sentence, not will.", "Part 3-এ \"What would happen if...\"-এর উত্তরে সব sentence-এ would দিন, will নয়।"),
  }),
  grammar(29, {
    why: t("Use it when the action matters more than the person. Reading passages are full of it.", "কে করল তার চেয়ে কাজটা জরুরি হলে passive। Reading passage-এ ভরা থাকে।"),
    points: [
      point("Passive is be + past participle. The object of the active sentence becomes the subject.", "Passive মানে be + past participle। Active-এর object হয়ে যায় subject।", [
        ["People grow tea in Sylhet. Tea is grown in Sylhet.", "মানুষ Sylhet-এ চা চাষ করে। Sylhet-এ চা চাষ হয়।"],
      ]),
      point("Be carries the tense: is made now, was made in the past.", "Tense থাকে be-তে: এখন is made, অতীতে was made।", [], {
        table: { head: ["", "Present", "Past"], rows: [["one", "is made", "was made"], ["many", "are made", "were made"]] },
      }),
      point("Say who did it with by, but only if it matters.", "কে করেছে তা by দিয়ে বলুন, তবে দরকার হলে।", [["The bridge was designed by a young engineer.", "সেতুটা এক তরুণ engineer নকশা করেছিলেন।"]]),
    ],
    slips: [
      slip("The house built in 1950.", "The house was built in 1950.", "A house cannot build. It needs was.", "বাড়ি নিজে বানায় না। Was লাগবে।"),
      slip("The accident was happened at night.", "The accident happened at night.", "Happen has no passive.", "Happen-এর passive হয় না।"),
    ],
    worked: ["They wrote this book in 1971. This book ___.", "was written in 1971", [
      ["The book is now the subject.", "এখন subject হলো book।"],
      ["Wrote is past, and the book is one: was.", "Wrote অতীত, book একটা: was।"],
      ["The participle of write is written.", "Write-এর past participle written।"],
    ]],
    practice: `
Rice ___ in many parts of Asia. | is grown / grows by / is growing | People grow it, so it is passive. | মানুষ চাষ করে, তাই passive।
The telephone ___ in the nineteenth century. | was invented / invented / is invented | The past passive is was + participle. | অতীতের passive: was + participle।
These phones ___ in Vietnam. | are made / is made / made | These phones is plural. | These phones বহুবচন।
The letters ___ yesterday. | were sent / was sent / sent | Letters is plural, and it is past. | Letters বহুবচন, আর অতীত।
The song was written ___ my teacher. | by / from / with | By shows who did it. | কে করেছে তা by দিয়ে।
English ___ (speak) all over the world. | =is spoken | It is present, and English is one language. | বর্তমান, একটা ভাষা: is spoken।
The windows ___ (break) last night. | =were broken;got broken | Windows is plural, and it is past. | Windows বহুবচন, আর অতীত।
* The film was happened in Italy. | =The film happened in Italy. | Happen has no passive. | Happen-এর passive হয় না।
* This road was build in 2005. | =This road was built in 2005. | The participle of build is built. | Build-এর past participle built।
* Many trees cut every year. | =Many trees are cut every year. | Somebody cuts them: are cut. | কেউ কাটে, তাই are cut।`,
    use: t("In Task 1, use the passive for buildings and changes: A new road was built, and the trees were cut down.", "Task 1-এ বাড়িঘর আর পরিবর্তনে passive লিখুন: A new road was built, and the trees were cut down।"),
  }),
  grammar(30, {
    why: t("A process diagram in Task 1 is written almost completely in the passive.", "Task 1-এর process diagram প্রায় পুরোটাই passive-এ লেখা হয়।"),
    points: [
      point("For a process use the present passive, with first, then, next, after that, finally.", "Process-এ present passive, সাথে first, then, next, after that, finally।", [
        ["First, the leaves are picked. Then they are dried.", "প্রথমে পাতা তোলা হয়। তারপর শুকানো হয়।"],
      ]),
      point("With the perfect: has been + participle. With a modal: can be + participle.", "Perfect-এ has been + participle। Modal-এ can be + participle।", [], {
        table: { head: ["Active", "Passive"], rows: [["They have closed the road.", "The road has been closed."], ["You can recycle paper.", "Paper can be recycled."], ["We must solve this problem.", "This problem must be solved."], ["They are repairing the lift.", "The lift is being repaired."]] },
      }),
      point("Actions that happen by themselves stay active: the water flows, the steam rises.", "যা নিজে নিজে হয় তা active থাকে: the water flows, the steam rises।", []),
    ],
    slips: [
      slip("The problem can solve easily.", "The problem can be solved easily.", "The problem does not solve. It is solved.", "Problem নিজে solve করে না, তাকে solve করা হয়।"),
      slip("The road has been close.", "The road has been closed.", "Been takes the participle.", "Been-এর পরে past participle।"),
    ],
    worked: ["Next, the bottles ___ (wash) in hot water.", "are washed", [
      ["Do the bottles wash? No, somebody washes them.", "Bottle কি নিজে ধোয়? না, কেউ ধোয়।"],
      ["A process is in the present: are.", "Process present-এ: are।"],
      ["Are + participle: are washed.", "Are-এর সাথে participle: are washed।"],
    ]],
    practice: `
First, the oranges ___ by hand. | are picked / pick / are picking | Somebody picks them. | কেউ তোলে, তাই passive।
Plastic can ___ many times. | be reused / reuse / been reused | After can: be + participle. | Can-এর পরে be + participle।
The old market has ___ into a museum. | been turned / turned / being turned | It did not turn itself: has been turned. | নিজে বদলায়নি, তাই has been turned।
Something must ___ about the traffic. | be done / do / been done | After must: be + participle. | Must-এর পরে be + participle।
The clean water then ___ into the lake. | flows / is flowed / flowed by | Water flows by itself. | পানি নিজেই বয়ে যায়।
The results will ___ (announce) tomorrow. | =be announced | After will: be + participle. | Will-এর পরে be + participle।
The new hospital is being ___ (build) at the moment. | =built | Being takes the participle. | Being-এর পরে past participle।
* The milk is heat to 70 degrees. | =The milk is heated to 70 degrees. | Is takes the participle: heated. | Is-এর পরে participle: heated।
* Glass can recycled. | =Glass can be recycled. | After can: be + participle. | Can-এর পরে be লাগবে।
* Two new schools have built since 2020. | =Two new schools have been built since 2020. | Schools do not build: have been built. | School নিজে বানায় না: have been built।`,
    use: t("Describe how tea is made in five passive sentences: water is boiled, leaves are added...", "পাঁচটা passive sentence-এ চা বানানো লিখুন: water is boiled, leaves are added..."),
  }),
];
