import type { Lesson } from "@/features/lessons/types";

import { letter, point, slip, t, write } from "./format";

/* General Training: letters, on the days when Academic describes pictures. */

export const SKILLS_GT: Lesson[] = [
  letter(13, "main", {
    why: t("In General Training, Task 1 is always a letter. Once you know its shape, half the work is done before you read the question.", "General Training-এ Task 1 সবসময় চিঠি। চিঠির গঠন জানা থাকলে প্রশ্ন পড়ার আগেই অর্ধেক কাজ শেষ।"),
    points: [
      point("A letter has five parts: Dear ..., one sentence that says why you are writing, a paragraph for each of the three points, a last line, and your name.", "চিঠির পাঁচ অংশ: Dear ..., কেন লিখছেন তার একটা sentence, তিনটা কথার জন্য তিনটা paragraph, শেষের লাইন, আর নাম।"),
      point("Write at least 150 words in about 20 minutes. You do not need an address or a date.", "প্রায় ২০ মিনিটে কমপক্ষে ১৫০ শব্দ। ঠিকানা বা তারিখ লাগে না।"),
      point("You may invent the details: names, dates, prices. Examiners do not check if they are true.", "তথ্য বানিয়ে লিখতে পারেন: নাম, তারিখ, দাম। সত্যি কি না examiner দেখেন না।"),
      point("The first and the last line belong together.", "প্রথম আর শেষ লাইন জোড়ায় চলে।", [], {
        table: { head: ["You begin", "You end"], rows: [["Dear Sir or Madam,", "Yours faithfully,"], ["Dear Mr Collins,", "Yours sincerely,"], ["Dear Anna,", "Lots of love, / All the best,"]] },
      }),
    ],
    worked: ["You want to thank a teacher who helped you to get a job. How do you begin?", "Dear Ms Rahman, I am writing to thank you for all your help with my application.", [
      ["You know her name, but she is not a friend: Dear Ms Rahman.", "নাম জানেন, কিন্তু বন্ধু নন: Dear Ms Rahman।"],
      ["Say the reason at once: I am writing to thank you.", "কারণ সাথে সাথে বলুন: I am writing to thank you।"],
      ["Add what it was for: your help with my application.", "কীসের জন্য তা যোগ করুন: your help with my application।"],
    ]],
    practice: `
How many words does a Task 1 letter need? | at least 150 / exactly 150 / at least 250 | 250 is for Task 2. | 250 হলো Task 2-এর জন্য।
What comes straight after "Dear Sir or Madam,"? | why you are writing / your address / a joke | The reader wants to know the reason first. | পাঠক আগে কারণটা জানতে চান।
Dear Sir or Madam, ... Yours ___, | =faithfully | No name at the start, so faithfully at the end. | শুরুতে নাম নেই, তাই শেষে faithfully।
Dear Mr Khan, ... Yours ___, | =sincerely | A name at the start, so sincerely at the end. | শুরুতে নাম আছে, তাই শেষে sincerely।
How many points does the question give you? | three / two / five | Leave one out and the band for the task falls. | একটা বাদ গেলে Task-এর band কমে।
* I am writing for thank you. | =I am writing to thank you. | A reason takes to and the verb. | কারণ বোঝাতে to + verb।`,
    task: write(60, ["Write only the beginning of a letter to a hotel: the first line, why you are writing, and the first point, when you stayed there.", "একটা hotel-কে চিঠির শুধু শুরুটা লিখুন: প্রথম লাইন, কেন লিখছেন, আর প্রথম কথা, কবে ছিলেন।"],
      [["It begins with Dear Sir or Madam.", "Dear Sir or Madam দিয়ে শুরু।"], ["The first sentence says why I am writing.", "প্রথম sentence-এ কেন লিখছি তা আছে।"], ["I gave a date and a room.", "তারিখ আর ঘরের কথা আছে।"]],
      "Dear Sir or Madam, I am writing to ask about a coat which I left in your hotel last weekend. I stayed with you from Friday 6 to Sunday 8 March, in Room 312, together with my husband. We checked out at about ten in the morning because we had a train to catch, and I am almost sure that the coat was still hanging behind the bathroom door.",
      "Dear Sir or Madam, গত সপ্তাহান্তে আপনাদের hotel-এ ফেলে আসা একটা কোট নিয়ে লিখছি। শুক্রবার ৬ থেকে রবিবার ৮ মার্চ স্বামীর সাথে ৩১২ নম্বর ঘরে ছিলাম। Train ধরতে হবে বলে সকাল দশটার দিকে বেরিয়ে যাই, আর প্রায় নিশ্চিত যে কোটটা bathroom-এর দরজার পেছনেই ঝুলছিল।"),
    prompt: "gt1-teacher-thanks",
  }),
  letter(17, "main", {
    why: t("The three points are what the examiner checks first. A letter without one of them cannot get more than band 4 for the task.", "Examiner আগে দেখেন তিনটা কথা আছে কি না। একটা না থাকলে Task-এ band 4-এর বেশি পাওয়া যায় না।"),
    points: [
      point("Write one short paragraph for each point, in the order of the question.", "প্রতিটা কথার জন্য একটা ছোট paragraph, প্রশ্নের ক্রমেই।"),
      point("One sentence is not enough. Extend each point with a detail, a reason or an example.", "এক sentence যথেষ্ট নয়। প্রতিটা কথা বাড়ান: একটা তথ্য, কারণ বা উদাহরণ দিয়ে।", [["I had Room 214. It was on the second floor, right next to the building work.", "আমার ঘর ছিল ২১৪, দোতলায়, নির্মাণকাজের ঠিক পাশে।"]]),
      point("Read the verb in the point. Describe wants details, explain wants reasons, suggest wants an idea.", "কথাটার verb দেখুন। Describe চায় বর্ণনা, explain চায় কারণ, suggest চায় প্রস্তাব।"),
    ],
    worked: ["Point: explain how the noise affected your stay. Weak: The noise was bad.", "I was woken at half past six every morning, so I was too tired to enjoy the conference.", [
      ["How did it affect me? I could not sleep.", "কী প্রভাব পড়ল? ঘুমাতে পারিনি।"],
      ["Make it exact: at half past six, every morning.", "নির্দিষ্ট করুন: সাড়ে ছয়টায়, রোজ সকালে।"],
      ["Add what came of it: too tired for the conference.", "ফলটা যোগ করুন: conference-এর জন্য খুব ক্লান্ত।"],
    ]],
    practice: `
The point says "explain why". What does it want? | reasons / a list of dates / a description of a room | Explain why asks for reasons: because, so, this means that. | Explain why মানে কারণ: because, so, this means that।
The point says "suggest what the library could do". Which sentence answers it? | The library could open later on two evenings. / The library is in Park Street. / I have used the library for years. | Could is a good word for a suggestion. | Suggest-এর জন্য could ভালো শব্দ।
Which sentence extends "I lost my bag on the train"? | It is a small black rucksack with a red stripe. / I lost it. / It was on the train. | It adds something new that helps the reader. | এটা নতুন, কাজের তথ্য যোগ করে।
You covered only two of the three points. What is the highest band for the task? | 4 / 6 / 7 | All three points have to be there. | তিনটা কথাই থাকতে হয়।
What is the best plan for 170 words? | an opening, three paragraphs, a last line / one long paragraph / a list of points | One paragraph for each point is easy to follow. | প্রতিটা কথার আলাদা paragraph পড়তে সহজ।`,
    task: write(70, ["You lost a bag on a train. Write two paragraphs: describe the bag and what was in it, and say how the office can return it to you.", "Train-এ ব্যাগ হারিয়েছেন। দুটো paragraph লিখুন: ব্যাগটা কেমন ও ভেতরে কী ছিল, আর অফিস কীভাবে ফেরত দিতে পারে।"],
      [["Each paragraph is about one point.", "প্রতিটা paragraph একটা কথা নিয়ে।"], ["There are at least two details about the bag.", "ব্যাগ নিয়ে কমপক্ষে দুটো তথ্য আছে।"], ["The reader knows what to do next.", "পাঠক বুঝবেন এরপর কী করতে হবে।"]],
      "The bag is a dark green rucksack with a broken zip on the front pocket. Inside there are a grey jumper, two library books and, most importantly, a pair of glasses in a blue case. I cannot work without these glasses. If you find it, please call me on the number below at any time of the day. I live close to the station, so I could pick it up myself within an hour. I would of course be happy to pay any costs.",
      "ব্যাগটা গাঢ় সবুজ rucksack, সামনের পকেটের chain নষ্ট। ভেতরে একটা ধূসর সোয়েটার, library-র দুটো বই, আর সবচেয়ে জরুরি, নীল খাপে এক জোড়া চশমা। এই চশমা ছাড়া কাজ করতে পারি না। পেলে নিচের নম্বরে দিনের যেকোনো সময় ফোন করবেন। Station-এর কাছেই থাকি, এক ঘণ্টার মধ্যে নিজেই নিতে পারব। খরচ লাগলে অবশ্যই দেব।"),
    prompt: "gt1-evening-course",
  }),
  letter(24, "main", {
    why: t("A complaint is one of the most common letters. It has to be firm, and it has to stay polite.", "অভিযোগের চিঠি খুব বেশি আসে। দৃঢ় হতে হবে, আবার ভদ্রও থাকতে হবে।"),
    points: [
      point("Begin with the reason: I am writing to complain about ...", "কারণ দিয়ে শুরু: I am writing to complain about ...", [["I am writing to complain about a laptop which I bought on your website.", "আপনাদের website থেকে কেনা একটা laptop নিয়ে অভিযোগ জানাতে লিখছি।"]]),
      point("Give facts, not anger: dates, numbers, what was promised and what you got.", "রাগ নয়, তথ্য দিন: তারিখ, সংখ্যা, কী কথা ছিল আর কী পেলেন।"),
      point("End with one clear request: a refund, a new one, a repair, an apology.", "শেষে একটা স্পষ্ট দাবি: টাকা ফেরত, নতুন একটা, মেরামত, বা ক্ষমা চাওয়া।", [["I would like you to send me the correct model by the end of this month.", "এ মাসের মধ্যে সঠিক model-টা পাঠাবেন বলে আশা করি।"]]),
    ],
    slips: [
      slip("Your service is very bad and I am very angry!", "I was disappointed with the service that I received.", "Formal letters have no exclamation marks and no shouting.", "Formal চিঠিতে বিস্ময়চিহ্ন বা চিৎকার নেই।"),
      slip("I want my money back.", "I would like a full refund.", "Refund is the word, and would like is polite.", "শব্দটা refund, আর would like ভদ্র।"),
    ],
    practice: `
Which sentence is firm and polite? | I expect to receive a refund within two weeks. / Give me my money now. / Maybe you could possibly perhaps pay something? | It says exactly what and when. | কী আর কখন, দুটোই স্পষ্ট।
I was ___ to find that the screen was broken. | disappointed / disappointing / disappoint | People are disappointed, things are disappointing. | মানুষ disappointed, জিনিস disappointing।
I would like a full ___ of the £450 that I paid. | =refund | The money that a shop gives back is a refund. | দোকানের ফেরত দেওয়া টাকা হলো refund।
According to your website, the delivery should have ___ (take) three days. | =taken | Should have and the third form: it did not happen. | Should have + তৃতীয় রূপ: হওয়ার কথা ছিল, হয়নি।
Instead of the black model, I ___ (receive) a white one. | =received | One finished step in the past. | অতীতের শেষ হওয়া একটা ধাপ।
* I look forward to receive your answer. | =I look forward to receiving your answer. | Look forward to and -ing. | Look forward to-এর পরে -ing।`,
    task: write(90, ["Write the main part of a complaint: you ordered a black coat in size M, and a brown one in size L arrived two weeks late.", "অভিযোগের মূল অংশ লিখুন: M মাপের কালো কোট order করেছিলেন, দুই সপ্তাহ দেরিতে L মাপের বাদামি কোট এসেছে।"],
      [["There are two facts with numbers or dates.", "সংখ্যা বা তারিখসহ দুটো তথ্য আছে।"], ["There is one clear request.", "একটা স্পষ্ট দাবি আছে।"], ["There are no short forms.", "সংক্ষিপ্ত রূপ নেই।"]],
      "I ordered a black winter coat in size M from your online shop on 2 October and paid £85 by card. Your confirmation promised delivery within five days. However, the parcel did not arrive until 21 October, more than two weeks late. When I finally opened it, I was disappointed to find a brown coat in size L. I am unable to wear it, and in the meantime I have had to borrow a coat from my sister. I would like you to collect the wrong coat at your own cost and to send me the right one by the end of next week. If this is not possible, I expect a full refund.",
      "২ অক্টোবর আপনাদের online দোকান থেকে M মাপের একটা কালো শীতের কোট order করি, card-এ £85 দিই। পাঁচ দিনের মধ্যে delivery-র কথা ছিল। অথচ parcel আসে ২১ অক্টোবর, দুই সপ্তাহেরও বেশি দেরিতে। খুলে দেখি L মাপের বাদামি কোট, হতাশ হই। এটা পরতে পারছি না, বোনের কোট ধার নিয়ে চলছি। ভুল কোটটা নিজেদের খরচে নিয়ে আগামী সপ্তাহের মধ্যে ঠিকটা পাঠাবেন। সম্ভব না হলে পুরো টাকা ফেরত চাই।"),
    prompt: "gt1-wrong-laptop",
  }),
  letter(34, "main", {
    why: t("Many letters ask an office, a college or a council for something. The way you ask decides your tone.", "অনেক চিঠিতে অফিস, college বা council-এর কাছে কিছু চাইতে হয়। কীভাবে চাইছেন সেটাই সুর ঠিক করে।"),
    points: [
      point("Three polite ways to ask, from simple to very formal.", "চাওয়ার তিনটা ভদ্র উপায়, সহজ থেকে খুব formal।", [
        ["Could you please send me a form?", "আমাকে একটা form পাঠাবেন কি?"],
        ["I would like to know whether the course is full.", "Course-টা ভরে গেছে কি না জানতে চাই।"],
        ["I would be grateful if you could extend the deadline.", "সময়সীমা বাড়ালে কৃতজ্ঞ থাকব।"],
      ]),
      point("After I would like to know, the question turns into a statement: where the office is, not where is the office.", "I would like to know-এর পরে প্রশ্নটা সাধারণ sentence হয়: where the office is, where is the office নয়।"),
      point("Give a reason for your request. It makes yes easier to say.", "চাওয়ার কারণ দিন। তাহলে হ্যাঁ বলা সহজ হয়।"),
    ],
    worked: ["Make it polite: When does the course start?", "Could you please tell me when the course starts?", [
      ["Begin with Could you please tell me.", "Could you please tell me দিয়ে শুরু।"],
      ["Turn the question round: when the course starts.", "প্রশ্নটা উল্টে নিন: when the course starts।"],
      ["Does goes away, and start gets its s.", "Does থাকে না, start হয় starts।"],
    ]],
    practice: `
I would be grateful if you ___ send me more information. | could / can / will | After would be grateful if comes could. | Would be grateful if-এর পরে could।
Could you tell me how much ___? | the course costs / does the course cost / costs the course | Inside another question the word order is normal. | অন্য প্রশ্নের ভেতরে স্বাভাবিক ক্রম।
I would like to know ___ there is a discount for students. | =whether;if | A yes or no question joins with whether or if. | হ্যাঁ বা না প্রশ্ন জুড়তে whether বা if।
Which request is best for the town council? | Would it be possible to keep the bus running until the summer? / Keep the bus. / You have to keep the bus, OK? | Would it be possible is polite and clear. | Would it be possible ভদ্র আর পরিষ্কার।
* Could you tell me where is the office? | =Could you tell me where the office is? | The verb goes to the end. | Verb যায় শেষে।
I am writing to ask ___ you offer evening classes. | whether / that / what | Ask whether: the answer is yes or no. | Ask whether: উত্তর হ্যাঁ বা না।`,
    task: write(80, ["Write to a college about an English course. Ask for three pieces of information and give a reason for one of them.", "English course নিয়ে একটা college-কে লিখুন। তিনটা তথ্য চান, একটার কারণ দিন।"],
      [["I asked in three different ways.", "তিনভাবে জিজ্ঞেস করেছি।"], ["The word order inside the questions is right.", "প্রশ্নের ভেতরের ক্রম ঠিক আছে।"], ["One question has a reason.", "একটা প্রশ্নের কারণ আছে।"]],
      "I would like to know whether there are still places on your English course for beginners, which starts in May. Could you please tell me how many hours a week it takes? I work until five o'clock every day, so I can only come to classes in the evening. I would also be grateful if you could send me a list of the books that students need, as I would prefer to buy them second-hand. Finally, I would like to know how I can pay, because I do not have a credit card.",
      "মে মাসে শুরু হওয়া নতুনদের English course-এ এখনও জায়গা আছে কি না জানতে চাই। সপ্তাহে কত ঘণ্টা লাগে বলবেন কি? রোজ পাঁচটা পর্যন্ত কাজ করি, তাই শুধু সন্ধ্যার class-এ আসতে পারব। কী কী বই লাগবে তার তালিকা পাঠালেও কৃতজ্ঞ থাকব, পুরোনো বই কিনতে চাই। শেষে, টাকা কীভাবে দেব জানতে চাই, কারণ credit card নেই।"),
    prompt: "gt1-bus-route",
  }),
  letter(38, "main", {
    why: t("A semi-formal letter goes to somebody you know a little: a landlord, a teacher, a manager. Too cold or too friendly both cost marks.", "Semi-formal চিঠি যায় অল্প চেনা কারও কাছে: বাড়িওয়ালা, শিক্ষক, manager। বেশি ঠান্ডা বা বেশি বন্ধুসুলভ, দুটোতেই নম্বর কমে।"),
    points: [
      point("Use the family name with Mr, Mrs or Ms. Ms is right for any woman.", "Mr, Mrs বা Ms-এর সাথে পদবি। যেকোনো মহিলার জন্য Ms ঠিক।"),
      point("Begin with one warm sentence, then the reason.", "একটা আন্তরিক sentence দিয়ে শুরু, তারপর কারণ।", [["I hope you are well. I am writing about the heating in the flat.", "আশা করি ভালো আছেন। Flat-এর heating নিয়ে লিখছি।"]]),
      point("Keep full forms (I am, do not) and polite requests, but let the reader feel that you know each other.", "পুরো রূপ (I am, do not) আর ভদ্র অনুরোধ রাখুন, তবে পরিচয়টা যেন বোঝা যায়।"),
    ],
    practice: `
Your landlord is called Peter Collins. How do you begin? | Dear Mr Collins, / Dear Mr Peter, / Dear Peter Collins, | Mr goes with the family name. | Mr বসে পদবির সাথে।
Which sentence is right for your manager? | I would like to ask for two days off in June. / Gimme two days off, please. / It is hereby requested that leave be granted. | Clear and polite, neither slang nor a law book. | পরিষ্কার আর ভদ্র: slang-ও নয়, আইনের ভাষাও নয়।
As you ___ , the kitchen window has not closed properly for weeks. | know / no / knew it | As you know shows that you have talked before. | As you know বোঝায় আগে কথা হয়েছে।
How does a letter to Mrs Lee end? | Yours sincerely, / Yours faithfully, / Love, | Her name is at the start. | শুরুতে তাঁর নাম আছে।
* I am living in your flat since two years. | =I have been living in your flat for two years.;I have lived in your flat for two years. | For with a length of time, and the present perfect. | সময়ের দৈর্ঘ্যে for, সাথে present perfect।
Could you please send somebody to ___ (look) at the boiler? | =look | Send somebody to do something. | কাউকে কিছু করতে পাঠানো: send somebody to do something।`,
    task: write(90, ["Write the middle of a letter to your neighbour, Mr Grant: tell him about a party on Saturday, and explain what you will do about the noise.", "প্রতিবেশী Mr Grant-কে চিঠির মাঝের অংশ লিখুন: শনিবারের party-র কথা, আর শব্দ নিয়ে কী করবেন।"],
      [["I gave the day, the time and the reason for the party.", "দিন, সময় আর কারণ বলেছি।"], ["I named two things that I will do about the noise.", "শব্দ নিয়ে দুটো কাজের কথা বলেছি।"], ["The tone is polite and warm.", "সুর ভদ্র আর আন্তরিক।"]],
      "I am writing to let you know that we are having a small party at home next Saturday, 14 June. My daughter has just finished university, and about twenty relatives are coming to celebrate with her. It will begin at five in the afternoon and end at ten at the latest. I know that you get up early on Sundays, so we will do our best not to disturb you. The music will be inside the house only, and we will close the windows on your side after eight o'clock. I have also asked our guests to park in the next street. If anything bothers you, please just ring the bell.",
      "আগামী শনিবার, ১৪ জুন, বাসায় ছোট একটা party হচ্ছে, সেটা জানাতেই লিখছি। মেয়ে সদ্য university শেষ করেছে, জনা বিশেক আত্মীয় আসছেন। বিকেল পাঁচটায় শুরু, বড়জোর রাত দশটায় শেষ। জানি রবিবারে ভোরে ওঠেন, তাই বিরক্ত না করার সব চেষ্টা করব। গান বাজবে শুধু ঘরের ভেতরে, আটটার পরে আপনার দিকের জানালা বন্ধ রাখব। অতিথিদের পাশের রাস্তায় গাড়ি রাখতে বলেছি। কোনো অসুবিধা হলে bell বাজাবেন।"),
    prompt: "gt1-neighbour-party",
  }),
  letter(46, "second", {
    why: t("A letter to a friend looks easy, and that is where people lose marks: they write it like a letter to a bank.", "বন্ধুকে চিঠি সহজ মনে হয়, নম্বর যায় সেখানেই: অনেকে bank-এর চিঠির মতো লিখে ফেলেন।"),
    points: [
      point("Use short forms, questions and little reactions.", "সংক্ষিপ্ত রূপ, প্রশ্ন আর ছোট প্রতিক্রিয়া দিন।", [["I can't believe it's been two years!", "বিশ্বাসই হয় না দুই বছর হয়ে গেছে!"], ["Guess who I met last week?", "বলো তো গত সপ্তাহে কার সাথে দেখা?"]]),
      point("Phrasal verbs sound natural: look forward to, catch up, pick you up, put you up.", "Phrasal verb স্বাভাবিক শোনায়: catch up (খবর নেওয়া), pick you up (নিতে আসা), put you up (থাকতে দেওয়া)।"),
      point("The three points still need a paragraph each. Friendly is not the same as messy.", "তিনটা কথার তিনটা paragraph এখানেও লাগে। বন্ধুসুলভ মানে এলোমেলো নয়।"),
    ],
    practice: `
Which first sentence is best for a friend? | Thanks so much for the invitation! / I am writing with regard to your invitation. / Your invitation has been received. | It sounds like a person, not an office. | মানুষের মতো শোনায়, অফিসের মতো নয়।
I ___ wait to see your new flat! | =can't;cannot | I can't wait means I am very happy about it. | I can't wait মানে অধীর হয়ে আছি।
We can pick you ___ from the airport. | =up | Pick somebody up: meet them with a car. | Pick somebody up: গাড়ি নিয়ে আনতে যাওয়া।
Let's ___ up over coffee when you're here. | catch / take / make | Catch up: tell each other the news. | Catch up: একে অন্যের খবর নেওয়া।
How does a letter to a close friend end? | Lots of love, / Yours faithfully, / Respectfully yours, | Or All the best, if you are not so close. | তেমন ঘনিষ্ঠ না হলে All the best।
* How about to go to the beach? | =How about going to the beach? | How about and -ing. | How about-এর পরে -ing।`,
    task: write(80, ["A friend has invited you to a wedding and you cannot go. Say sorry, explain why, and suggest another way to celebrate.", "বন্ধু বিয়েতে দাওয়াত দিয়েছে, যেতে পারছেন না। দুঃখ প্রকাশ করুন, কারণ বলুন, অন্যভাবে উদ্‌যাপনের প্রস্তাব দিন।"],
      [["There are at least three short forms.", "কমপক্ষে তিনটা সংক্ষিপ্ত রূপ আছে।"], ["The reason is clear.", "কারণটা পরিষ্কার।"], ["I made a real plan with a day or a place.", "দিন বা জায়গাসহ সত্যিকারের একটা পরিকল্পনা আছে।"]],
      "I'm so happy for you both, and I'm really sorry that I can't be there on the 20th. I've got my final exam on exactly the same day, and if I miss it, I'll have to wait a whole year. I asked my college if I could take it earlier, but they said no. Anyway, I don't want to miss all the fun! Why don't you two come and stay with us in August? I'll cook your favourite biryani, and you can show us all the photos. I want to hear every single detail.",
      "তোমাদের দুজনের জন্য খুব খুশি, আর ২০ তারিখে থাকতে পারছি না বলে সত্যিই খারাপ লাগছে। ঠিক ওই দিনই আমার শেষ পরীক্ষা, না দিলে পুরো এক বছর অপেক্ষা। College-কে আগে নিতে বলেছিলাম, রাজি হয়নি। তবে সব আনন্দ থেকে বাদ পড়তে চাই না! আগস্টে দুজনে আমাদের এখানে এসে থাকো না? তোমার প্রিয় বিরিয়ানি রাঁধব, আর সব ছবি দেখাবে। প্রতিটা খুঁটিনাটি শুনতে চাই।"),
    prompt: "gt1-sorry-wedding",
  }),
  letter(52, "main", {
    why: t("The same message can go to a friend, a teacher or a company. If you can move it between the three, no letter can surprise you.", "একই কথা বন্ধু, শিক্ষক বা company-কে বলা যায়। তিন সুরে বদলাতে পারলে কোনো চিঠিই আর চমকে দেবে না।"),
    points: [
      point("One message in three tones.", "এক কথা, তিন সুর।", [], {
        table: {
          head: ["Friend", "Teacher", "Company"],
          rows: [
            ["Sorry I'm late with this.", "I am sorry for the delay.", "I apologise for the delay."],
            ["Can you help me?", "Could you please help me?", "I would be grateful for your help."],
            ["Let me know!", "Please let me know.", "I look forward to hearing from you."],
          ],
        },
      }),
      point("Three switches change the tone: short or full forms, simple or formal verbs (get, receive), and how you ask.", "সুর বদলায় তিনটা জায়গায়: সংক্ষিপ্ত বা পুরো রূপ, সহজ বা formal verb (get, receive), আর চাওয়ার ধরন।"),
      point("Stay in one tone from the first line to the last. Mixing them is what examiners notice.", "প্রথম লাইন থেকে শেষ লাইন একই সুর রাখুন। মেশালেই examiner-এর চোখে পড়ে।"),
    ],
    practice: `
Formal word for "ask for": | request / want / beg | I would like to request a new card. | I would like to request a new card.
Formal word for "get" a letter: | receive / take / catch | I received your letter yesterday. | I received your letter yesterday.
Formal word for "buy": | purchase / shop / pay | I purchased the phone in May. | I purchased the phone in May.
Friendly way to say "I would appreciate a reply": | Write back soon! / Kindly respond. / A reply is expected. | Short and warm. | ছোট আর আন্তরিক।
Which sentence does not fit this letter to a bank? | Hope to hear from you guys soon! / I have been a customer since 2019. / I enclose a copy of my card. | You guys is only for friends. | You guys শুধু বন্ধুদের জন্য।
Make it formal: I can't come. I am ___ to attend. | =unable | Cannot come becomes am unable to attend. | Cannot come হয় am unable to attend।`,
    task: write(80, ["You cannot come to a meeting on Monday. Write the message twice: to a friend, and then to the head of a college.", "সোমবারের একটা meeting-এ আসতে পারছেন না। কথাটা দুবার লিখুন: বন্ধুকে, তারপর college-এর প্রধানকে।"],
      [["The first one has short forms, the second one has none.", "প্রথমটায় সংক্ষিপ্ত রূপ আছে, দ্বিতীয়টায় নেই।"], ["Both say why, and suggest another day.", "দুটোতেই কারণ আর অন্য দিনের প্রস্তাব আছে।"], ["The endings are different.", "শেষটা আলাদা।"]],
      "Hi Lina, sorry, I can't make it on Monday after all. My son's got a fever and I don't want to leave him. How about Wednesday instead? Let me know what works for you! Love, Nadia. | Dear Dr Hughes, I am sorry to say that I will be unable to attend our meeting on Monday, as my son is unwell and needs to be looked after at home. Would it be possible to meet on Wednesday morning instead? I apologise for any inconvenience. Yours sincerely, Nadia Akter",
      "Hi Lina, দুঃখিত, সোমবার আর আসতে পারছি না। ছেলের জ্বর, ওকে রেখে আসতে চাই না। তার বদলে বুধবার? তোমার কখন সুবিধা জানিও! ভালোবাসা, Nadia। | Dear Dr Hughes, দুঃখের সাথে জানাচ্ছি, সোমবারের meeting-এ উপস্থিত থাকতে পারব না, ছেলে অসুস্থ, বাসায় দেখাশোনা করতে হচ্ছে। তার বদলে বুধবার সকালে দেখা করা কি সম্ভব? অসুবিধার জন্য ক্ষমাপ্রার্থী। Yours sincerely, Nadia Akter"),
    prompt: "gt1-moving-advice",
  }),
  letter(60, "second", {
    why: t("The first two lines and the last two lines are nearly the same in every letter. Learn them well, and you save five minutes.", "প্রথম দুই লাইন আর শেষ দুই লাইন প্রায় সব চিঠিতে এক। ভালো করে শিখে নিলে পাঁচ মিনিট বাঁচে।"),
    points: [
      point("The second line gives the purpose: complain, ask, apply, thank, apologise, suggest.", "দ্বিতীয় লাইনে উদ্দেশ্য: complain, ask, apply, thank, apologise, suggest।", [["I am writing to apply for the position of shop assistant.", "দোকানের সহকারী পদে আবেদন করতে লিখছি।"], ["I am writing to apologise for missing our appointment.", "দেখা করার কথা রাখতে না পারার জন্য ক্ষমা চাইতে লিখছি।"]]),
      point("The line before the end says what you expect next.", "শেষের আগের লাইনে বলুন এরপর কী আশা করেন।", [["I look forward to receiving your reply.", "আপনার উত্তরের অপেক্ষায় থাকলাম।"], ["Please do not hesitate to contact me if you need any further details.", "আরও তথ্য লাগলে নির্দ্বিধায় যোগাযোগ করবেন।"]]),
      point("Change the words around the purpose each time. A learnt paragraph that does not fit is worse than none.", "উদ্দেশ্যের চারপাশের কথা প্রতিবার বদলান। মুখস্থ paragraph না মিললে ক্ষতিই বেশি।"),
    ],
    practice: `
I am writing to apply ___ the job of driver. | =for | Apply for a job. | চাকরির আবেদনে apply-এর পরে for।
I am writing to apologise ___ the noise. | =for | Apologise for something. | কীসের জন্য ক্ষমা, তার আগে for।
Please do not ___ to contact me. | hesitate / stop / mind | Do not hesitate means: please do it. | Do not hesitate মানে: নির্দ্বিধায় করবেন।
Which line can end a formal letter? | I look forward to hearing from you. / Bye for now! / That's all. | It is polite, and it asks for an answer. | ভদ্র, আবার উত্তরও চায়।
Which line can end a letter to a friend? | Can't wait to hear your news! / I await your response. / Thank you for your attention to this matter. | The other two belong to an office. | বাকি দুটো অফিসের ভাষা।
* I am writing to complain for the food. | =I am writing to complain about the food. | Complain about something. | Complain-এর পরে about, for নয়।`,
    task: write(60, ["Write only the first two lines and the last two lines of three letters: to a shop, to your manager, Mr Ortega, and to a friend.", "তিনটা চিঠির শুধু প্রথম দুই আর শেষ দুই লাইন লিখুন: একটা দোকানকে, manager Mr Ortega-কে, আর এক বন্ধুকে।"],
      [["Each first line fits its last line.", "প্রতিটা শুরুর সাথে শেষ মেলে।"], ["Each letter has a different purpose.", "প্রতিটা চিঠির উদ্দেশ্য আলাদা।"], ["I can write all three without looking.", "না দেখে তিনটাই লিখতে পারি।"]],
      "Dear Sir or Madam, I am writing to complain about a kettle that I bought in your shop. I look forward to receiving your reply. Yours faithfully, | Dear Mr Ortega, I am writing to ask for a day off next Thursday. Thank you for considering my request. Yours sincerely, | Dear Sam, I've got some great news for you! I can't wait to hear what you think. Lots of love,",
      "Dear Sir or Madam, আপনাদের দোকান থেকে কেনা একটা kettle নিয়ে অভিযোগ জানাতে লিখছি। উত্তরের অপেক্ষায় থাকলাম। Yours faithfully, | Dear Mr Ortega, আগামী বৃহস্পতিবার একদিনের ছুটি চাইতে লিখছি। অনুরোধটা ভেবে দেখার জন্য ধন্যবাদ। Yours sincerely, | Dear Sam, তোমার জন্য দারুণ খবর আছে! তুমি কী ভাবো শুনতে তর সইছে না। Lots of love,"),
    prompt: "gt1-sports-centre",
  }),
  letter(66, "main", {
    why: t("In the exam you have about 20 minutes for the letter, because the essay counts for more. Today you practise the clock.", "পরীক্ষায় চিঠির জন্য প্রায় ২০ মিনিট, কারণ essay-র গুরুত্ব বেশি। আজ সময়ের practice।"),
    points: [
      point("3 minutes to plan, 15 to write, 2 to check.", "৩ মিনিট পরিকল্পনা, ১৫ মিনিট লেখা, ২ মিনিট দেখে নেওয়া।"),
      point("The plan is small: who reads it, and two ideas for each point. Six short notes are enough.", "পরিকল্পনা ছোট: কে পড়বে, আর প্রতিটা কথার দুটো ভাবনা। ছয়টা ছোট নোটই যথেষ্ট।"),
      point("Check in this order: all three points, the tone, then verbs and articles.", "এই ক্রমে দেখুন: তিনটা কথা, সুর, তারপর verb আর article।"),
    ],
    worked: ["Plan for: say how you use the library, explain the problem with the new hours, suggest another way to save money.", "To the head of the library, formal. 1 borrow books, study there after work. 2 finish work at 5.30, children do homework there. 3 open late on two evenings, ask for volunteers.", [
      ["Who reads it? Somebody I do not know: formal.", "কে পড়বে? অচেনা কেউ: formal।"],
      ["Two ideas for each point, in a few words.", "প্রতিটা কথার দুটো ভাবনা, কয়েক শব্দে।"],
      ["Now write. Every note becomes one or two sentences.", "এবার লিখুন। প্রতিটা নোট থেকে এক-দুটো sentence।"],
    ]],
    practice: `
How long should the letter take? | about 20 minutes / about 40 minutes / 60 minutes | The essay needs 40 minutes and counts twice as much. | Essay-র লাগে ৪০ মিনিট, আর গুরুত্ব দ্বিগুণ।
What do you check first at the end? | that all three points are there / the spelling of every word / the number of commas | A missing point costs the most. | একটা কথা বাদ গেলে ক্ষতি সবচেয়ে বেশি।
Your letter has 120 words. What is the best way to reach 150? | add a detail to the shortest point / repeat the first paragraph / add a fourth point | More detail also makes the point stronger. | বাড়তি তথ্যে কথাটা আরও জোরালো হয়।
You have 5 minutes left and no last paragraph. What do you do? | write two sentences about the third point / count the words / start again | Something about the third point is better than nothing. | তৃতীয় কথাটা একেবারে না থাকার চেয়ে অল্প থাকাও ভালো।`,
    task: write(150, ["Write a whole letter in 20 minutes. Your library will close at 6 p.m. Tell the head of the library how you use it, why this is a problem, and what could be done instead.", "২০ মিনিটে পুরো একটা চিঠি লিখুন। আপনার library সন্ধ্যা ৬টায় বন্ধ হবে। প্রধানকে বলুন কীভাবে ব্যবহার করেন, কেন সমস্যা, আর কী করা যেত।"],
      [["I finished in 20 minutes.", "২০ মিনিটে শেষ করেছি।"], ["All three points have a paragraph.", "তিনটা কথারই paragraph আছে।"], ["The tone is formal from beginning to end.", "শুরু থেকে শেষ সুর formal।"]],
      "Dear Sir or Madam, I am writing about your decision to close the library at six o'clock from next month. I have been a member for eight years. I borrow two or three novels every month, and since January I have also come here four evenings a week to study for my accounting exams. The new hours would make this almost impossible. I finish work at half past five on the other side of the town, so I would arrive just as the doors are closing. The same is true for many parents, who bring their children here to do their homework after dinner. I understand that the library has to save money. Instead of closing early every day, perhaps you could stay open late on only two evenings and open later on those mornings. Some of us would also be glad to help as volunteers. I hope that you will think again, and I look forward to your reply. Yours faithfully, Nadia Akter",
      "Dear Sir or Madam, আগামী মাস থেকে ছয়টায় library বন্ধ করার সিদ্ধান্ত নিয়ে লিখছি। আট বছর ধরে সদস্য। মাসে দু-তিনটা উপন্যাস নিই, আর জানুয়ারি থেকে সপ্তাহে চার সন্ধ্যা accounting পরীক্ষার পড়া পড়তে আসি। নতুন সময়ে এটা প্রায় অসম্ভব। শহরের অন্য পাশে সাড়ে পাঁচটায় কাজ শেষ হয়, পৌঁছাতে পৌঁছাতে দরজা বন্ধ। অনেক বাবা-মায়েরও একই অবস্থা, রাতের খাবারের পর বাচ্চাদের হোমওয়ার্ক করাতে আনেন। বুঝি যে খরচ কমাতে হবে। রোজ আগে বন্ধ না করে হয়তো শুধু দুই সন্ধ্যা দেরি পর্যন্ত খোলা রেখে সেই দুই সকালে দেরিতে খোলা যায়। আমরা কয়েকজন স্বেচ্ছায় সাহায্যও করতে রাজি। আশা করি আবার ভাববেন, উত্তরের অপেক্ষায় থাকলাম। Yours faithfully, Nadia Akter"),
    prompt: "gt1-manager-training",
  }),
];
