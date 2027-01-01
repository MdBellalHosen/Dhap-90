import { grammar, point, slip, t } from "./format";

/* Week 10: B2 to C1 */

export const GRAMMAR_10 = [
  grammar(55, {
    why: t("It puts weight on one word by changing the order. One good inversion in an essay shows a wide range.", "ক্রম বদলে একটা কথায় জোর দেয়। Essay-তে একটা ঠিকঠাক inversion-ই দেখায় আপনার grammar কত বিস্তৃত।"),
    points: [
      point("After a negative or limiting word at the start, use the order of a question: never, rarely, seldom, not only, only then, under no circumstances.", "শুরুতে না-বোধক বা সীমা টানা শব্দ এলে পরেরটুকু প্রশ্নের ক্রমে: never, rarely, seldom, not only, only then, under no circumstances।", [
        ["Never have I seen such a crowd.", "এমন ভিড় আমি কখনও দেখিনি।"],
        ["Not only is it cheap, but it is also fast.", "এটা শুধু সস্তা নয়, দ্রুতও।"],
      ]),
      point("With a normal verb add do, does or did.", "সাধারণ verb হলে do, does, did যোগ করুন।", [["Rarely does he complain.", "সে কদাচিৎ অভিযোগ করে।"]]),
      point("In formal writing, inversion can take the place of if: Had I known, Should you need help, Were I rich.", "Formal লেখায় if-এর বদলেও হয়: Had I known, Should you need help, Were I rich।", [["Had they listened, the accident would not have happened.", "তারা শুনলে দুর্ঘটনাটা ঘটত না।"]]),
    ],
    slips: [
      slip("Never I have eaten such good fish.", "Never have I eaten such good fish.", "Have goes before the subject.", "Have বসে subject-এর আগে।", "I have never eaten such good fish."),
      slip("Not only he sings, but he also dances.", "Not only does he sing, but he also dances.", "A normal verb needs does.", "সাধারণ verb-এ does লাগে।"),
    ],
    worked: ["Change it: We rarely see such success. Rarely ___ such success.", "do we see", [
      ["Rarely moves to the start, so the order changes.", "Rarely শুরুতে গেল, তাই ক্রম বদলাবে।"],
      ["See is a normal verb, present, with we: do.", "See সাধারণ verb, present, we: do।"],
      ["Rarely do we see such success.", "তাই: rarely do we see।"],
    ]],
    practice: `
Seldom ___ such kindness. | have I met / I have met / I met | The order of a question follows seldom. | Seldom-এর পরে প্রশ্নের ক্রম।
Not only ___ late, but he also forgot the tickets. | did he arrive / he arrived / he did arrive | Arrive needs did. | Arrive-এর জন্য did।
Only when I got home ___ that my bag was missing. | did I notice / I noticed / noticed I | The change comes in the main part. | মূল অংশে ক্রম বদলায়।
Under no circumstances ___ the door. | should you open / you should open / you open should | A negative phrase at the start. | শুরুতে না-বোধক কথা।
___ you need more information, please call us. | Should / If should / Would | Should you need = if you need. | Should you need মানে if you need।
___ I known about the strike, I would have taken the bus. | Had / If / Have | Had I known = if I had known. | Had I known মানে if I had known।
Rarely ___ she make a mistake. | =does | Make is present, with she. | Make present tense-এ, she-র সাথে does।
* Never I will forget that day. | =Never will I forget that day;I will never forget that day. | Will goes before I. | Will বসে I-এর আগে।
* Not only the food is good, but it is also cheap. | =Not only is the food good, but it is also cheap. | Is goes before the food. | Is বসে the food-এর আগে।
* Only then I understood the problem. | =Only then did I understand the problem. | Understand needs did. | Understand-এর জন্য did।`,
    use: t("One inversion in a whole essay, in a sentence you are sure of. Two already sound strange.", "পুরো essay-তে একটা, যেটা নিয়ে নিশ্চিত। দুটোতেই অস্বাভাবিক লাগে।"),
  }),
  grammar(56, {
    why: t("It splits one idea in two to show what matters most. Speakers do it all the time.", "একটা কথাকে দুই ভাগ করে আসল অংশটা দেখায়। কথায় খুব চলে।"),
    points: [
      point("It is or was ... that or who puts the light on one part.", "It is/was ... that/who একটা অংশে আলো ফেলে।", [
        ["It was my teacher who helped me.", "আমার শিক্ষকই আমাকে সাহায্য করেছিলেন।"],
        ["It is in the morning that I work best.", "সকালেই আমার কাজ সবচেয়ে ভালো হয়।"],
      ]),
      point("What ... is puts the light on the end.", "What ... is শেষ অংশে আলো ফেলে।", [["What I need is a long holiday.", "আমার দরকার একটা লম্বা ছুটি।"]]),
      point("The reason why ... is that, not because.", "The reason why ... is that হয়, because নয়।", [["The reason why I left is that I was bored.", "চলে যাওয়ার কারণ, একঘেয়ে লাগছিল।"]]),
    ],
    slips: [
      slip("It was my brother broke the window.", "It was my brother who broke the window.", "The second part needs who or that.", "দ্বিতীয় অংশে who বা that লাগে।", "It was my brother that broke the window.", "My brother broke the window."),
      slip("The reason is because he is lazy.", "The reason is that he is lazy.", "Reason and because say the same thing twice.", "Reason আর because একই কথা দুবার বলে।"),
    ],
    worked: ["Put the light on \"the price\": The price worries customers most.", "It is the price that worries customers most.", [
      ["Begin with it is.", "It is দিয়ে শুরু।"],
      ["Add the part that matters: the price.", "যে অংশে জোর, সেটা: the price।"],
      ["Then that and the rest.", "তারপর that আর বাকিটা।"],
    ]],
    practice: `
It was in 1971 ___ Bangladesh became independent. | that / which / when it | It was ... that, also for times. | সময়ের সাথেও it was ... that।
___ I like about this city is the food. | What / That / Which | The thing that I like: what. | যে জিনিসটা ভালো লাগে: what।
It is parents ___ should teach manners, not schools. | who / which / what | Parents are people. | Parents মানুষ, তাই who।
The reason why he failed is ___ he did not practise. | that / because / why | The reason is that. | The reason is that, because নয়।
What children need ___ time with their parents. | is / are / that | What ... is. | What ... is গঠন।
It ___ not until 1920 that women could vote there. | was / is / did | The year is in the past. | সালটা অতীতের।
It was the noise ___ kept me awake. Use the word that fits people and things. | =that;which | It was ... that. | It was ... that গঠন।
* What he wants it is a better job. | =What he wants is a better job. | There is no it here. | এখানে it লাগে না।
* It was last summer when we met him for the first time there. | =It was last summer that we met him there for the first time;It was last summer that we met him for the first time there. | After it was use that. | It was-এর পরে that।
* The reason why I am late is because the bus broke down. | =The reason why I am late is that the bus broke down;I am late because the bus broke down. | The reason is that. | The reason is that, because নয়।`,
    use: t("Start a Part 3 answer with: What worries me is..., or What I find interesting is...", "Part 3-এর উত্তর শুরু করুন: What worries me is..., বা What I find interesting is..."),
  }),
  grammar(57, {
    why: t("English usually keeps its order. Moving one part to the front links it to the sentence before, or makes it strong.", "English সাধারণত ক্রম বদলায় না। একটা অংশ সামনে আনলে আগের কথার সাথে জোড়া লাগে, বা জোর বাড়ে।"),
    points: [
      point("Place and time can go first. After a place, the verb may come before the subject.", "জায়গা আর সময় আগে আসতে পারে। জায়গার পরে verb subject-এর আগেও বসে।", [
        ["At the top of the hill stands an old temple.", "পাহাড়ের চূড়ায় একটা পুরনো মন্দির দাঁড়িয়ে।"],
      ]),
      point("A word for the whole sentence goes first, with a comma: Surprisingly, Clearly, Unfortunately.", "পুরো কথা নিয়ে মন্তব্য আগে বসে, পরে comma: Surprisingly, Clearly, Unfortunately।", [["Surprisingly, sales went up.", "আশ্চর্যের কথা, বিক্রি বেড়েছে।"]]),
      point("Do, does or did before the verb makes it stronger in a normal sentence.", "সাধারণ sentence-এ verb-এর আগে do, does, did জোর বাড়ায়।", [["I do understand your problem.", "আপনার সমস্যাটা আমি সত্যিই বুঝি।"]]),
    ],
    slips: [
      slip("Surprising, he won.", "Surprisingly, he won.", "A comment on the sentence is an adverb.", "পুরো sentence নিয়ে মন্তব্য হলে adverb।"),
      slip("He does works hard.", "He does work hard.", "After does the verb is plain.", "Does-এর পরে verb সাদামাটা।", "He works hard."),
    ],
    worked: ["Link the second sentence to the first: The house has a large garden. An old mango tree stands in the middle of the garden.", "In the middle of it stands an old mango tree.", [
      ["The garden is known from the first sentence.", "Garden আগের sentence থেকে জানা।"],
      ["Put the known thing first: in the middle of it.", "জানা জিনিস আগে: in the middle of it।"],
      ["The new thing goes last: an old mango tree.", "নতুন জিনিস শেষে: an old mango tree।"],
    ]],
    practice: `
___, the old plan was cheaper. | Interestingly / Interesting / Interested | A comment on the whole sentence is an adverb. | পুরো sentence নিয়ে মন্তব্য, তাই adverb।
In the north of the island ___ two small villages. | lie / lies / are lying there | Villages is plural. | Villages বহুবচন।
I ___ like spicy food. I really do! | do / am / does | Do makes like stronger. | Do এখানে জোর বাড়ায়।
Which one sounds right after "We reached the lake."? | On the far side stood a small hut. / A small hut on the far side stood. / Stood on the far side a small hut was. | The place links back to the lake. | জায়গাটা lake-এর সাথে জোড়া লাগে।
Next to the school ___ a new library. | is / are / it is | One library: is. | একটা library: is।
She ___ tell me, but I forgot. | did / does / was | Did makes the past stronger. | Did অতীতে জোর বাড়ায়।
___ (fortunate), nobody was hurt in the fire. | =Fortunately | A comment on the whole sentence is an adverb. | পুরো sentence নিয়ে মন্তব্য, তাই adverb।
* Here the bus comes! | =Here comes the bus! | After here the verb comes first. | Here-এর পরে verb আগে।
* He did enjoyed the trip. | =He did enjoy the trip;He enjoyed the trip. | After did the verb is plain. | Did-এর পরে verb সাদামাটা।
* Obvious, the cost is too high. | =Obviously, the cost is too high. | A comment on the whole sentence is an adverb. | পুরো sentence নিয়ে মন্তব্য, তাই adverb।`,
    use: t("In maps and processes put the place first: To the north of the river is a new car park.", "Map-এর বর্ণনায় জায়গা আগে আনুন: To the north of the river is a new car park।"),
  }),
  grammar(58, {
    why: t("Natural speech leaves out what is clear. If you say every word, you sound like a textbook.", "যা বোঝাই যায়, স্বাভাবিক কথায় তা বাদ পড়ে। সব শব্দ বললে বইয়ের মতো শোনায়।"),
    points: [
      point("After and, but, or you can leave out a repeated subject or verb.", "And, but, or-এর পরে একই subject বা verb বাদ দেওয়া যায়।", [["He opened the door and (he) went out.", "সে দরজা খুলে বেরিয়ে গেল।"]]),
      point("Keep only the helping verb in the second part.", "দ্বিতীয় অংশে শুধু সাহায্যকারী verb রাখুন।", [
        ["I can swim, but my brother can't.", "আমি সাঁতার পারি, ভাই পারে না।"],
        ["She has finished, and so have I.", "সে শেষ করেছে, আমিও।"],
      ]),
      point("So + helping verb + subject agrees with yes. Neither + helping verb + subject agrees with no.", "হ্যাঁ-তে মিল: So + helping verb + subject। না-তে মিল: Neither + helping verb + subject।", [["I don't smoke. Neither do I.", "আমি smoke করি না। আমিও না।"]]),
      point("To alone can stand for a whole action: I would like to.", "শুধু to দিয়েও পুরো কাজ বোঝানো যায়: I would like to।", []),
    ],
    slips: [
      slip("I like tea and so my sister does.", "I like tea and so does my sister.", "So does my sister: the helping verb comes first.", "So-র পরে আগে helping verb।"),
      slip("\"Are you coming?\" \"Yes, I want.\"", "\"Are you coming?\" \"Yes, I want to.\"", "Keep to.", "To রাখতে হবে।"),
    ],
    worked: ["My parents don't eat beef, and ___ I. (the same for me)", "neither do", [
      ["The first part is negative: don't.", "প্রথম অংশ না-বোধক: don't।"],
      ["Agreeing with no: neither.", "না-তে মিল: neither।"],
      ["The helping verb for I is do.", "I-এর helping verb হলো do।"],
    ]],
    practice: `
She speaks French, and ___ does her son. | so / neither / too | Both do it: so. | দুজনেই বলে: so।
I haven't seen the film, and ___ has he. | neither / so / either | Both have not: neither. | দুজনেই দেখেনি: neither।
"Would you like to come?" "Yes, I'd love ___." | to / it / - | To stands for to come. | To মানে এখানে to come।
He said he would call, but he ___. | didn't / doesn't / hasn't to | It is in the past. | অতীতের কথা।
Some students passed and others ___. | didn't / not / no | Did not pass. | পাস করেনি: didn't।
I have been to Chittagong, but my wife ___. | hasn't / isn't / doesn't | The first part has have been. | প্রথম অংশে have been আছে।
"I am tired." "So ___ I." | =am | The first part has am. | প্রথম অংশে am আছে।
* My father can drive and so my mother can. | =My father can drive and so can my mother. | The helping verb comes first. | Helping verb আগে বসে।
* I don't like coffee. So do I. | =I don't like coffee. Neither do I. | Agreeing with no: neither. | না-তে মিল: neither।
* I wanted to help, but I couldn't to. | =I wanted to help, but I couldn't. | After could there is no to. | Could-এর পরে to থাকে না।`,
    use: t("In Speaking, short agreement sounds natural: So do I. In Writing, use full forms.", "Speaking-এ ছোট করে মিল দেখানো স্বাভাবিক: So do I। Writing-এ পুরোটা লিখুন।"),
  }),
  grammar(59, {
    why: t("Formal English has a few special patterns after demand, suggest, essential. They appear in Reading, and they look like mistakes.", "Demand, suggest, essential-এর পরে formal ইংরেজিতে বিশেষ গঠন। Reading-এ থাকে, দেখলে ভুল মনে হয়।"),
    points: [
      point("After suggest, recommend, demand, insist, propose + that, the verb is plain, even with he and she.", "Suggest, recommend, demand, insist, propose + that-এর পরে verb সাদামাটা, he বা she থাকলেও।", [["The doctor recommended that he stop smoking.", "Doctor পরামর্শ দিলেন তিনি যেন smoke ছাড়েন।"]]),
      point("The same after it is essential, important, vital that.", "It is essential, important, vital that-এর পরেও একই।", [["It is essential that every child be safe.", "প্রতিটা শিশু নিরাপদ থাকা একান্ত জরুরি।"]]),
      point("You may also use should: It is important that he should rest. In everyday British English people often use the normal present.", "Should দিয়েও বলা যায়: It is important that he should rest। রোজকার British ইংরেজিতে সাধারণ present-ও চলে।", []),
    ],
    slips: [
      slip("I suggest that he takes a rest.", "I suggest that he take a rest.", "In formal English the verb is plain after suggest that.", "Formal ইংরেজিতে suggest that-এর পরে verb সাদামাটা।", "I suggest that he should take a rest."),
      slip("It is important to children eat fruit.", "It is important that children eat fruit.", "A new subject needs that, or for ... to.", "নতুন subject এলে that, বা for ... to।", "It is important for children to eat fruit."),
    ],
    worked: ["The law demands that every driver ___ (have) a licence. Write the formal form.", "have", [
      ["Demand + that: a special pattern.", "Demand + that: বিশেষ গঠন।"],
      ["The verb is plain, also with one driver.", "একজন driver হলেও verb সাদামাটা।"],
      ["Have, not has.", "Has নয়, have।"],
    ]],
    practice: `
The committee recommended that the school ___ closed. Choose the formal form. | be / is / being | Recommend that + plain verb. | Recommend that-এর পরে সাদামাটা verb।
It is vital that she ___ the medicine every day. Choose the formal form. | take / takes / taking | Vital that + plain verb. | Vital that-এর পরে সাদামাটা verb।
They insisted that he ___ with them. Choose the formal form. | stay / stays / staying | Insist that + plain verb. | Insist that-এর পরে সাদামাটা verb।
It is important ___ everyone to vote. | for / that / of | For + person + to. | For + ব্যক্তি + to গঠন।
I propose that the meeting ___ not be held on Friday. | should / is / does | Should is also correct here. | এখানে should-ও ঠিক।
"The teacher suggested that we work in pairs." What did the teacher want? | us to work in pairs / to know if we worked in pairs / to work in a pair with us | It is a proposal, not a report. | এটা প্রস্তাব, খবর নয়।
The rules demand that every player ___ (wear) a helmet. Write the formal form. | =wear | Demand that + plain verb. | Demand that-এর পরে সাদামাটা verb।
* The doctor advised that she rests for a week. | =The doctor advised that she rest for a week;The doctor advised that she should rest for a week;The doctor advised her to rest for a week. | Advise that + plain verb. | Advise that-এর পরে সাদামাটা verb।
* It is essential for children sleep enough. | =It is essential for children to sleep enough;It is essential that children sleep enough. | For + person + to. | For + ব্যক্তি + to গঠন।
* He suggested that we should to wait. | =He suggested that we should wait;He suggested that we wait;He suggested waiting. | No to after should. | Should-এর পরে to হয় না।`,
    use: t("A safe one for conclusions: It is essential that governments act now.", "Conclusion-এর জন্য নিরাপদ একটা: It is essential that governments act now।"),
  }),
  grammar(60, {
    why: t("Reports say what people think without naming them. It sounds careful and academic.", "কারা ভাবে তা না বলে \"ধারণা করা হয়\" বলতে লাগে। সাবধানী আর academic শোনায়।"),
    points: [
      point("It is + said, believed, thought, known, expected + that.", "It is-এর পরে said, believed, thought, known, expected, তারপর that।", [["It is believed that the city is 3,000 years old.", "ধারণা করা হয় শহরটা ৩,০০০ বছরের পুরনো।"]]),
      point("Or start with the subject: be + participle + to.", "অথবা subject দিয়ে শুরু: be + participle + to।", [["The city is believed to be 3,000 years old.", "শহরটা ৩,০০০ বছরের পুরনো বলে ধারণা করা হয়।"]]),
      point("If the thing happened earlier, use to have + participle.", "আগে ঘটে থাকলে to have + participle।", [["He is said to have sold his first painting at twelve.", "শোনা যায়, বারো বছর বয়সে তিনি প্রথম ছবি বিক্রি করেন।"]]),
    ],
    slips: [
      slip("It is believe that sugar is bad.", "It is believed that sugar is bad.", "Is takes the participle.", "Is-এর পরে past participle।"),
      slip("The river is said that it is clean.", "The river is said to be clean.", "Subject first: said to be.", "Subject আগে এলে said to be।", "It is said that the river is clean."),
    ],
    worked: ["People think that the painting is a copy. The painting ___ a copy.", "is thought to be", [
      ["The sentence starts with the painting.", "Sentence শুরু the painting দিয়ে।"],
      ["People think becomes is thought.", "People think হয় is thought।"],
      ["Then to + verb: to be.", "তারপর to + verb: to be।"],
    ]],
    practice: `
It is widely ___ that exercise improves mood. | known / know / knowing | Is takes the participle. | Is-এর পরে past participle।
The new bridge is expected ___ in May. | to open / that opens / opening | Be expected to + verb. | Be expected to-র পরে verb।
He is said ___ five languages as a child. He was very clever. | to have learnt / to learn / that he learnt | It happened long before now. | অনেক আগে ঘটেছে: to have + participle।
___ is thought that the fire started in the kitchen. | It / There / That | The pattern is it is thought that. | গঠনটা it is thought that।
Coffee is believed ___ from Ethiopia. | to come / that it comes / coming | Be believed to + verb. | Be believed to-র পরে verb।
There are ___ to be 300 islands in the lake. | said / say / saying | There are said to be. | There are said to be গঠন।
It has been ___ (show) that reading reduces stress. | =shown;showed | Been takes the participle. | Been-এর পরে past participle।
* It says that cats have nine lives. | =It is said that cats have nine lives;People say that cats have nine lives;Cats are said to have nine lives. | Nobody in particular says it: it is said. | নির্দিষ্ট কেউ বলছে না: it is said।
* The king is believed to died in 1642. | =The king is believed to have died in 1642. | It happened earlier: to have + participle. | আগে ঘটেছে: to have + participle।
* It is hope that the school will open soon. | =It is hoped that the school will open soon. | Is takes the participle. | Is-এর পরে past participle।`,
    use: t("Use it once in Task 2 for a common opinion: It is often argued that zoos protect animals. Then give your own view.", "Task 2-তে প্রচলিত মত দিতে একবার লিখুন: It is often argued that zoos protect animals। তারপর নিজের মত দিন।"),
  }),
];
