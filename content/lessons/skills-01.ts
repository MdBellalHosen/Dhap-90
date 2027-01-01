import { point, skill, slip, t } from "./format";

/* Days 1 to 7: the main and the second skill of each day. */

export const SKILLS_01 = [
  skill(1, "main", {
    why: t("Listening Part 1 nearly always asks for a name, a number or an address. These are easy marks if your ear knows the letters.", "Listening Part 1-এ প্রায় সবসময় নাম, নম্বর বা ঠিকানা লিখতে হয়। অক্ষরগুলো কানে চেনা থাকলে এগুলো সহজ নম্বর।"),
    points: [
      point("English letters have their own names. These pairs confuse most Bangla speakers.", "English অক্ষরের নিজস্ব নাম আছে। এই জোড়াগুলো বেশির ভাগ বাংলাভাষী গুলিয়ে ফেলেন।", [], {
        table: {
          head: ["Letters", "How they sound"],
          rows: [["A, E, I", "ay, ee, eye"], ["G, J", "jee, jay"], ["B, V", "bee, vee"], ["M, N", "em, en"], ["R", "ar, often very short"], ["W", "double-you"], ["Z", "zed"]],
        },
      }),
      point("\"Double L\" means LL. \"Double four\" means 44. In phone numbers, 0 is said as \"oh\" or \"zero\".", "\"Double L\" মানে LL। \"Double four\" মানে 44। Phone নম্বরে 0-কে \"oh\" বা \"zero\" বলে।"),
      point("-teen is long and strong at the end: thirTEEN. -ty is short: THIRty.", "-teen-এর শেষটা লম্বা আর জোরে: thirTEEN। -ty ছোট: THIRty।"),
    ],
    practice: `
@My surname is Barnes. That's B, A, R, N, E, S. >> Surname: ___ | =Barnes | Write each letter as you hear it. | যে অক্ষর শুনছেন সেটাই লিখুন।
@It's Philippa Hall. H, A, double L. >> Name: Philippa ___ | =Hall | Double L means LL. | Double L মানে LL।
@My name is Javier. J, A, V, I, E, R. >> Name: ___ | =Javier | J sounds like jay, and E like ee. | J-এর উচ্চারণ jay, E-এর ee।
@I live at number thirteen, Garden Road. >> House number: ___ | =13 | The end is strong: thirTEEN. | শেষে জোর: thirTEEN।
@The room costs thirty pounds a night. >> Price: £___ | =30 | The start is strong: THIRty. | শুরুতে জোর: THIRty।
@You can call me on oh one seven, double two five, nine four eight. >> Phone: ___ | =017225948 | Oh is 0, and double two is 22. | Oh মানে 0, double two মানে 22।
@The flight number is B A two one six. >> Flight: BA ___ | =216 | Three separate numbers. | তিনটা আলাদা সংখ্যা।
@My postcode is G L seven, three V W. >> Postcode: ___ | =GL7 3VW;GL73VW | G, L, V and W are easy to mix up. | G, L, V, W সহজে গুলিয়ে যায়।
@We need sixteen chairs, not sixty. >> Chairs: ___ | =16 | The second number is not the answer. | দ্বিতীয় সংখ্যাটা উত্তর নয়।
@My street is Quay Street. That's Q, U, A, Y. >> Street: ___ Street | =Quay | You say it like "key", so the letters matter. | উচ্চারণ "কী", তাই অক্ষরগুলো শোনা জরুরি।`,
    use: t("Say your own name, address and phone number in letters and numbers every morning for a week.", "এক সপ্তাহ প্রতিদিন সকালে নিজের নাম, ঠিকানা আর phone নম্বর অক্ষরে ও সংখ্যায় বলুন।"),
  }),
  skill(1, "second", {
    why: t("Reading starts with small texts. Learn to find the one line you need.", "Reading শুরু হয় ছোট লেখা দিয়ে। যে লাইনটা দরকার সেটা খুঁজে নিতে শিখুন।"),
    points: [
      point("Do not translate every word. Ask first: who is this for, and what must they do?", "প্রতিটা শব্দ অনুবাদ করবেন না। আগে ভাবুন: এটা কার জন্য, আর তাকে কী করতে হবে?"),
      point("Small words change the meaning: only, except, before, after, unless.", "ছোট শব্দে অর্থ বদলায়: only (শুধু), except (বাদে), before (আগে), after (পরে), unless (যদি না)।"),
    ],
    passage: {
      title: "Three notices",
      paragraphs: [
        ["City Library. Open every day except Friday, 9 a.m. to 7 p.m. Please leave your bag at the desk. Mobile phones must be silent.", "City Library। শুক্রবার বাদে প্রতিদিন খোলা, সকাল ৯টা থেকে সন্ধ্যা ৭টা। ব্যাগ desk-এ রাখুন। Mobile phone নীরব রাখতে হবে।"],
        ["Lost: a small grey cat. She is shy and has one white foot. She was last seen near the school on Monday evening. Please call Mitu.", "হারিয়েছে: একটা ছোট ধূসর বিড়াল। লাজুক, একটা পা সাদা। শেষ দেখা গেছে সোমবার সন্ধ্যায় স্কুলের কাছে। Mitu-কে ফোন করুন।"],
        ["Lift out of order until Thursday. Please use the stairs. If you cannot use the stairs, ask at reception.", "বৃহস্পতিবার পর্যন্ত lift নষ্ট। সিঁড়ি ব্যবহার করুন। সিঁড়ি ব্যবহার করতে না পারলে reception-এ বলুন।"],
      ],
    },
    practice: `
When is the library closed? | On Friday / On Sunday / In the morning | "Except Friday" means not on Friday. | "Except Friday" মানে শুক্রবার নয়।
What must you do with your bag? | Leave it at the desk / Carry it with you / Leave it at home | Please leave your bag at the desk. | ব্যাগ desk-এ রাখতে বলা হয়েছে।
Can you take your phone into the library? | Yes, if it is silent / No / Only on Friday | It must be silent, but it is allowed. | নীরব রাখতে হবে, তবে নেওয়া যাবে।
How do you recognise the cat? | It has one white foot / It is black / It is big | Small, grey, with one white foot. | ছোট, ধূসর, একটা পা সাদা।
When was the cat last seen? | On Monday evening / On Monday morning / On Thursday | Last seen on Monday evening. | শেষ দেখা সোমবার সন্ধ্যায়।
"Out of order" means | not working / very clean / too small | The lift does not work. | Lift কাজ করছে না।
Who should ask at reception? | People who cannot use the stairs / Everybody / Cleaners | Look at the sentence with "if". | "If" দিয়ে শুরু sentence-টা দেখুন।`,
    use: t("Read one English notice every day: on a packet, in an app, at a shop. Ask who it is for and what they must do.", "প্রতিদিন একটা English notice পড়ুন: প্যাকেটে, app-এ বা দোকানে। ভাবুন কার জন্য, আর কী করতে বলছে।"),
  }),
  skill(2, "main", {
    why: t("Many Reading questions only ask for a fact. You find it fast when you know what to look for.", "অনেক Reading প্রশ্ন শুধু একটা তথ্য চায়। কী খুঁজছেন জানা থাকলে তাড়াতাড়ি পাওয়া যায়।"),
    points: [
      point("Read the question first and mark the key word: a name, a number, a place.", "আগে প্রশ্ন পড়ুন, আর মূল শব্দে দাগ দিন: নাম, সংখ্যা, জায়গা।"),
      point("Look at the kind of question: who asks for a person, when for a time, where for a place, why for a reason.", "প্রশ্নের ধরন দেখুন: who মানে মানুষ, when মানে সময়, where মানে জায়গা, why মানে কারণ।"),
      point("Then move your eyes over the text and stop only at that kind of word.", "তারপর লেখায় চোখ চালান, শুধু সেই ধরনের শব্দে থামুন।"),
    ],
    passage: {
      title: "Nadia's shop",
      paragraphs: [
        ["Nadia Rahman is twenty-eight and lives in Rajshahi. Her small shop is next to the bus station. She opened it in 2022 with her brother Tanvir. They sell tea, biscuits and hot snacks to people who are waiting for a bus.", "Nadia Rahman-এর বয়স আটাশ, থাকেন রাজশাহীতে। তাঁর ছোট দোকানটা bus station-এর পাশে। ২০২২ সালে ভাই Tanvir-এর সাথে এটা খোলেন। যারা bus-এর জন্য অপেক্ষা করেন তাঁদের কাছে চা, বিস্কুট আর গরম নাশতা বিক্রি করেন।"],
        ["The shop opens at six in the morning, because the first bus to Dhaka leaves at half past six. Tanvir works until two, and then Nadia works until ten at night. Friday is the busiest day. On Tuesday the shop is closed, and Nadia goes to an English class.", "দোকান খোলে সকাল ছয়টায়, কারণ ঢাকার প্রথম bus ছাড়ে সাড়ে ছয়টায়। Tanvir দুটো পর্যন্ত কাজ করেন, তারপর Nadia রাত দশটা পর্যন্ত। শুক্রবারে সবচেয়ে ভিড়। মঙ্গলবার দোকান বন্ধ, সেদিন Nadia English class-এ যান।"],
      ],
    },
    practice: `
Where is the shop? | Next to the bus station / In Dhaka / Near a school | "Where" asks for a place. | "Where" জায়গা জানতে চায়।
When did Nadia open the shop? | =2022;in 2022 | Look for a year. | একটা সাল খুঁজুন।
Who is Tanvir? | Her brother / Her husband / A customer | The text says "with her brother Tanvir". | লেখায় আছে "with her brother Tanvir"।
Why does the shop open at six? | The first bus leaves soon after / Nadia likes mornings / There is a class at seven | "Because" shows the reason. | "Because" দেখলেই কারণ পাবেন।
What time does Tanvir stop work? | =2;two;at two;2 p.m. | He works until two. | দুটো পর্যন্ত কাজ করেন।
Which day is the busiest? | Friday / Tuesday / Monday | Friday is the busiest day. | শুক্রবারে সবচেয়ে ভিড়।
What does Nadia do on Tuesday? | She goes to a class / She works until ten / She visits Dhaka | The shop is closed and she studies. | দোকান বন্ধ, তিনি পড়তে যান।
How old is Nadia? | =28;twenty-eight | Look for a number near her name. | নামের কাছে একটা সংখ্যা খুঁজুন।`,
    use: t("In the real test, do the questions that ask for names, numbers and dates first. They are the quickest marks.", "আসল পরীক্ষায় নাম, সংখ্যা আর তারিখের প্রশ্ন আগে করুন। এগুলোর নম্বর সবচেয়ে তাড়াতাড়ি পাওয়া যায়।"),
  }),
  skill(2, "second", {
    why: t("The first question in Speaking is about you. A calm start helps the whole test.", "Speaking-এর প্রথম প্রশ্ন আপনাকে নিয়ে। শুরুটা শান্ত হলে পুরো পরীক্ষাই ভালো যায়।"),
    points: [
      point("The examiner asks your full name, and then about your home, your work or your studies.", "Examiner পুরো নাম জিজ্ঞেস করেন, তারপর বাড়ি, কাজ বা পড়াশোনা নিয়ে।"),
      point("Use whole sentences, and add one more fact each time.", "পুরো sentence বলুন, আর প্রতিবার একটা বাড়তি তথ্য দিন।", [
        ["I'm from Sylhet. It's a green city in the north-east.", "আমি সিলেটের। উত্তর-পূর্বের সবুজ একটা শহর।"],
        ["I'm a student. I study business at a college near my home.", "আমি ছাত্র। বাড়ির কাছের একটা college-এ business পড়ি।"],
      ]),
    ],
    slips: [slip("Myself Rahim.", "I'm Rahim. / My name is Rahim.", "Native speakers never say \"Myself Rahim\".", "English-ভাষীরা কখনো \"Myself Rahim\" বলেন না।")],
    practice: `
The examiner asks: "What's your full name?" What do you say? | My name is Farhana Akter. / Myself Farhana Akter. / I am name Farhana Akter. | My name is ... is the natural form. | My name is ... বলাই স্বাভাবিক।
"Where are you from?" Which answer is best? | I'm from Bogura. It's famous for its sweet yoghurt. / Bogura. / I from Bogura. | A whole sentence and one more fact. | পুরো sentence আর একটা বাড়তি তথ্য।
* I am student in a college. | =I am a student at a college.;I am a student in a college. | You need "a" before student. | Student-এর আগে "a" লাগবে।`,
    task: {
      mode: "speak",
      prompt: t("Introduce yourself: your name, where you live, what you do, who lives with you, and one thing you enjoy.", "নিজের পরিচয় দিন: নাম, কোথায় থাকেন, কী করেন, বাসায় কে কে আছে, আর একটা প্রিয় কাজ।"),
      prepare: 30,
      speak: 45,
      checklist: [
        t("I used whole sentences.", "পুরো sentence বলেছি।"),
        t("Every sentence had a verb.", "প্রতিটা sentence-এ verb ছিল।"),
        t("I did not say \"Myself\".", "\"Myself\" বলিনি।"),
        t("I spoke for at least 30 seconds.", "কমপক্ষে ৩০ সেকেন্ড বলেছি।"),
      ],
      model: "My name is Farhana Akter, but my friends call me Rina. I'm from Bogura, and I live there with my parents and my two younger brothers. I'm a student. I study English at a college near my home. In my free time I like cooking, and on Fridays I make lunch for the whole family.",
      modelBn: "আমার নাম Farhana Akter, বন্ধুরা ডাকে Rina। আমি বগুড়ার, সেখানে বাবা-মা আর দুই ছোট ভাইয়ের সাথে থাকি। আমি ছাত্রী। বাড়ির কাছের college-এ English পড়ি। অবসরে রান্না করতে ভালো লাগে, আর শুক্রবারে পুরো পরিবারের জন্য দুপুরের খাবার বানাই।",
    },
    use: t("Record this again on Day 75. You will hear the difference.", "Day 75-এ এটা আবার record করুন। তফাতটা নিজেই শুনতে পাবেন।"),
  }),
  skill(3, "main", {
    why: t("Examiners forgive simple sentences. They do not forgive broken ones. Start with short sentences without a mistake.", "Examiner সহজ sentence-এ আপত্তি করেন না, ভাঙা sentence-এ করেন। আগে ছোট আর নির্ভুল sentence লিখুন।"),
    points: [
      point("One sentence, one idea. Begin with a capital letter and end with a full stop.", "এক sentence-এ এক কথা। শুরু বড় হাতের অক্ষরে, শেষে full stop।"),
      point("Check three things each time: a subject, a verb, and the s after he, she or it.", "প্রতিবার তিনটা জিনিস দেখুন: subject আছে? verb আছে? he, she, it-এর পরে s আছে?"),
      point("Join two short sentences with and, but or so.", "দুটো ছোট sentence জোড়া দিন and, but বা so দিয়ে।", [["The room is small, but it is clean.", "ঘরটা ছোট, কিন্তু পরিষ্কার।"]]),
    ],
    practice: `
Which one is a whole sentence? | My village has a school. / Because my village. / A school in my village. | It has a subject and a verb. | Subject আর verb দুটোই আছে।
Which one is written correctly? | I live in Dhaka. / i live in Dhaka / I live in dhaka. | Capital I, capital D and a full stop. | বড় I, বড় D, আর শেষে full stop।
The bus was late, ___ I walked. | so / but / or | The second part is the result. | দ্বিতীয় অংশ ফল।
The phone is old, ___ it works well. | but / so / because | The two ideas pull in different ways. | দুটো কথা উল্টো দিকে।
* My uncle have a big farm. | =My uncle has a big farm. | My uncle is he, so has. | My uncle মানে he, তাই has।
* In my family five people. | =There are five people in my family.;My family has five people.;I have five people in my family. | There is no verb. | Verb নেই।
* My sister she is a doctor. | =My sister is a doctor. | Say the subject once. | Subject একবারই বলুন।`,
    task: {
      mode: "write",
      prompt: t("Write five sentences about a person in your family. Say who they are, what they do, and what you like about them.", "পরিবারের একজনকে নিয়ে পাঁচটা sentence লিখুন। তিনি কে, কী করেন, আর তাঁর কোন দিকটা ভালো লাগে।"),
      words: 35,
      checklist: [
        t("Every sentence starts with a capital letter and ends with a full stop.", "প্রতিটা sentence বড় হাতের অক্ষরে শুরু, শেষে full stop।"),
        t("Every sentence has a verb.", "প্রতিটা sentence-এ verb আছে।"),
        t("There is an s on the verb after he or she.", "He বা she-র পরে verb-এ s আছে।"),
        t("I did not mix up he and she.", "He আর she গুলিয়ে ফেলিনি।"),
      ],
      model: "My grandmother lives with us. She is seventy-two years old. She gets up before everybody and makes tea for us. She tells funny stories about her old village. I like her because she is always calm.",
      modelBn: "আমার দাদি আমাদের সাথে থাকেন। তাঁর বয়স বাহাত্তর। সবার আগে উঠে তিনি আমাদের জন্য চা বানান। নিজের গ্রাম নিয়ে মজার গল্প বলেন। তাঁকে ভালো লাগে, কারণ তিনি সবসময় শান্ত।",
    },
    use: t("Later you will write longer sentences. The same three checks still find most mistakes.", "পরে লম্বা sentence লিখবেন। তখনও এই তিনটা জিনিস দেখলেই বেশির ভাগ ভুল ধরা পড়ে।"),
  }),
  skill(3, "second", {
    why: t("Dates and times are easy marks in Part 1, but there is often a change: not Tuesday, Wednesday.", "Part 1-এ তারিখ আর সময় সহজ নম্বর, কিন্তু প্রায়ই বদলে যায়: Tuesday নয়, Wednesday।"),
    points: [
      point("Half past seven is 7.30. A quarter to seven is 6.45. Ten past seven is 7.10.", "Half past seven মানে 7.30। A quarter to seven মানে 6.45। Ten past seven মানে 7.10।"),
      point("Dates are said with -th: the fifth of May. You may write 5 May or 5th May.", "তারিখ বলা হয় -th দিয়ে: the fifth of May। লিখতে পারেন 5 May বা 5th May।"),
      point("Listen for a correction: no, sorry, actually, I mean.", "শুধরে নেওয়ার শব্দ শুনুন: no, sorry, actually, I mean।"),
    ],
    practice: `
@The class starts at half past six. >> Time: ___ | =6.30;6:30;half past six;630 | Half past six is 6.30. | Half past six মানে 6.30।
@The train leaves at a quarter to nine. >> Time: ___ | =8.45;845 | A quarter to nine is 15 minutes before nine. | নয়টার ১৫ মিনিট আগে।
@Can you come at ten past four? >> Time: ___ | =4.10;410 | Ten minutes after four. | চারটার দশ মিনিট পরে।
@My birthday is on the third of March. >> Birthday: ___ | =3 March;March 3 | Third is 3. | Third মানে 3।
@We arrive on the twenty-second of August. >> Date: ___ | =22 August;August 22 | Twenty-second is 22. | Twenty-second মানে 22।
@The meeting is on Tuesday. No, sorry, on Wednesday. >> Day: ___ | =Wednesday | "No, sorry" cancels the first day. | "No, sorry" প্রথম দিনটা বাতিল করে।
@It was built in nineteen ninety-six. >> Year: ___ | =1996 | Nineteen ninety-six. | Nineteen ninety-six মানে 1996।
@The shop opens at eight on weekdays, but at ten on Saturdays. >> Saturday: opens at ___ | =10;10.00 | Eight is for weekdays. | আটটা শুধু কাজের দিনে।`,
    use: t("Learn to spell the days and months. Wednesday and February are the ones people get wrong.", "দিন আর মাসের বানান শিখুন। সবচেয়ে বেশি ভুল হয় Wednesday আর February-তে।"),
  }),
  skill(4, "main", {
    why: t("Home and family come up in almost every Part 1. Prepare ideas, not speeches.", "Part 1-এ প্রায় সবসময় বাড়ি আর পরিবার আসে। ভাবনা তৈরি রাখুন, মুখস্থ বক্তৃতা নয়।"),
    points: [
      point("Answer in two steps: the answer, and then a reason or a detail.", "দুই ধাপে উত্তর দিন: আগে উত্তর, তারপর কারণ বা বাড়তি তথ্য।", [
        ["Yes, I like my flat, because it gets a lot of light.", "হ্যাঁ, আমার flat ভালো লাগে, কারণ অনেক আলো আসে।"],
        ["There are six of us. My grandparents live with us as well.", "আমরা ছয়জন। দাদা-দাদিও আমাদের সাথে থাকেন।"],
      ]),
      point("Useful words: a flat, a house, upstairs, a balcony, quiet, crowded, relatives.", "কাজের শব্দ: flat, house, upstairs (ওপরের তলা), balcony (বারান্দা), quiet (শান্ত), crowded (ভিড়), relatives (আত্মীয়)।"),
    ],
    practice: `
"Do you live in a house or a flat?" Which answer is best? | I live in a flat on the third floor. It's small but sunny. / Flat. / I am live in a flat. | The answer and one detail. | উত্তর আর একটা বাড়তি তথ্য।
"How many people are there in your family?" | There are five of us. / We are having five peoples. / Five people is. | "There are five of us" is natural. | "There are five of us" স্বাভাবিক।
"What do you like about your home?" | I like the balcony, because I can see the river. / I like. / Because river. | Say what, then why. | কী, তারপর কেন।
* My family have four member. | =My family has four members. | One family has, and four members. | একটা family has, আর four members।
* I like my room because is quiet. | =I like my room because it is quiet. | "Because" also needs a subject. | "Because"-এর পরেও subject লাগে।`,
    task: {
      mode: "speak",
      prompt: t("Answer these three questions, one after another: Who do you live with? Which room do you like best? What would you like to change in your home?", "একটার পর একটা, তিনটা প্রশ্নের উত্তর দিন: কার সাথে থাকেন? কোন ঘর সবচেয়ে ভালো লাগে? বাড়ির কী বদলাতে চান?"),
      prepare: 30,
      speak: 60,
      checklist: [
        t("I gave a reason or a detail for each answer.", "প্রতিটা উত্তরে কারণ বা বাড়তি তথ্য দিয়েছি।"),
        t("I used because at least once.", "অন্তত একবার because বলেছি।"),
        t("I did not stop for more than three seconds.", "তিন সেকেন্ডের বেশি থামিনি।"),
      ],
      model: "I live with my wife and our little daughter. My favourite room is the kitchen, because we all sit there in the evening and talk. If I could change one thing, I would like a bigger balcony, so that we could grow some vegetables.",
      modelBn: "আমি স্ত্রী আর ছোট মেয়ের সাথে থাকি। প্রিয় ঘর রান্নাঘর, কারণ সন্ধ্যায় সবাই সেখানে বসে গল্প করি। একটা জিনিস বদলাতে পারলে বড় একটা বারান্দা চাইতাম, যাতে কিছু সবজি লাগানো যায়।",
    },
    use: t("Part 1 answers are two or three sentences long. Longer is not better here.", "Part 1-এর উত্তর দুই-তিন sentence। এখানে বেশি লম্বা মানেই ভালো নয়।"),
  }),
  skill(4, "second", {
    why: t("A paragraph is a group of sentences about one thing. An essay is only a few paragraphs.", "এক বিষয়ে কয়েকটা sentence মিলে একটা paragraph। Essay মানে এমন কয়েকটা paragraph।"),
    points: [
      point("The first sentence says what the paragraph is about. The next ones give details. The last one closes it.", "প্রথম sentence বলে paragraph-টা কী নিয়ে। পরেরগুলো বিস্তারিত দেয়। শেষেরটা কথা শেষ করে।"),
      point("Keep to one subject. If a sentence does not belong, take it out.", "এক বিষয়েই থাকুন। কোনো sentence মানানসই না হলে বাদ দিন।"),
    ],
    practice: `
Which sentence should come first? | My favourite place is my grandfather's garden. / There are mango trees there. / I go there every Friday. | It tells the reader what the paragraph is about. | পাঠককে জানায় paragraph-টা কী নিয়ে।
Paragraph: "My favourite place is the river bank. It is quiet in the morning. ___ I feel calm there." Which sentence fits the gap? | I can hear the birds. / My brother has a motorbike. / English is difficult. | Only this one is about the river bank. | শুধু এটাই নদীর পাড় নিয়ে।
A good last sentence for a paragraph about your school is | I will never forget those years. / The school has six rooms. / My first teacher was Mr Das. | It closes the subject. | এটা কথাটা শেষ করে।`,
    task: {
      mode: "write",
      prompt: t("Write one paragraph of five sentences: My favourite place.", "পাঁচ sentence-এর একটা paragraph লিখুন: My favourite place।"),
      words: 45,
      checklist: [
        t("The first sentence names the place.", "প্রথম sentence-এ জায়গার নাম আছে।"),
        t("Every sentence is about that place.", "প্রতিটা sentence ওই জায়গা নিয়ে।"),
        t("I checked a, the and the plural s.", "a, the আর plural-এর s দেখে নিয়েছি।"),
        t("The last sentence closes the paragraph.", "শেষ sentence কথাটা শেষ করে।"),
      ],
      model: "My favourite place is the roof of our building. It is five floors above the street, so the noise is far away. In the evening my neighbours bring tea and we watch the sky change colour. Some of them grow flowers in old buckets. After a hard day, ten minutes on the roof make me feel new again.",
      modelBn: "আমার প্রিয় জায়গা আমাদের ভবনের ছাদ। রাস্তা থেকে পাঁচ তলা ওপরে, তাই শব্দ অনেক দূরে। সন্ধ্যায় প্রতিবেশীরা চা নিয়ে আসেন, আমরা আকাশের রং বদলানো দেখি। কেউ কেউ পুরোনো বালতিতে ফুল লাগান। কঠিন দিনের শেষে ছাদে দশ মিনিট কাটালেই আবার চাঙ্গা লাগে।",
    },
    use: t("Writing Task 2 is four paragraphs like this one, only longer.", "Writing Task 2 এমনই চারটা paragraph, শুধু একটু লম্বা।"),
  }),
  skill(5, "main", {
    why: t("Notes completion is almost half of all Listening questions. Today you learn the way to do it.", "Listening-এর প্রায় অর্ধেক প্রশ্নই notes পূরণ। আজ এটা করার নিয়ম শিখবেন।"),
    points: [
      point("Read the notes before you listen. For each gap decide: a number, a person, a thing or a describing word?", "শোনার আগে notes পড়ুন। প্রতিটা ফাঁকের জন্য ঠিক করুন: সংখ্যা, মানুষ, জিনিস, নাকি বর্ণনার শব্দ?"),
      point("The words before the gap tell you when the answer is coming.", "ফাঁকের আগের শব্দগুলোই জানিয়ে দেয় কখন উত্তর আসছে।"),
      point("The speaker says it in other words. The notes say \"cost\", and you hear \"you pay\".", "বক্তা একই কথা অন্যভাবে বলেন। Notes-এ \"cost\", শুনবেন \"you pay\"।"),
      point("ONE WORD ONLY means one word. \"The garden\" is wrong, \"garden\" is right.", "ONE WORD ONLY মানে এক শব্দ। \"the garden\" ভুল, \"garden\" ঠিক।"),
    ],
    practice: `
"Classes are held in the ___." What kind of word is missing? | a place / a number / a person | "In the" comes before a place. | "In the"-র পরে জায়গা বসে।
"Cost: £___ for each lesson." What kind of word is missing? | a number / a place / a day | After £ comes a number. | £-এর পরে সংখ্যা।
@Good morning, Riverside Sports Centre. We have swimming classes for beginners. They are on Mondays and Thursdays. >> Classes: Mondays and ___ | =Thursdays | The notes need the plural, with s. | Plural লাগবে, s সহ।
@Each lesson takes forty-five minutes. >> Length of lesson: ___ minutes | =45 | "Takes" tells you how long. | "Takes" বলে দেয় কতক্ষণ।
@You pay six pounds for each lesson, or fifty pounds for ten. >> Cost: £___ for each lesson | =6 | Fifty is the price for ten lessons. | পঞ্চাশ হলো দশটা lesson-এর দাম।
@Your teacher will be Mr Cole. That's C, O, L, E. >> Teacher: Mr ___ | =Cole | Listen to the letters. | অক্ষরগুলো শুনুন।
@Please bring your own towel. We can lend you everything else. >> Bring: a ___ | =towel | Only the towel is yours to bring. | শুধু towel নিজে আনতে হবে।
@We meet at the main entrance, not at the pool. >> Meet at the main ___ | =entrance | "Not at the pool" is there to confuse you. | "Not at the pool" বিভ্রান্ত করার জন্য।
@Children under twelve must come with a parent. >> Children under 12 need to come with a ___ | =parent | "Must come with" becomes "need to come with". | "Must come with" এখানে "need to come with"।`,
    use: t("Now try the notes drill on paper making. It is a little faster.", "এবার কাগজ তৈরির notes drill-টা করে দেখুন। ওটা একটু দ্রুত।"),
  }),
  skill(5, "second", {
    why: t("When you know the main idea of a paragraph, you know where to look for every answer.", "Paragraph-এর মূল কথা জানা থাকলে কোন উত্তর কোথায় খুঁজবেন তা-ও জানা থাকে।"),
    points: [
      point("Ask: what is this paragraph about, and what does it say about it?", "ভাবুন: paragraph-টা কী নিয়ে, আর সে বিষয়ে কী বলছে?"),
      point("The main idea is often in the first sentence. But check the last one too, above all when you see but or however.", "মূল কথা প্রায়ই প্রথম sentence-এ থাকে। তবে শেষটাও দেখুন, বিশেষ করে but বা however থাকলে।"),
      point("An example is not the main idea. It only helps to explain it.", "উদাহরণ মূল কথা নয়। সেটা শুধু মূল কথা বোঝাতে সাহায্য করে।"),
    ],
    passage: {
      title: "Three short paragraphs",
      paragraphs: [
        ["A. People often think that rice is easy to grow. In fact it needs a great deal of water and a lot of work. Farmers must watch the fields every day, and one week without rain at the wrong time can spoil the whole crop.", "A. মানুষ প্রায়ই ভাবে ধান ফলানো সহজ। আসলে এতে প্রচুর পানি আর অনেক পরিশ্রম লাগে। কৃষককে প্রতিদিন খেত দেখতে হয়, আর ভুল সময়ে এক সপ্তাহ বৃষ্টি না হলে পুরো ফসল নষ্ট হতে পারে।"],
        ["B. Bicycles are cheap, quiet and good for your health. They take up little space in a crowded city. For short trips they are often faster than a car. It is not surprising that more and more people ride one to work.", "B. সাইকেল সস্তা, নীরব আর স্বাস্থ্যের জন্য ভালো। ভিড়ের শহরে জায়গা কম নেয়। ছোট পথে প্রায়ই গাড়ির চেয়ে দ্রুত। তাই দিন দিন আরও বেশি মানুষ এতে কাজে যাচ্ছেন, অবাক হওয়ার কিছু নেই।"],
        ["C. My first phone could only make calls. The next one took photographs. Today I use my phone to pay for food, to read the news and to talk to my cousin in Italy. One small object has changed the way I live.", "C. আমার প্রথম phone দিয়ে শুধু কথা বলা যেত। পরেরটা ছবি তুলত। এখন phone দিয়ে খাবারের দাম দিই, খবর পড়ি, ইতালিতে থাকা cousin-এর সাথে কথা বলি। ছোট একটা জিনিস আমার জীবনযাপন বদলে দিয়েছে।"],
      ],
    },
    practice: `
What is the main idea of paragraph A? | Growing rice is harder than people think. / Rice is cheap. / It rains a lot. | "In fact" brings the real message. | "In fact"-এর পরেই আসল কথা।
In paragraph A, the week without rain is | an example / the main idea / a mistake | It shows why rice is hard work. | ধান চাষ কেন কঠিন তা বোঝায়।
What is the main idea of paragraph B? | Bicycles have many advantages. / Cars are noisy. / Cities are crowded. | Every sentence gives one good point. | প্রতিটা sentence একটা ভালো দিক বলে।
Where is the main idea of paragraph C? | In the last sentence / In the first sentence / In the second sentence | The story leads to its message at the end. | গল্পটা শেষে গিয়ে মূল কথা বলে।
Choose a title for paragraph C. | How a phone changed my life / Phones in Italy / The price of food | The title must cover the whole paragraph. | শিরোনামকে পুরো paragraph ধরতে হবে।
Which title is too narrow for paragraph B? | Short trips / The good side of cycling / Why people choose bicycles | Short trips are only one of the points. | Short trips কেবল একটা দিক।`,
    use: t("This is the first step to matching headings, one of the harder question types.", "Matching headings কঠিন ধরনগুলোর একটা। এটা তার প্রথম ধাপ।"),
  }),
  skill(6, "main", {
    why: t("The topic sentence is a promise to the reader. The rest of the paragraph keeps the promise.", "Topic sentence পাঠকের কাছে একটা কথা দেওয়া। বাকি paragraph সেই কথা রাখে।"),
    points: [
      point("A topic sentence has two parts: the topic, and what you say about it.", "Topic sentence-এর দুই অংশ: বিষয়, আর সে বিষয়ে আপনার কথা।", [["Living in a big family | teaches children to share.", "বড় পরিবারে থাকা | শিশুদের ভাগ করতে শেখায়।"]]),
      point("Not too wide and not too narrow. \"Families are important\" says almost nothing. \"My cousin has two bags\" leaves nothing to add.", "বেশি বড়ও নয়, বেশি ছোটও নয়। \"Families are important\" প্রায় কিছুই বলে না। \"My cousin has two bags\"-এর পরে বলার কিছু থাকে না।"),
      point("Do not write \"In this paragraph I will tell you about...\". Just say it.", "\"In this paragraph I will tell you about...\" লিখবেন না। সরাসরি কথাটা বলুন।"),
    ],
    practice: `
Which is the best topic sentence for a paragraph on city life? | Life in a big city is expensive. / Cities. / I will write about cities. | It has a topic and a point. | বিষয় আর কথা দুটোই আছে।
"Exercise is good" is | too wide / too narrow / perfect | Good for what, and for whom? | কীসের জন্য ভালো, কার জন্য?
"I ran for ten minutes yesterday" is | too narrow / too wide / a good topic sentence | There is nothing left to explain. | বোঝানোর কিছু বাকি থাকে না।
Sentences: "You learn to cook. You manage your own money. You solve small problems alone." Which topic sentence fits? | Living away from home makes you independent. / Cooking is fun. / Money is important. | It covers all three. | তিনটাকেই ধরে।
Topic sentence: "Mobile phones make family life easier." Which sentence does not belong? | Phones are made in many countries. / Parents can call their children at any time. / Relatives abroad feel closer. | It is about factories, not family life. | এটা কারখানার কথা, পরিবারের নয়।`,
    task: {
      mode: "write",
      prompt: t("Write a paragraph that begins with a topic sentence of your own: one good thing about living with your family. Give two reasons or examples.", "নিজের একটা topic sentence দিয়ে paragraph লিখুন: পরিবারের সাথে থাকার একটা ভালো দিক। দুটো কারণ বা উদাহরণ দিন।"),
      words: 55,
      checklist: [
        t("My first sentence has a topic and a point.", "প্রথম sentence-এ বিষয় আর কথা দুটোই আছে।"),
        t("I gave two reasons or examples.", "দুটো কারণ বা উদাহরণ দিয়েছি।"),
        t("Every sentence supports the first one.", "প্রতিটা sentence প্রথমটাকে সমর্থন করে।"),
        t("There is an s on the verb after he, she and it.", "He, she, it-এর পরে verb-এ s আছে।"),
      ],
      model: "Living with my family means that I am never alone with a problem. When I failed an exam last year, my brother sat with me every evening until I understood the subject. My mother notices at once when I am worried, and she asks the right questions. Friends help too, but they are not always there at midnight.",
      modelBn: "পরিবারের সাথে থাকা মানে কোনো সমস্যায় আমি একা নই। গত বছর একটা পরীক্ষায় ফেল করলে বিষয়টা না বোঝা পর্যন্ত ভাই প্রতি সন্ধ্যায় আমার সাথে বসেছে। চিন্তায় থাকলে মা সাথে সাথে টের পান আর ঠিক প্রশ্নটা করেন। বন্ধুরাও সাহায্য করে, কিন্তু মাঝরাতে সবসময় পাশে থাকে না।",
    },
    use: t("In Task 2 each body paragraph begins with a sentence like this. Examiners read it first.", "Task 2-তে মাঝের প্রতিটা paragraph এমন একটা sentence দিয়ে শুরু হয়। Examiner আগে সেটাই পড়েন।"),
  }),
  skill(6, "second", {
    why: t("\"Tell me about your day\" is an easy question that shows the examiner your present simple.", "\"Tell me about your day\" সহজ প্রশ্ন, কিন্তু এতেই examiner আপনার present simple দেখেন।"),
    points: [
      point("Put your day in order with: first, then, after that, in the evening.", "দিনটা ক্রমে বলুন: first, then, after that, in the evening।"),
      point("Use how often: always, usually, sometimes, hardly ever.", "কত ঘন ঘন তা বলুন: always, usually, sometimes, hardly ever (প্রায় কখনোই না)।", [["I usually have breakfast at seven, but on Fridays I get up late.", "সাধারণত সাতটায় নাশতা করি, তবে শুক্রবারে দেরিতে উঠি।"]]),
    ],
    practice: `
Which is natural? | I go to bed at eleven. / I go to the bed in eleven. / I am going bed at eleven. | Go to bed, and at with a time. | Go to bed, আর সময়ের আগে at।
I ___ eat breakfast. I'm never hungry in the morning. | hardly ever / always / usually | Never hungry means almost never eats. | কখনো খিদে পায় না, তাই প্রায় খাই না।
* After that my father go to work. | =After that my father goes to work. | My father is he. | My father মানে he।
* I take bath at seven. | =I have a shower at seven.;I take a bath at seven.;I have a bath at seven.;I take a shower at seven. | You need "a". | "a" লাগবে।`,
    task: {
      mode: "speak",
      prompt: t("Describe a normal day in your life, from morning to night. Then say how Friday is different.", "সকাল থেকে রাত পর্যন্ত সাধারণ একটা দিনের কথা বলুন। তারপর বলুন শুক্রবার কীভাবে আলাদা।"),
      prepare: 30,
      speak: 60,
      checklist: [
        t("I used first, then or after that.", "First, then বা after that বলেছি।"),
        t("I used usually, always or sometimes.", "Usually, always বা sometimes বলেছি।"),
        t("I said how Friday is different.", "শুক্রবার কীভাবে আলাদা বলেছি।"),
      ],
      model: "I usually get up at half past six. First I have a cup of tea, and then I take the bus to my office. I work from nine to five, and after that I study English for an hour. In the evening I eat with my family and we talk about the day. Friday is different. I sleep longer, and in the afternoon I play football with my friends.",
      modelBn: "সাধারণত সাড়ে ছয়টায় উঠি। প্রথমে এক কাপ চা, তারপর bus-এ অফিস। নয়টা থেকে পাঁচটা কাজ করি, এরপর এক ঘণ্টা English পড়ি। সন্ধ্যায় পরিবারের সাথে খাই আর সারা দিনের গল্প করি। শুক্রবার আলাদা। বেশি ঘুমাই, আর বিকেলে বন্ধুদের সাথে football খেলি।",
    },
    use: t("Listen to your recording once and count the verbs with s. Were any missing?", "নিজের recording একবার শুনে s-ওয়ালা verb গুনুন। কোথাও বাদ পড়েছে?"),
  }),
  skill(7, "writing", {
    why: t("The writing part of your first weekly test. Nobody marks it yet: use the list to check it yourself.", "প্রথম সাপ্তাহিক test-এর writing অংশ। এখনও কেউ নম্বর দিচ্ছে না: তালিকা দেখে নিজে মিলিয়ে নিন।"),
    points: [],
    task: {
      mode: "write",
      prompt: t("Write one paragraph: Is it better to live in a big family or in a small one? Give your opinion and two reasons.", "একটা paragraph লিখুন: বড় পরিবারে থাকা ভালো, নাকি ছোট পরিবারে? নিজের মত আর দুটো কারণ দিন।"),
      words: 70,
      checklist: [
        t("My first sentence gives my opinion.", "প্রথম sentence-এ আমার মত আছে।"),
        t("I gave two reasons and one example.", "দুটো কারণ আর একটা উদাহরণ দিয়েছি।"),
        t("Every sentence has a subject and a verb.", "প্রতিটা sentence-এ subject আর verb আছে।"),
        t("I checked a, the, the plural s and the s after he, she, it.", "a, the, plural-এর s আর he, she, it-এর পরের s দেখে নিয়েছি।"),
        t("I finished in 35 minutes.", "৩৫ মিনিটে শেষ করেছি।"),
      ],
      model: "In my opinion, it is better to live in a big family. The first reason is that there is always somebody to help you. When my mother was ill, my aunt cooked for us and my grandfather took me to school. The second reason is that children learn to share and to listen. A small family is quieter, of course, and it costs less money. However, I think that help and company are worth more than a quiet house.",
      modelBn: "আমার মতে বড় পরিবারে থাকা ভালো। প্রথম কারণ, সাহায্য করার মতো কেউ সবসময় থাকে। মা অসুস্থ হলে খালা আমাদের জন্য রান্না করেছেন, দাদা আমাকে স্কুলে নিয়ে গেছেন। দ্বিতীয় কারণ, শিশুরা ভাগ করতে আর অন্যের কথা শুনতে শেখে। ছোট পরিবার অবশ্যই শান্ত, খরচও কম। তবে আমার মনে হয় শান্ত বাড়ির চেয়ে সাহায্য আর সঙ্গের দাম বেশি।",
    },
  }),
  skill(7, "speaking", {
    why: t("The speaking part of your first weekly test. Record yourself and listen back once.", "প্রথম সাপ্তাহিক test-এর speaking অংশ। Record করুন, তারপর একবার শুনুন।"),
    points: [
      point("In the real Part 2 you get a card, one minute to prepare and up to two minutes to talk. For now, one minute of talking is enough.", "আসল Part 2-তে একটা card, এক মিনিট প্রস্তুতি আর দুই মিনিট পর্যন্ত কথা। এখন এক মিনিট বললেই চলবে।"),
    ],
    task: {
      mode: "speak",
      prompt: t("Describe a person in your family who you like. Say who the person is, what he or she does, what you do together, and why you like him or her.", "পরিবারের একজন প্রিয় মানুষের কথা বলুন। তিনি কে, কী করেন, একসাথে কী করেন, আর কেন তাঁকে ভালো লাগে।"),
      prepare: 60,
      speak: 60,
      checklist: [
        t("I answered all four points on the card.", "Card-এর চারটা কথাই বলেছি।"),
        t("I kept he or she the same from start to end.", "শুরু থেকে শেষ পর্যন্ত he বা she একই রেখেছি।"),
        t("I spoke for about one minute.", "প্রায় এক মিনিট বলেছি।"),
      ],
      model: "I'd like to talk about my uncle Selim. He is my mother's younger brother, and he repairs boats in Barishal. He isn't rich, but he is the happiest person I know. When I visit him, we get up early and go out on the river, and he teaches me the names of the birds. I like him because he listens. When I talk to him, he puts down his tools and looks at me. Not many people do that.",
      modelBn: "আমি মামা Selim-এর কথা বলব। তিনি মায়ের ছোট ভাই, বরিশালে নৌকা মেরামত করেন। ধনী নন, কিন্তু আমার চেনা সবচেয়ে সুখী মানুষ। বেড়াতে গেলে আমরা ভোরে উঠে নদীতে যাই, তিনি পাখির নাম শেখান। তাঁকে ভালো লাগে কারণ তিনি মন দিয়ে শোনেন। কথা বললে যন্ত্রপাতি রেখে আমার দিকে তাকান। খুব কম মানুষ এটা করে।",
    },
  }),
];
