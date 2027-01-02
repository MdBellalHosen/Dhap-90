import { more, point, slip, t } from "./format";

/* What the 72 lessons of the plan leave out, A1 to B1. */

export const GRAMMAR_MORE_1 = [
  more(1, ["Imperatives: telling and asking somebody to do things", "আদেশ আর অনুরোধ: কাউকে কিছু করতে বলা"], 15, {
    why: t("Listening Part 2 is full of instructions, and so are test papers: Write, Choose, Do not exceed.", "Listening Part 2 নির্দেশে ভরা, প্রশ্নপত্রও তাই: Write, Choose, Do not exceed।"),
    points: [
      point("Use the base verb alone. There is no subject.", "শুধু মূল verb। Subject থাকে না।", [
        ["Turn left at the bank.", "Bank-এ বাঁয়ে ঘুরুন।"],
        ["Write no more than two words.", "দুটোর বেশি শব্দ লিখবেন না।"],
      ]),
      point("For no, put do not or don't first.", "না বলতে আগে do not বা don't।", [["Don't touch the glass.", "কাচে হাত দেবেন না।"]]),
      point("Let's is for you and me together. Please, or could you, makes an order polite.", "Let's মানে আমরা দুজনে মিলে। Please বা could you দিলে আদেশ ভদ্র হয়।", [
        ["Let's start with the easy questions.", "চলো সহজ প্রশ্ন দিয়ে শুরু করি।"],
        ["Could you close the door, please?", "দরজাটা একটু বন্ধ করবেন?"],
      ]),
    ],
    slips: [
      slip("You go straight and take the second road.", "Go straight and take the second road.", "Directions begin with the verb.", "পথ বলতে verb দিয়ে শুরু হয়।"),
      slip("Not open the window.", "Do not open the window.", "No needs do not.", "না বলতে do not লাগে।", "Don't open the window."),
    ],
    worked: ["Tell a friend the way: first straight, then right, past the school.", "Go straight on, turn right and walk past the school.", [
      ["Each step begins with a base verb: go, turn, walk.", "প্রতিটা ধাপ মূল verb দিয়ে: go, turn, walk।"],
      ["No you, no to.", "You নেই, to নেই।"],
      ["Join the last two with and.", "শেষ দুটো and দিয়ে জুড়ুন।"],
    ]],
    practice: `
___ your name in capital letters. | Write / Writing / You writing | An instruction takes the base verb. | নির্দেশে মূল verb।
___ late for the test. | Don't be / Not be / Don't | The verb is be, so: don't be. | Verb হলো be, তাই don't be।
___ have lunch before the meeting. | Let's / Let / We let | Let's = you and I together. | Let's মানে আমরা একসাথে।
___ you help me with this box, please? | Could / Do / Are | A polite way to ask. | ভদ্রভাবে চাওয়া।
___ talk in the library. | =Do not;Don't;Please do not;Please don't | Do not comes before the verb. | Verb-এর আগে do not।
Let's ___ (meet) at the gate. | =meet | After let's comes the base verb. | Let's-এর পরে মূল verb।
Let's ___ (not be) late. | =not be | Let's not + base verb. | Let's not আর মূল verb।
* Please to wait here. | =Please wait here;Wait here, please;Wait here please. | There is no to after please. | Please-এর পরে to হয় না।
* No smoke in this room. | =Do not smoke in this room;Don't smoke in this room;No smoking in this room. | Do not smoke, or no smoking. | Do not smoke, বা no smoking।
* Turn to left at the corner. | =Turn left at the corner. | Turn left takes no to. | Turn left-এ to লাগে না।`,
    use: t("When you hear a base verb at the start in Listening Part 2, a step is coming. Write it down in order.", "Listening Part 2-তে শুরুতেই মূল verb শুনলে বুঝবেন একটা ধাপ আসছে। ক্রম ধরে লিখুন।"),
  }),
  more(2, ["Adjectives: place, -ed and -ing, too and enough", "Adjective: কোথায় বসে, -ed আর -ing, too আর enough"], 20, {
    why: t("One small ending changes the meaning: a bored teacher and a boring teacher are two different problems.", "ছোট একটা শেষ অংশে অর্থ বদলায়: bored teacher আর boring teacher এক নয়।"),
    points: [
      point("An adjective stands before the noun, or after be, look, feel, sound. It never takes -s.", "Adjective বসে noun-এর আগে, বা be, look, feel, sound-এর পরে। কখনও -s নেয় না।", [
        ["two small rooms", "দুটো ছোট ঘর"],
        ["The soup smells good.", "Soup-এর গন্ধ ভালো।"],
      ]),
      point("-ed is how a person feels. -ing is the thing that makes them feel so.", "-ed মানে মানুষটার কেমন লাগছে। -ing মানে যে জিনিসে এমন লাগছে।", [["The film was boring, so I was bored.", "Film-টা একঘেয়ে ছিল, তাই আমার একঘেয়ে লাগছিল।"]]),
      point("Too stands before the adjective and means more than is good. Enough stands after it.", "Too বসে adjective-এর আগে, মানে দরকারের চেয়ে বেশি। Enough বসে পরে।", [
        ["The box is too heavy to lift.", "বাক্সটা এত ভারী যে তোলা যায় না।"],
        ["He is old enough to vote.", "ভোট দেওয়ার মতো বয়স তার হয়েছে।"],
      ]),
      point("Several adjectives go in this order: opinion, size, age, colour, where from, made of.", "একাধিক adjective-এর ক্রম: মত, আকার, বয়স, রং, কোথাকার, কী দিয়ে তৈরি।", [["a beautiful old wooden table", "একটা সুন্দর পুরোনো কাঠের table"]]),
    ],
    slips: [
      slip("I am very interesting in history.", "I am very interested in history.", "The feeling takes -ed.", "অনুভূতিতে -ed।"),
      slip("The exam was very easy to pass it.", "The exam was very easy to pass.", "No it at the end: the exam is already there.", "শেষে it নয়: the exam আগেই আছে।"),
      slip("This room is enough big.", "This room is big enough.", "Enough comes after the adjective.", "Enough adjective-এর পরে।"),
    ],
    worked: ["The news was (shock). We were all (shock).", "shocking, shocked", [
      ["The news makes the feeling: -ing.", "খবরটা অনুভূতি তৈরি করে: -ing।"],
      ["We have the feeling: -ed.", "আমাদের অনুভূতি হয়: -ed।"],
      ["The news was shocking. We were all shocked.", "তাই shocking, আর shocked।"],
    ]],
    practice: `
The lecture was so ___ that half the class fell asleep. | boring / bored / bore | The lecture makes people feel so. | Lecture-টাই এমন লাগায়।
Are you ___ in joining the club? | interested / interesting / interest | You have the feeling. | অনুভূতি আপনার।
The tea is ___ hot to drink. | too / very / enough | Too ... to = it is not possible. | Too ... to মানে সম্ভব নয়।
He isn't ___ to reach the shelf. | tall enough / enough tall / too tall | Enough comes after the adjective. | Enough adjective-এর পরে।
They live in a ___ house. | small old stone / stone old small / old small stone | Size, age, then what it is made of. | আকার, বয়স, তারপর কী দিয়ে তৈরি।
It was a very ___ (tire) journey. | =tiring | The journey makes you tired. | যাত্রাটা ক্লান্ত করে।
I was ___ (surprise) to see him there. | =surprised | I have the feeling. | অনুভূতি আমার।
* She has three bigs dogs. | =She has three big dogs. | An adjective takes no -s. | Adjective-এ -s হয় না।
* The results were disappointed. | =The results were disappointing. | Results do not feel. They make people feel. | ফলের অনুভূতি নেই, ফল মানুষকে হতাশ করে।
* The water is not enough warm. | =The water is not warm enough;The water isn't warm enough. | Warm enough. | Warm enough হবে।`,
    use: t("In Speaking, -ed for you and -ing for the thing. I was fascinated, because the story was fascinating.", "Speaking-এ নিজের জন্য -ed, জিনিসের জন্য -ing। I was fascinated, because the story was fascinating।"),
  }),
  more(3, ["used to, would, and be used to", "used to, would আর be used to"], 20, {
    why: t("Questions about childhood come in every part of Speaking. These forms answer them.", "ছোটবেলার প্রশ্ন Speaking-এর সব অংশেই আসে। এই গঠনগুলোই তার উত্তর।"),
    points: [
      point("Used to + base verb: true in the past, not now. In questions and negatives it is use to.", "Used to + মূল verb: আগে হতো, এখন হয় না। প্রশ্ন আর না-তে use to।", [
        ["I used to walk to school.", "আগে হেঁটে স্কুলে যেতাম।"],
        ["Did you use to play cricket?", "আগে cricket খেলতেন?"],
      ]),
      point("Would + base verb also tells of old habits, but only actions. Not for be, have, live, know.", "Would + মূল verb-ও পুরোনো অভ্যাস, তবে শুধু কাজের বেলায়। Be, have, live, know-এ নয়।", [["Every Friday my father would cook.", "প্রতি শুক্রবার বাবা রাঁধতেন।"]]),
      point("Be used to + noun or -ing: it is normal for me now. Get used to: it is becoming normal.", "Be used to + noun বা -ing: এখন অভ্যস্ত। Get used to: অভ্যস্ত হচ্ছি।", [
        ["I am used to the noise.", "শব্দে আমি অভ্যস্ত।"],
        ["She is getting used to living alone.", "সে একা থাকায় অভ্যস্ত হচ্ছে।"],
      ]),
    ],
    slips: [
      slip("I am used to go there as a child.", "I used to go there as a child.", "An old habit has no am.", "পুরোনো অভ্যাসে am নেই।"),
      slip("I am used to get up early.", "I am used to getting up early.", "After be used to comes -ing.", "Be used to-র পরে -ing।"),
      slip("I didn't used to like fish.", "I didn't use to like fish.", "Did already shows the past.", "Did-ই অতীত দেখায়।"),
    ],
    worked: ["When I was small we ___ (live) near a river. Now I ___ (use) to the city.", "used to live, am used", [
      ["Live is a state, so would is not possible: used to live.", "Live একটা অবস্থা, তাই would নয়: used to live।"],
      ["Now the city is normal for me: am used to.", "এখন শহরে অভ্যস্ত: am used to।"],
      ["Two forms, two meanings.", "দুটো গঠন, দুটো অর্থ।"],
    ]],
    practice: `
There ___ a cinema here, but it closed. | used to be / would be / is used to be | Be is a state, so would is wrong. | Be অবস্থা, তাই would হয় না।
I ___ driving on the left now. | am used to / used to / would | It is normal for me: be used to + -ing. | এখন অভ্যস্ত: be used to + -ing।
Did you ___ have long hair? | use to / used to / using to | After did, no -d. | Did-এর পরে -d নয়।
Every summer we ___ visit our village. | would / are used to / use to | An action that happened again and again. | বারবার করা কাজ।
It took me months to get used to ___ in English. | thinking / think / thought | After get used to comes -ing. | Get used to-র পরে -ing।
My grandmother used to ___ (tell) us stories. | =tell | Used to + base verb. | Used to + মূল verb।
He isn't used to ___ (eat) spicy food. | =eating | Be used to + -ing. | এখানে হবে: Be used to + -ing।
* I use to smoke, but I stopped. | =I used to smoke, but I stopped. | In a plain sentence it is used to. | সাধারণ sentence-এ used to।
* We would have a dog when I was ten. | =We used to have a dog when I was ten;We had a dog when I was ten. | Have here is a state. | Have এখানে অবস্থা।
* She is used to work at night. | =She is used to working at night;She used to work at night. | Be used to working, or used to work. | হয় is used to working, নয় used to work।`,
    use: t("Part 1: Did you enjoy school? Say what you used to do, and how it is now. Two sentences, two tenses.", "Part 1: Did you enjoy school? আগে কী করতেন আর এখন কেমন, দুটোই বলুন। দুই sentence, দুই tense।"),
  }),
  more(4, ["Verbs with two objects: give him a book", "দুই object-এর verb: give him a book"], 15, {
    why: t("Bangla puts the person first and adds -ke. English has two orders, and some verbs allow only one.", "বাংলায় মানুষটা আগে আসে, সাথে -কে। English-এ দুটো ক্রম, আর কিছু verb-এ শুধু একটা চলে।"),
    points: [
      point("Give, send, show, tell, teach, offer, lend: person first, then the thing. No to.", "Give, send, show, tell, teach, offer, lend: আগে মানুষ, পরে জিনিস। To নেই।", [["She gave me a pen.", "সে আমাকে একটা কলম দিল।"]]),
      point("Or the thing first, then to + person. With buy, make, cook, find it is for.", "অথবা আগে জিনিস, পরে to + মানুষ। Buy, make, cook, find-এ for।", [
        ["She gave a pen to me.", "সে একটা কলম আমাকে দিল।"],
        ["He cooked dinner for us.", "সে আমাদের জন্য রান্না করল।"],
      ]),
      point("Explain, describe, say, suggest, introduce take only the second way.", "Explain, describe, say, suggest, introduce-এ শুধু দ্বিতীয় ক্রম।", [["Could you explain the rule to me?", "নিয়মটা আমাকে বুঝিয়ে দেবেন?"]]),
      point("Say something. Tell somebody something.", "Say-র পরে কথা। Tell-এর পরে মানুষ, তারপর কথা।", [["He said that he was ill. He told me that he was ill.", "সে বলল যে সে অসুস্থ। সে আমাকে বলল যে সে অসুস্থ।"]]),
    ],
    slips: [
      slip("Explain me this question.", "Explain this question to me.", "Explain takes the thing first.", "Explain-এর পরে আগে জিনিসটা।"),
      slip("He said me that he was busy.", "He told me that he was busy.", "With a person, use tell.", "মানুষ থাকলে tell।"),
      slip("She gave to me a gift.", "She gave me a gift.", "Person first: no to.", "মানুষ আগে এলে to নেই।", "She gave a gift to me."),
    ],
    worked: ["Put in order: (my brother) (a letter) (I sent).", "I sent my brother a letter.", [
      ["Send allows both orders.", "Send-এ দুই ক্রমই চলে।"],
      ["Person first, without to: I sent my brother a letter.", "মানুষ আগে, to ছাড়া: I sent my brother a letter।"],
      ["Or: I sent a letter to my brother.", "অথবা: I sent a letter to my brother।"],
    ]],
    practice: `
Can you lend ___ ten pounds? | me / to me / for me | Person first, no to. | মানুষ আগে, to নেই।
The guide showed the map ___ us. | to / for / - | Thing first, then to. | আগে জিনিস, তারপর to।
My mother made a cake ___ my friends. | for / to / - | Make goes with for. | Make-এর সাথে for।
She ___ me an interesting story. | told / said / explained | Tell + person. | Tell-এর পরে মানুষ।
He suggested a good restaurant ___. | to us / us / for us that | Suggest takes the thing first. | Suggest-এ আগে জিনিস।
Please describe the thief ___ the police. | =to | Describe something to somebody. | এখানে হবে: Describe something to somebody।
My uncle bought a bicycle ___ me. | =for | Buy something for somebody. | এখানে হবে: Buy something for somebody।
* The teacher explained us the answer. | =The teacher explained the answer to us. | The thing first, then to us. | আগে the answer, তারপর to us।
* He said me his name. | =He told me his name;He said his name;He said his name to me. | Tell me, or say to me. | Tell me, বা say to me।
* They offered to him a job. | =They offered him a job;They offered a job to him. | Person first, no to. | মানুষ আগে এলে to নেই।`,
    use: t("In Speaking Part 2 you often say who told, gave or taught you something. Say it without to.", "Speaking Part 2-তে প্রায়ই বলতে হয় কে বলেছে, দিয়েছে, শিখিয়েছে। To ছাড়া বলুন।"),
  }),
  more(5, ["myself, each other, someone, anything", "myself, each other, someone, anything"], 15, {
    why: t("Small words, but a wrong one changes who did what.", "ছোট শব্দ, কিন্তু ভুল হলে কে কী করল তা-ই বদলে যায়।"),
    points: [
      point("Myself, yourself, himself: the same person does it and gets it. By myself = alone.", "Myself, yourself, himself: যে করে তার ওপরেই হয়। By myself মানে একা।", [
        ["He cut himself.", "সে নিজেকে কেটে ফেলেছে।"],
        ["I learnt English by myself.", "আমি নিজে নিজে English শিখেছি।"],
      ]),
      point("Each other: A does it to B, and B does it to A.", "Each other: A করে B-কে, B-ও করে A-কে।", [["The two sisters help each other.", "দুই বোন একে অন্যকে সাহায্য করে।"]]),
      point("Some- in plain sentences, any- in questions and after not. All of them take a singular verb.", "সাধারণ sentence-এ some-, প্রশ্নে আর not-এর পরে any-। সবগুলোতেই verb একবচন।", [
        ["Somebody is at the door.", "দরজায় কেউ একজন।"],
        ["I didn't see anybody.", "আমি কাউকে দেখিনি।"],
        ["Everyone has a phone.", "সবার phone আছে।"],
      ]),
      point("No- already means not. Do not use two.", "No- মানেই না। দুবার না নয়।", [["Nobody came.", "কেউ আসেনি।"]]),
    ],
    slips: [
      slip("I didn't see nobody.", "I didn't see anybody.", "Two negatives are one too many.", "দুটো না বেশি হয়ে যায়।", "I saw nobody."),
      slip("Everybody have a dream.", "Everybody has a dream.", "Everybody takes a singular verb.", "Everybody-র verb একবচন।"),
      slip("We enjoyed at the party.", "We enjoyed ourselves at the party.", "Enjoy needs an object.", "Enjoy-এর পরে object লাগে।", "We enjoyed the party."),
    ],
    worked: ["Rina and Mina looked at ___. (Rina at Mina, Mina at Rina)", "each other", [
      ["Themselves would mean in a mirror: Rina at Rina.", "Themselves হলে মানে আয়নায় নিজেকে।"],
      ["Here one looks at the other.", "এখানে একজন অন্যজনকে দেখছে।"],
      ["Each other.", "তাই each other।"],
    ]],
    practice: `
The machine switches ___ off at night. | itself / himself / each other | The machine does it to the machine. | যন্ত্রটা নিজেই নিজেকে বন্ধ করে।
My friend and I write to ___ every month. | each other / ourselves / us | I write to her, and she writes to me. | আমি তাকে, সে আমাকে।
I don't know ___ about cars. | anything / nothing / something | After not comes any-. | Not-এর পরে any-।
___ in my family speaks English. | Nobody / Anybody / Somebodies | A plain sentence that means not one person. | মানে একজনও না।
Everything ___ ready for the party. | is / are / were | Everything takes a singular verb. | Everything-এর verb একবচন।
She lives by ___ in a small flat. | =herself | By herself = alone. | By herself মানে একা।
Help ___ to some tea, all of you. | =yourselves | You are many people. | আপনারা অনেকে, তাই yourselves।
* Nobody don't like him. | =Nobody likes him. | Nobody already means no. | Nobody-তেই না আছে।
* I did it by my own. | =I did it on my own;I did it by myself. | On my own, or by myself. | On my own, বা by myself।
* Everyone were happy. | =Everyone was happy. | Everyone takes a singular verb. | Everyone-এর verb একবচন।`,
    use: t("Essays: everyone is, nobody has. Check the verb after these words when you read your essay again.", "Essay-তে: everyone is, nobody has। শেষে পড়ার সময় এই শব্দগুলোর পরের verb দেখে নিন।"),
  }),
  more(6, ["Word building 1: making nouns", "শব্দ বানানো ১: noun তৈরি"], 25, {
    why: t("The step from 6 to 7 in Writing asks for the right form of the word. One family gives you four words.", "Writing-এ 6 থেকে 7-এ যেতে শব্দের ঠিক রূপ লাগে। একটা শব্দ থেকে চারটা শব্দ পাওয়া যায়।"),
    points: [
      point("From verbs: -tion, -ment, -ance, -al, -ure.", "Verb থেকে: -tion, -ment, -ance, -al, -ure।", [], {
        table: {
          head: ["Verb", "Noun", "বাংলা"],
          rows: [
            ["educate, produce, solve", "education, production, solution", "শিক্ষা, উৎপাদন, সমাধান"],
            ["develop, improve, agree", "development, improvement, agreement", "উন্নয়ন, উন্নতি, চুক্তি"],
            ["perform, exist, assist", "performance, existence, assistance", "কাজের মান, অস্তিত্ব, সহায়তা"],
            ["arrive, propose, survive", "arrival, proposal, survival", "আগমন, প্রস্তাব, টিকে থাকা"],
            ["fail, press, expose", "failure, pressure, exposure", "ব্যর্থতা, চাপ, সংস্পর্শ"],
          ],
        },
      }),
      point("From adjectives: -ness, -ity, -th, -cy.", "Adjective থেকে: -ness, -ity, -th, -cy।", [], {
        table: {
          head: ["Adjective", "Noun", "বাংলা"],
          rows: [
            ["happy, weak, aware", "happiness, weakness, awareness", "সুখ, দুর্বলতা, সচেতনতা"],
            ["able, real, possible", "ability, reality, possibility", "ক্ষমতা, বাস্তবতা, সম্ভাবনা"],
            ["long, strong, wide", "length, strength, width", "দৈর্ঘ্য, শক্তি, প্রস্থ"],
            ["efficient, accurate, private", "efficiency, accuracy, privacy", "দক্ষতা, নির্ভুলতা, গোপনীয়তা"],
          ],
        },
      }),
      point("People: -er, -or, -ist, -ian, -ant, -ee.", "মানুষ বোঝাতে: -er, -or, -ist, -ian, -ant, -ee।", [["employer and employee, scientist, politician, assistant", "মালিক আর কর্মী, বিজ্ঞানী, রাজনীতিবিদ, সহকারী"]]),
    ],
    slips: [
      slip("The develop of the city was fast.", "The development of the city was fast.", "After the you need a noun.", "The-এর পরে noun লাগে।"),
      slip("Health is important for a long live.", "Health is important for a long life.", "Live is the verb, life the noun.", "Live হলো verb, life হলো noun।"),
      slip("The arrive of tourists changed the town.", "The arrival of tourists changed the town.", "Arrive, arrival.", "Arrive থেকে arrival।"),
    ],
    worked: ["The ___ (fail) of the plan led to a loss of ___ (confident).", "failure, confidence", [
      ["The ... of: a noun is needed.", "The ... of: এখানে noun লাগে।"],
      ["Fail makes failure, not fail-tion.", "Fail থেকে failure।"],
      ["Confident ends in -ent, so the noun ends in -ence.", "Confident-এর শেষে -ent, তাই noun-এ -ence।"],
    ]],
    practice: `
There has been a great ___ in air quality. | improvement / improve / improving of | An adjective stands before a noun. | Adjective-এর পরে noun।
Her ___ to help others is her best quality. | willingness / willing / will | Willing + ness. | Willing থেকে willingness।
The ___ of the bridge is 200 metres. | length / long / longness | Long, length. | Long থেকে length।
Good pay brings job ___. | satisfaction / satisfy / satisfied | Satisfy, satisfaction. | Satisfy থেকে satisfaction।
He trained as an ___ and now keeps the company's books. | accountant / accounter / account | The person: accountant. | মানুষটা: accountant।
The ___ (survive) of the species is at risk. | =survival | Survive, survival. | Survive থেকে survival।
Many people value their ___ (private). | =privacy | Private, privacy. | Private থেকে privacy।
We need more ___ (aware) of the problem. | =awareness | Aware, awareness. | Aware থেকে awareness।
* The arrive of the train was late. | =The arrival of the train was late;The train arrived late. | The ... of needs a noun. | The ... of-এ noun লাগে।
* Pollution is a dangerous for our healthy. | =Pollution is a danger to our health;Pollution is dangerous for our health. | Danger and health are the nouns. | Danger আর health হলো noun।`,
    use: t("When you learn a word, learn its family: produce, production, productive, productively. Collect them in your own words.", "একটা শব্দ শিখলে তার পরিবারটাও শিখুন: produce, production, productive, productively। নিজের শব্দে জমা রাখুন।"),
  }),
  more(7, ["Word building 2: adjectives, adverbs and prefixes", "শব্দ বানানো ২: adjective, adverb আর prefix"], 25, {
    why: t("Economic or economical? Historic or historical? These pairs show an examiner how exact your words are.", "Economic না economical? Historic না historical? এসব জোড়ায় বোঝা যায় আপনার শব্দ কত নিখুঁত।"),
    points: [
      point("Adjectives: -ful, -less, -ous, -ive, -al, -able.", "Adjective বানাতে: -ful, -less, -ous, -ive, -al, -able।", [
        ["harmful and harmless, dangerous, effective, environmental, reliable", "ক্ষতিকর আর নিরীহ, বিপজ্জনক, কার্যকর, পরিবেশগত, নির্ভরযোগ্য"],
      ]),
      point("Adverbs: adjective + -ly. But fast, hard, late, well have their own forms, and hardly means almost not.", "Adverb: adjective + -ly। তবে fast, hard, late, well নিজের রূপে থাকে, আর hardly মানে প্রায় না।", [["He works hard. He hardly works.", "সে কঠোর পরিশ্রম করে। সে প্রায় কাজই করে না।"]]),
      point("Opposites: un-, in-, im- before p and m, il- before l, ir- before r, dis-.", "উল্টো অর্থ: un-, in-, p আর m-এর আগে im-, l-এর আগে il-, r-এর আগে ir-, dis-।", [["unhappy, inaccurate, impossible, illegal, irregular, dishonest", "অসুখী, ভুল, অসম্ভব, বেআইনি, অনিয়মিত, অসৎ"]]),
      point("Four pairs to know.", "চারটা জোড়া চিনে রাখুন।", [], {
        table: {
          head: ["One", "The other"],
          rows: [
            ["economic: about the economy (অর্থনৈতিক)", "economical: cheap to use (সাশ্রয়ী)"],
            ["historic: important in history (ঐতিহাসিক গুরুত্বের)", "historical: about the past (ইতিহাসসংক্রান্ত)"],
            ["sensitive: easily hurt (সংবেদনশীল)", "sensible: wise (বিচক্ষণ)"],
            ["considerable: large (যথেষ্ট)", "considerate: kind to others (সহানুভূতিশীল)"],
          ],
        },
      }),
    ],
    slips: [
      slip("He drives very careful.", "He drives very carefully.", "How he drives: an adverb.", "কীভাবে চালায়: adverb।"),
      slip("The result was unpossible to explain.", "The result was impossible to explain.", "Before p: im-.", "P-এর আগে im-।"),
      slip("She studied hardly for the exam.", "She studied hard for the exam.", "Hardly means almost not.", "Hardly মানে প্রায় না।"),
    ],
    worked: ["The ___ (economy) crisis affected ___ (equal) the rich and the poor.", "economic, equally", [
      ["Before the noun crisis: an adjective. About the economy: economic.", "Crisis noun, তার আগে adjective। অর্থনীতির বিষয়: economic।"],
      ["How it affected them: an adverb, equally.", "কীভাবে প্রভাব ফেলল: adverb, equally।"],
      ["The economic crisis affected equally the rich and the poor.", "তাই economic আর equally।"],
    ]],
    practice: `
This car is very ___: it uses little petrol. | economical / economic / economy | Cheap to use: economical. | খরচ কম: economical।
It was ___ of you to bring an umbrella. | sensible / sensitive / senseless | Wise: sensible. | বিচক্ষণ: sensible।
The number fell ___ after 2010. | sharply / sharp / sharpen | How it fell: an adverb. | কীভাবে পড়ল: adverb।
It is ___ to drive without a licence. | illegal / unlegal / inlegal | Before l: il-. | L-এর আগে il-।
I could ___ hear him, because the music was so loud. | hardly / hard / harder | Hardly = almost not. | Hardly মানে প্রায় না।
Plastic is ___ (harm) to sea animals. | =harmful | Harm + ful. | এখানে হবে: Harm + ful।
Your answer is ___ (complete). Write the last part too. | =incomplete | Not complete: in-. | সম্পূর্ণ নয়: in-।
The price is ___ (reason) for such a good hotel. | =reasonable | Reason + able. | এখানে হবে: Reason + able।
* The population increased steady. | =The population increased steadily. | How it increased: steadily. | কীভাবে বাড়ল: steadily।
* He gave an unregular answer. | =He gave an irregular answer. | Before r: ir-. | R-এর আগে ir-।`,
    use: t("In Task 1 you need both: a sharp fall (adjective + noun) and fell sharply (verb + adverb). Use one of each.", "Task 1-এ দুটোই লাগে: a sharp fall (adjective + noun) আর fell sharply (verb + adverb)। একটা করে ব্যবহার করুন।"),
  }),
  more(8, ["Commas and apostrophes", "Comma আর apostrophe"], 20, {
    why: t("Punctuation is part of the grammar mark. A few rules cover almost every comma in an essay.", "Grammar-এর নম্বরে যতিচিহ্নও আছে। অল্প কয়টা নিয়মেই essay-র প্রায় সব comma হয়ে যায়।"),
    points: [
      point("After an opening word or part: However, In 2010, If it rains,", "শুরুর শব্দ বা অংশের পরে: However, In 2010, If it rains,", [["If prices rise, people buy less.", "দাম বাড়লে মানুষ কম কেনে।"]]),
      point("No comma when if, because or when stands in the middle.", "If, because, when মাঝখানে এলে comma নেই।", [["People buy less if prices rise.", "দাম বাড়লে মানুষ কম কেনে।"]]),
      point("Before and, but, so, when they join two whole sentences. Around extra information.", "And, but, so দুটো পুরো sentence জুড়লে তার আগে। বাড়তি তথ্যের দুই পাশে।", [["The plan, which costs little, could work.", "পরিকল্পনাটা, যার খরচ কম, কাজে লাগতে পারে।"]]),
      point("Never between the subject and its verb.", "Subject আর তার verb-এর মাঝে কখনও নয়।", [["People who live in cities earn more.", "শহরে থাকা মানুষ বেশি আয় করে।"]]),
      point("Apostrophe: one owner 's, many owners s'. It's = it is. Its = of it.", "Apostrophe: একজনের হলে 's, অনেকের হলে s'। It's মানে it is। Its মানে তার।", [["The city's roads, the students' results, its size", "শহরের রাস্তা, ছাত্রদের ফল, তার আকার"]]),
    ],
    slips: [
      slip("The company lost it's best workers.", "The company lost its best workers.", "It's always means it is or it has.", "It's মানে সবসময় it is বা it has।"),
      slip("In the 1990's, people wrote letters.", "In the 1990s, people wrote letters.", "A plural takes no apostrophe.", "বহুবচনে apostrophe হয় না।"),
    ],
    worked: ["Where do the commas go? However in many countries the cost which is high stops people.", "However, in many countries the cost, which is high, stops people.", [
      ["An opening word: comma after However.", "শুরুর শব্দ: However-এর পরে comma।"],
      ["Which is high is extra: a comma on each side.", "Which is high বাড়তি তথ্য: দুই পাশে comma।"],
      ["Nothing between people and the rest.", "বাকি কোথাও নয়।"],
    ]],
    practice: `
Which one is correct? | Although it is cheap, it is safe. / Although it is cheap it, is safe. / Although, it is cheap it is safe. | Comma after the opening part. | শুরুর অংশের পরে comma।
Which one is correct? | He failed because he was ill. / He failed, because, he was ill. / He failed. Because he was ill. | Because in the middle takes no comma. | মাঝে because এলে comma নেই।
Which one is correct? | The students' union has 300 members. / The students union's has 300 members. / The student's, union has 300 members. | The union of many students. | অনেক ছাত্রের সংগঠন।
Which one is correct? | Parents who work need help. / Parents who work, need help. / Parents, who work need help. | No comma between subject and verb. | Subject আর verb-এর মাঝে comma নয়।
Which one is correct? | My brother, who lives in Sylhet, is a doctor. / My brother who lives in Sylhet, is a doctor. / My brother, who lives in Sylhet is a doctor. | Extra information: two commas. | বাড়তি তথ্যে দুটো comma।
Which one is correct? | Therefore, the city should act. / Therefore the, city should act. / Therefore the city, should act. | Comma after an opening word. | শুরুর শব্দের পরে comma।
The dog hurt ___ leg. | its / it's / its' | Of it: its. | তার: its।
___ been a long day. | It's / Its / Its' | It has: it's. | It has মানে it's।
Which one is correct? | In the 1980s, few people had phones. / In the 1980's, few people had phones. / In the 1980s' few people had phones. | A plural year takes no apostrophe. | বহুবচন সালে apostrophe নেই।
Which one is correct? | I called, but nobody answered. / I called but, nobody answered. / I, called but nobody answered. | Before but, when it joins two sentences. | দুই sentence জুড়লে but-এর আগে।`,
    use: t("Check one thing at a time: first every opening part, then every 's. It takes one minute.", "একবারে একটা জিনিস দেখুন: আগে সব শুরুর অংশ, তারপর সব 's। এক মিনিট লাগে।"),
  }),
  more(9, ["both, either, neither, so do I", "both, either, neither, so do I"], 15, {
    why: t("Discussion essays have two sides, and Listening Part 3 has two speakers who agree or do not.", "Discussion essay-তে দুই পক্ষ, আর Listening Part 3-তে দুজন, যারা একমত হন বা হন না।"),
    points: [
      point("Both = the two together, plural verb. Either = one of two. Neither = not one of two, usually a singular verb.", "Both মানে দুটোই, verb বহুবচন। Either মানে দুটোর একটা। Neither মানে একটাও না, verb সাধারণত একবচন।", [
        ["Both views are common.", "দুটো মতই প্রচলিত।"],
        ["Neither answer is right.", "কোনো উত্তরই ঠিক নয়।"],
      ]),
      point("Both ... and, either ... or, neither ... nor. The same form stands on both sides.", "Both ... and, either ... or, neither ... nor। দুই পাশে একই গঠন।", [["It is neither cheap nor safe.", "এটা না সস্তা, না নিরাপদ।"]]),
      point("With or and nor the verb follows the nearer one.", "Or আর nor-এ verb মেলে কাছেরটার সাথে।", [["Either the teacher or the students are wrong.", "হয় শিক্ষক, নয় ছাত্ররা ভুল।"]]),
      point("To agree: So do I, So am I. After a negative: Neither do I, Neither can I.", "একমত হতে: So do I, So am I। না-এর পরে: Neither do I, Neither can I।", [["I love tea. So do I. I can't swim. Neither can I.", "আমি চা ভালোবাসি। আমিও। আমি সাঁতার পারি না। আমিও না।"]]),
    ],
    slips: [
      slip("Both of the plans is good.", "Both of the plans are good.", "Both is two: are.", "Both মানে দুটো: are।"),
      slip("I don't like neither of them.", "I don't like either of them.", "Not + either.", "Not-এর সাথে either।", "I like neither of them."),
      slip("I like coffee. So I do.", "I like coffee. So do I.", "Do comes before I.", "Do বসে I-এর আগে।"),
    ],
    worked: ["Tom: I didn't understand the lecture. You did not understand either. What do you say?", "Neither did I.", [
      ["Tom's sentence is negative: neither.", "Tom-এর কথাটা না-বোধক: neither।"],
      ["It is past: did.", "অতীত: did।"],
      ["The verb comes first: Neither did I.", "Verb আগে: Neither did I।"],
    ]],
    practice: `
___ my parents are teachers. | Both / Either / Neither | The two together, plural verb. | দুজনেই, verb বহুবচন।
You can pay ___ by card or in cash. | either / both / neither | Either ... or. | এখানে হবে: Either ... or।
Neither of the two roads ___ safe. | is / are / be | Neither takes a singular verb in formal English. | Formal English-এ neither-এর verb একবচন।
"I'm tired." "So ___ I." | am / do / is | I am tired: so am I. | I am tired, তাই so am I।
"I don't smoke." "___ do I." | Neither / So / Either | After a negative. | না-এর পরে neither।
The hotel was ___ clean nor quiet. | =neither | Neither ... nor. | এখানে হবে: Neither ... nor।
She speaks ___ French and German. | =both | Both ... and. | এখানে হবে: Both ... and।
* Either Rafi or his brothers is coming. | =Either Rafi or his brothers are coming;Either Rafi or his brothers will come. | The verb follows brothers. | Verb মেলে brothers-এর সাথে।
* I can't find neither of my keys. | =I can't find either of my keys;I can find neither of my keys. | Not + either. | Not-এর সাথে either।
* "I went to Cox's Bazar." "So went I." | =So did I;"I went to Cox's Bazar." "So did I." | Went is a normal verb in the past: did. | Went অতীত: did।`,
    use: t("In Listening Part 3, So do I and Me neither mean agreement. Listen for them in matching questions.", "Listening Part 3-তে So do I আর Me neither মানে একমত। Matching প্রশ্নে এগুলো খেয়াল করুন।"),
  }),
  more(10, ["Future continuous: will be doing", "Future continuous: will be doing"], 15, {
    why: t("Part 3 asks what life will be like in twenty years. This tense paints that picture.", "Part 3-তে প্রশ্ন আসে কুড়ি বছর পর জীবন কেমন হবে। এই tense সেই ছবিটা আঁকে।"),
    points: [
      point("Will be + -ing: in the middle of it at a time in the future.", "Will be + -ing: ভবিষ্যতের একটা সময়ে কাজটা চলতে থাকবে।", [["This time tomorrow I will be sitting the test.", "কাল এই সময় আমি পরীক্ষা দিতে থাকব।"]]),
      point("Also for what is normal or already planned. It sounds softer than will.", "স্বাভাবিকভাবে বা আগে থেকে ঠিক করা কাজেও। Will-এর চেয়ে নরম শোনায়।", [["Will you be using the car tonight?", "আজ রাতে গাড়িটা লাগবে আপনার?"]]),
      point("Not with know, want, need, believe.", "Know, want, need, believe-এ নয়।", [["In ten years we will need more water.", "দশ বছরে আমাদের আরও পানি লাগবে।"]]),
    ],
    slips: [
      slip("In 2050 most people will living in cities.", "In 2050 most people will be living in cities.", "Will be + -ing.", "নিয়ম: Will be + -ing।"),
      slip("At nine tonight I will watch the match, so don't call.", "At nine tonight I will be watching the match, so don't call.", "You will be in the middle of it.", "তখন কাজটা চলতে থাকবে।"),
    ],
    worked: ["What will people ___ (do) in offices in 2040?", "be doing", [
      ["A time in the future: 2040.", "ভবিষ্যতের একটা সময়: 2040।"],
      ["What is going on then: continuous.", "তখন কী চলতে থাকবে: continuous।"],
      ["Will people be doing.", "তাই: Will people be doing।"],
    ]],
    practice: `
Don't phone at eight. We ___ dinner. | will be having / will have had / have | In the middle of it at eight. | আটটায় খাওয়া চলতে থাকবে।
By 2035 many of us ___ from home. | will be working / will working / are work | Will be + -ing. | এখানে হবে: Will be + -ing।
In the future people ___ more energy. | will need / will be needing to / need will | Need is a state verb. | Need অবস্থার verb।
___ you be staying with us tonight? | Will / Do / Are | A polite question about a plan. | পরিকল্পনা নিয়ে ভদ্র প্রশ্ন।
This time next week I ___ on a beach. | will be lying / will lie / lie | This time next week: in the middle. | সামনের সপ্তাহে এই সময়: চলতে থাকবে।
At noon tomorrow they will be ___ (fly) to London. | =flying | Will be + -ing. | এখানে হবে: Will be + -ing।
Robots will ___ (do) most factory work by then. | =be doing;do | Be doing shows it is going on. | Be doing বোঝায় চলতে থাকবে।
* Will you coming to the class tomorrow? | =Will you be coming to the class tomorrow;Are you coming to the class tomorrow;Will you come to the class tomorrow? | Will you be coming. | এখানে হবে: Will you be coming।
* Children will be knowing more than we do. | =Children will know more than we do. | Know takes no -ing. | Know-এ -ing হয় না।
* At this time tomorrow I will driving home. | =At this time tomorrow I will be driving home. | Be is missing. | Be বাদ পড়েছে।`,
    use: t("Part 3: In twenty years, most of us will probably be working from home. Add probably, and say why.", "Part 3: In twenty years, most of us will probably be working from home। Probably যোগ করুন, তারপর কেন।"),
  }),
];
