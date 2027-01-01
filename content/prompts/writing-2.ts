import { task2 } from "./format";

/* Task 2. All questions are new. */

const AGREE = "To what extent do you agree or disagree?";
const BOTH = "Discuss both these views and give your own opinion.";

export const TASK_2 = [
  task2("cooking", "opinion", "education", ["Cooking at school", "স্কুলে রান্না শেখা"],
    [`Every student should learn to cook before leaving secondary school.\n${AGREE}`, "Secondary school শেষ করার আগে প্রত্যেক শিক্ষার্থীর রান্না শেখা উচিত। আপনি কতটা একমত বা দ্বিমত?"],
    [
      [6, `Nowadays many young people do not know how to cook. Some people think that schools should teach every student how to cook. I agree with this idea, because it is good for health and it saves money.

Firstly, cooking is important for health. If students can cook, they can make fresh food at home. Fast food has a lot of oil and sugar, and it is bad for the body. Many teenagers eat burgers and fried chicken every day and they become fat. If they learn cooking at school, they will know which food is healthy and they will eat better food. They will also teach it to their own children later.

Secondly, cooking can save money. When young people go to university or start a job, they often live alone. Eating in restaurants is expensive. For example, my brother lives in Dhaka and he spends half of his salary for food, because he cannot cook anything. If he had learned cooking at school, he can save this money for other things.

However, some people say that schools have no time for cooking because students must study mathematics and science. It is true that these subjects are important. But one hour in a week is not much time. Also some schools do not have a kitchen, so the government must help them.

In conclusion, I agree that all students should learn to cook at school. It helps them to be healthy and to save money, and it is useful for the whole life.`,
        "Answers the question with a clear opinion and a real example. But the ideas are general, linking is mechanical (Firstly, Secondly), and grammar slips in longer sentences.",
        "মত পরিষ্কার, উদাহরণও আছে। কিন্তু যুক্তি সাধারণ, linking যান্ত্রিক (Firstly, Secondly), আর লম্বা sentence-এ grammar ভুল।"],
      [7, `Cooking was once something that children learned at home, but in many families this is no longer the case. I agree that secondary schools should teach every student to prepare simple meals, although I do not think it has to take much time away from other subjects.

The strongest reason is health. Young adults who cannot cook depend on restaurants and ready meals, which usually contain far more salt and sugar than home-made food. A student who has learned to prepare rice, vegetables and eggs has a real choice, and habits formed at this age often last for decades. In this way, a few lessons could reduce health problems that cost a country much more later on.

Cooking also teaches skills that are useful beyond the kitchen. Students have to plan, measure, work within a budget and share a small space with others. These are exactly the abilities that employers say are missing in young workers. In addition, when boys and girls cook together, the old idea that the kitchen belongs to women becomes weaker.

Critics argue that schools are already overloaded and that parents should be responsible for this. I understand this concern, but not all parents have the time or the knowledge, and the children who need the lessons most are the least likely to get them at home. One double lesson a week for a single year would be enough for the basics.

In conclusion, teaching everyone to cook is a small investment with lasting benefits for health, independence and equality. I would therefore welcome it in every school.`,
        "A clear position from start to end, and each paragraph develops one idea. Good collocations (habits formed at this age, within a budget). To reach 8 the support would need to be more specific.",
        "শুরু থেকে শেষ মত পরিষ্কার, প্রতি paragraph-এ একটাই ভাবনা আর তা বিস্তারিত। ভালো collocation আছে। 8 পেতে প্রমাণ আরও নির্দিষ্ট হতে হবে।"],
      [8, `It is now quite possible to reach the age of eighteen with excellent marks in chemistry and no idea how to boil an egg. Given how much depends on what we eat, I firmly agree that practical cooking deserves a place in every secondary school.

The case rests first on public health. Diet-related illness is rising precisely among people who rely on processed food, and they often do so not by preference but because they lack an alternative. Information alone has done little to change this: most teenagers can recite the dangers of sugar while drinking it. What they are missing is competence. Someone who can turn a handful of cheap ingredients into dinner in twenty minutes no longer needs willpower to avoid a takeaway.

A second argument concerns fairness. Children with time-rich, confident parents already pick up these skills at home, whereas those whose parents work two jobs may never see a meal cooked from scratch. Leaving the matter to families therefore widens a gap that schools exist to narrow. It also perpetuates the assumption that cooking is women's work, since in many homes it is still only the daughters who are taught.

The usual objection is that the timetable is full. Yet the basics can be covered in perhaps thirty hours, and the subject reinforces others, from fractions to the chemistry of heat. Equipment is a more serious obstacle in poorer schools, but a few portable stoves are hardly beyond the reach of an education budget.

In short, cooking is neither a hobby nor a luxury but a basic tool of adult life. A school that sends its students out without it has left part of its job undone.`,
        "Every idea is extended with a reason and a concrete detail. Precise, natural words (competence, widens a gap, from scratch) and many different sentence shapes, nearly all without errors.",
        "প্রতিটা ভাবনায় কারণ আর নির্দিষ্ট উদাহরণ। শব্দ নিখুঁত ও স্বাভাবিক (competence, widens a gap), sentence-এর ধরন নানা রকম, প্রায় সবই নির্ভুল।"],
    ]),
  task2("free-transport", "opinion", "transport", ["Free public transport", "বিনা ভাড়ায় গণপরিবহন"],
    [`Cities should make buses and trains free for everyone, even if this means higher taxes.\n${AGREE}`, "কর বাড়লেও শহরের bus আর train সবার জন্য ফ্রি করা উচিত। আপনি কতটা একমত বা দ্বিমত?"],
    [[8, `Few policies sound as attractive as abolishing bus and train fares. Cleaner air and emptier roads seem a fair return for a slightly larger tax bill. Nevertheless, I believe that making public transport free for everybody would be a mistake, and that the money could achieve more if it were spent differently.

Supporters of the idea assume that price is what keeps people in their cars. In most cities this is only partly true. Drivers usually say that buses are slow, crowded or simply absent from their neighbourhood. Removing the fare does nothing about any of these problems; indeed, it may worsen them by filling existing vehicles with passengers who would otherwise have walked. A commuter who has waited forty minutes for a bus will not be won back because it costs nothing.

There is also the question of who benefits. A rise in general taxation falls on rural residents who may not see a bus from one week to the next, while a well-paid office worker in the centre travels for nothing. That is hard to defend. A more sensible approach would be to keep fares low, abolish them for students, pensioners and people on small incomes, and invest the remaining revenue in more frequent services and protected bus lanes.

I accept that free travel has one real strength: simplicity. Without tickets, buses load faster and nobody is fined for an honest mistake. However, cheap monthly passes and contactless payment offer much the same convenience at a fraction of the cost.

To conclude, while I share the aim of getting people out of their cars, I disagree with the method. Passengers want transport that is reliable first and free second, and public money should follow that order.`,
      "A nuanced but clear position. The other side is taken seriously and then answered. Flexible linking: no Firstly or Secondly at all.",
      "মত সূক্ষ্ম কিন্তু পরিষ্কার। উল্টো দিকটাকে গুরুত্ব দিয়ে তারপর জবাব। Linking নমনীয়: Firstly বা Secondly একবারও নেই।"]]),
  task2("homework", "opinion", "education", ["No homework before twelve", "বারো বছরের আগে homework নয়"],
    [`Children under the age of twelve should not be given any homework.\n${AGREE}`, "বারো বছরের কম বয়সী শিশুদের কোনো homework দেওয়া উচিত নয়। আপনি কতটা একমত বা দ্বিমত?"]),
  task2("home-work", "opinion", "work", ["Working from home", "ঘরে বসে কাজ"],
    [`People who work from home are less useful to their employer than people who come to the office every day.\n${AGREE}`, "যারা ঘরে বসে কাজ করেন, তাঁরা প্রতিদিন office-এ আসা কর্মীদের চেয়ে কম কাজে লাগেন। আপনি কতটা একমত বা দ্বিমত?"]),
  task2("wild-places", "opinion", "environment", ["Closing wild places to visitors", "বন্য জায়গায় দর্শনার্থী বন্ধ"],
    [`The only way to protect rare animals is to keep tourists out of the places where they live.\n${AGREE}`, "বিরল প্রাণী বাঁচানোর একমাত্র উপায় হলো তাদের থাকার জায়গায় পর্যটক ঢুকতে না দেওয়া। আপনি কতটা একমত বা দ্বিমত?"]),
  task2("space-money", "opinion", "science", ["Money for space", "মহাকাশের জন্য টাকা"],
    [`Governments should not spend money on exploring space while there are still hungry people on Earth.\n${AGREE}`, "পৃথিবীতে যতদিন ক্ষুধার্ত মানুষ আছে, ততদিন মহাকাশ গবেষণায় সরকারের টাকা খরচ করা উচিত নয়। আপনি কতটা একমত বা দ্বিমত?"]),
  task2("museum-price", "opinion", "culture", ["Who should pay for museums", "জাদুঘরের খরচ কে দেবে"],
    [`National museums should be free for local people, while visitors from other countries should pay.\n${AGREE}`, "জাতীয় জাদুঘর স্থানীয়দের জন্য ফ্রি হওয়া উচিত, আর বিদেশি দর্শকদের টাকা দেওয়া উচিত। আপনি কতটা একমত বা দ্বিমত?"]),

  task2("news-source", "discussion", "technology", ["Where to get the news", "খবর কোথা থেকে নেবেন"],
    [`Some people like to get the news from people they follow online. Others trust only newspapers and television.\n${BOTH}`, "কেউ কেউ online-এ যাদের follow করেন তাদের কাছ থেকে খবর নিতে পছন্দ করেন। অন্যরা শুধু পত্রিকা আর television বিশ্বাস করেন। দুই মত আলোচনা করুন আর নিজের মত দিন।"],
    [[8, `For much of the last century, the news arrived once a day and came from a handful of organisations. Today anyone with a phone can report an event within seconds. While some welcome this change, others still place their trust in traditional media, and I am closer to the second group.

Those who follow individuals online value speed and variety. During a flood or a protest, people on the spot often publish pictures hours before a camera crew arrives. They may also cover subjects that large newspapers ignore, such as life in a small town or the concerns of a minority. For younger audiences in particular, a familiar voice speaking plainly feels more honest than a presenter reading from a script.

Against this, supporters of established media point out that speed is not the same as accuracy. A newspaper employs editors whose job is to check a claim before it is printed, and it can be taken to court if it gets the facts badly wrong. An influencer faces no such pressure and is frequently paid by companies whose interests are not mentioned. Since platforms reward whatever attracts attention, a dramatic rumour will usually travel further than a careful correction.

In my view, the two are useful for different purposes. Online accounts are an excellent way of discovering that something has happened, but a poor way of finding out exactly what. I would therefore treat them as a first alert and then turn to a source that has a reputation to lose. Schools could help by teaching pupils to ask who is speaking, and who is paying them.

To sum up, although social media has made the news faster and more diverse, checking facts remains a professional skill, and that is why traditional journalism still deserves our trust.`,
      "Both views get a full paragraph with reasons, and the writer's own opinion is clear from the introduction on.",
      "দুই মতই কারণসহ আলাদা paragraph-এ, আর লেখকের নিজের মত শুরু থেকেই পরিষ্কার।"]]),
  task2("punish-theft", "discussion", "society", ["What to do with thieves", "চোরের শাস্তি"],
    [`Some people think that anyone who steals should go to prison. Others believe that thieves should repay their victims and work for the community.\n${BOTH}`, "কেউ কেউ মনে করেন, যে চুরি করে তার জেলে যাওয়া উচিত। অন্যরা মনে করেন, চোরের উচিত ক্ষতিপূরণ দেওয়া আর সমাজের জন্য কাজ করা। দুই মত আলোচনা করুন আর নিজের মত দিন।"]),
  task2("university-aim", "discussion", "education", ["What university is for", "বিশ্ববিদ্যালয় কীসের জন্য"],
    [`Some people say that the main purpose of a university is to prepare students for work. Others say that it should give them knowledge for its own sake.\n${BOTH}`, "কেউ বলেন, বিশ্ববিদ্যালয়ের মূল কাজ শিক্ষার্থীকে চাকরির জন্য তৈরি করা। অন্যরা বলেন, এর কাজ শুধু জ্ঞানের জন্যই জ্ঞান দেওয়া। দুই মত আলোচনা করুন আর নিজের মত দিন।"]),
  task2("tall-city", "discussion", "transport", ["Up or out", "ওপরে নাকি চারপাশে"],
    [`When a city grows, some people want taller buildings in the centre. Others would rather see new areas built around the city.\n${BOTH}`, "শহর বড় হলে কেউ কেউ চান কেন্দ্রে আরও উঁচু building। অন্যরা চান শহরের চারপাশে নতুন এলাকা। দুই মত আলোচনা করুন আর নিজের মত দিন।"]),
  task2("home-language", "discussion", "world", ["Which language at home", "বাসায় কোন ভাষা"],
    [`Some people think that families who move to another country should speak its language at home. Others think that they should keep their first language there.\n${BOTH}`, "কেউ কেউ মনে করেন, অন্য দেশে যাওয়া পরিবারের বাসায় সেই দেশের ভাষা বলা উচিত। অন্যরা মনে করেন, বাসায় মাতৃভাষাই রাখা উচিত। দুই মত আলোচনা করুন আর নিজের মত দিন।"]),
  task2("pocket-money", "discussion", "people", ["Money for children", "শিশুদের হাতখরচ"],
    [`Some parents give their children money every week. Others think that children should earn it by helping at home.\n${BOTH}`, "কিছু বাবা-মা সন্তানকে প্রতি সপ্তাহে হাতখরচ দেন। অন্যরা মনে করেন, বাসার কাজে সাহায্য করে তা অর্জন করা উচিত। দুই মত আলোচনা করুন আর নিজের মত দিন।"]),

  task2("food-waste", "two_questions", "food", ["Food that is thrown away", "ফেলে দেওয়া খাবার"],
    ["In many countries, families throw away more food than they did in the past.\nWhy is this happening? What could be done to change it?", "অনেক দেশে পরিবারগুলো আগের চেয়ে বেশি খাবার ফেলে দেয়। কেন এমন হচ্ছে? এটা বদলাতে কী করা যায়?"],
    [
      [6, `In many countries families are throwing away more food than before. This is a big problem because food costs money and many people in the world are hungry. In this essay I will discuss the reasons and some solutions.

There are some reasons for this problem. The first reason is that people buy too much food. Supermarkets have offers like "buy one get one free", so people buy more than they need. After some days the food becomes old and they throw it in the bin. Another reason is that people are very busy today. They plan to cook at home but they come home late and order food from a restaurant. So the vegetables in the fridge go bad.

There are also some things we can do. First of all, people should make a list before they go to shopping. If they only buy the things on the list, they will not waste food. Also, families can cook the old food in a new way, for example my mother makes fried rice from the rice of yesterday. The government can help too. It can make advertisements on television and teach children at school about food waste. Supermarkets should sell old food for a cheap price, because then poor people can buy it and the shop does not lose everything.

In conclusion, people waste food because they buy too much and they have no time. If people plan their shopping and the government teaches them, this problem will become smaller.`,
        "Both questions are answered, and the order is easy to follow. Ideas are relevant but short, and words repeat (buy, old, food).",
        "দুটো প্রশ্নেরই উত্তর আছে, সাজানোও সহজ। ভাবনা ঠিক কিন্তু ছোট, আর শব্দ বারবার ফিরে আসে (buy, old, food)।"],
      [7, `Throwing away good food used to be unthinkable for most families. Today it is an everyday event in many kitchens. This essay looks at why households have become more wasteful and suggests what both shops and consumers could do about it.

One major cause is the way food is sold. Large supermarkets encourage customers to buy more than they need through special offers and oversized packets, and a person who shops once a week has to guess what the family will eat six days later. A second cause is that many people no longer trust their own judgement. They follow the date on the packet even when the product still looks and smells perfectly fine, so a large amount of safe food ends up in the bin.

The most effective changes would therefore start in the shops. Supermarkets could sell fruit and vegetables loose, so that people living alone are not forced to buy a whole bag, and they could reduce prices on food that is close to its date. Governments, for their part, could make labels clearer by separating the date for safety from the date for best quality. At home, planning three or four meals before shopping is a simple habit that prevents most waste, and schools could teach children how to store and reuse food.

In conclusion, families waste food mainly because of how it is packed and labelled, and because planning has gone out of fashion. If shops made it easier to buy the right amount and people relied more on common sense, much of this waste would disappear.`,
        "Causes and solutions match each other, and each is explained. Linking is varied (for their part, therefore). A few ideas could still go deeper.",
        "কারণ আর সমাধান একটার সাথে একটা মেলে, প্রতিটা ব্যাখ্যা করা। Linking নানা রকম (for their part, therefore)। কিছু ভাবনা আরও গভীর হতে পারত।"],
      [8, `A generation ago, leftover rice became the next day's breakfast. In much of the world it now goes straight into the bin. The shift has less to do with carelessness than with the way modern life is organised, and any remedy has to start from there.

Two developments stand out. The first is that food has become cheap in relation to income, at least for the middle class, so wasting it no longer hurts. Retailers build on this by selling in quantities that suit their profits rather than our appetites: a single person who needs two carrots must often buy a kilo. The second is distance. People who have never grown or even prepared food have little sense of how long it keeps, and consequently treat the printed date as a command. Perfectly good yoghurt is thrown out at midnight as if it had turned to poison.

Since the causes are practical, lectures about hungry children are unlikely to help. Rules for retailers would achieve more. France, for instance, obliges large supermarkets to pass unsold food to charities, and similar laws could require shops to sell fresh produce by weight. Dates could be limited to products that genuinely become dangerous. At the household level, charging for rubbish by the kilo has proved remarkably persuasive, because it restores the small financial sting that low prices have removed.

In conclusion, households waste food because it costs them little and because they have lost the knowledge of how to keep it. Changing what shops are allowed to do, and what throwing things away costs, would be far more effective than simply asking people to feel guilty.`,
        "Explains causes rather than listing them, and the solutions follow from them. Exact, natural phrases (in relation to income, financial sting) and full control of long sentences.",
        "কারণ শুধু তালিকা নয়, ব্যাখ্যা করা, আর সমাধান সেখান থেকেই আসে। নিখুঁত, স্বাভাবিক শব্দ, আর লম্বা sentence-এ পুরো নিয়ন্ত্রণ।"],
    ]),
  task2("less-sleep", "two_questions", "food", ["Sleeping less", "কম ঘুম"],
    ["People in many countries sleep less than people did thirty years ago.\nWhat are the reasons for this? What can be done about it?", "অনেক দেশে মানুষ ত্রিশ বছর আগের চেয়ে কম ঘুমায়। এর কারণ কী? কী করা যায়?"]),
  task2("leaving-villages", "two_questions", "society", ["Leaving the village", "গ্রাম ছেড়ে যাওয়া"],
    ["Many young people leave villages to live in large cities.\nWhat problems does this cause for the villages? What could make more young people stay?", "অনেক তরুণ গ্রাম ছেড়ে বড় শহরে চলে যায়। এতে গ্রামের কী সমস্যা হয়? কী করলে আরও তরুণ গ্রামে থাকবে?"]),
  task2("repair", "two_questions", "environment", ["Repair or replace", "মেরামত নাকি নতুন কেনা"],
    ["When something breaks, most people now buy a new one and do not repair the old one.\nWhy is this so? Is it a positive or a negative development?", "কিছু নষ্ট হলে এখন বেশির ভাগ মানুষ পুরোনোটা মেরামত না করে নতুন কেনে। কেন? এটা ভালো না খারাপ পরিবর্তন?"]),
  task2("young-crime", "two_questions", "society", ["Crime among teenagers", "কিশোরদের অপরাধ"],
    ["In some cities, more crimes are committed by teenagers than before.\nWhat are the causes of this? How can it be prevented?", "কিছু শহরে কিশোররা আগের চেয়ে বেশি অপরাধ করছে। এর কারণ কী? কীভাবে ঠেকানো যায়?"]),

  task2("no-cash", "advantages", "business", ["A world without cash", "নগদ টাকা ছাড়া পৃথিবী"],
    ["Some countries plan to stop using cash completely.\nDo the advantages of this outweigh the disadvantages?", "কিছু দেশ নগদ টাকা পুরোপুরি বন্ধ করতে চায়। এর সুবিধা কি অসুবিধার চেয়ে বেশি?"],
    [[8, `In some capitals it is already difficult to pay for a coffee with coins, and a few governments would like to abolish them altogether. Although a cashless economy offers real benefits, I believe that, at present, they are outweighed by its risks.

The advantages are easy to see. Digital payments are fast, leave a record and cannot be stolen from a drawer. Shops save the hours once spent counting and transporting money, and tax offices find it harder to be cheated, since income that used to pass from hand to hand becomes visible. For a government struggling to pay for hospitals, this last point alone may seem decisive.

The drawbacks, however, fall on those least able to cope with them. Elderly people, villagers without a stable signal and migrants without a bank account would be shut out of ordinary life overnight. Even for everyone else, the system is only as strong as its weakest cable: a power cut or a cyber attack could stop an entire nation from buying bread. Cash, by contrast, works in a storm.

There is also a less obvious cost. When every purchase is recorded, someone owns the record. Whether that is a bank or a ministry, it gains a detailed picture of where we go and what we care about. Most people have nothing to hide, yet few would invite a stranger to read their diary.

On balance, therefore, the disadvantages are greater. The sensible path is to let digital payment grow, as it will in any case, while guaranteeing that cash remains accepted for those who need it and for the day when the screens go dark.`,
      "The opinion is in the introduction and every paragraph serves it. Vivid but controlled phrases, and short sentences used for effect.",
      "মত শুরুতেই, আর প্রতিটা paragraph সেটাকেই এগিয়ে নেয়। প্রাণবন্ত কিন্তু সংযত ভাষা, আর জোর দিতে ছোট sentence।"]]),
  task2("online-degree", "advantages", "education", ["Degrees taken online", "Online-এ degree"],
    ["More and more students take a whole university degree online and never visit the campus.\nDo the advantages of this outweigh the disadvantages?", "দিন দিন বেশি শিক্ষার্থী campus-এ না গিয়ে পুরো degree online-এ করছে। এর সুবিধা কি অসুবিধার চেয়ে বেশি?"]),
  task2("small-town-tourists", "advantages", "world", ["Tourists in small towns", "ছোট শহরে পর্যটক"],
    ["Many small towns now try to attract large numbers of tourists.\nWhat are the advantages and disadvantages of this for the people who live there?", "অনেক ছোট শহর এখন প্রচুর পর্যটক আনার চেষ্টা করে। সেখানকার বাসিন্দাদের জন্য এর সুবিধা আর অসুবিধা কী?"]),
  task2("three-generations", "advantages", "people", ["Three generations in one home", "এক বাসায় তিন প্রজন্ম"],
    ["In some countries, grandparents, parents and children usually live in one home.\nWhat are the advantages and disadvantages of this?", "কিছু দেশে দাদা-দাদি, বাবা-মা আর সন্তান সাধারণত এক বাসায় থাকেন। এর সুবিধা আর অসুবিধা কী?"]),
  task2("computer-nurse", "advantages", "science", ["A computer before the doctor", "ডাক্তারের আগে computer"],
    ["In some hospitals, patients first describe their problem to a computer program, and only then see a doctor.\nDo the advantages of this outweigh the disadvantages?", "কিছু হাসপাতালে রোগী আগে computer program-কে সমস্যা বলেন, তারপর ডাক্তার দেখেন। এর সুবিধা কি অসুবিধার চেয়ে বেশি?"]),

  task2("meal-delivery", "development", "food", ["Meals brought to the door", "দরজায় আসা খাবার"],
    ["In many cities, people order meals to their homes several times a week and rarely cook.\nIs this a positive or a negative development?", "অনেক শহরে মানুষ সপ্তাহে কয়েকবার খাবার order করে, রান্না প্রায় করেই না। এটা ভালো না খারাপ পরিবর্তন?"]),
  task2("fathers-home", "development", "people", ["Fathers who stay at home", "ঘরে থাকা বাবা"],
    ["In some countries, more fathers stay at home with their children while the mothers go to work.\nIs this a positive or a negative development?", "কিছু দেশে এখন বেশি বাবা সন্তানের সাথে ঘরে থাকেন আর মা কাজে যান। এটা ভালো না খারাপ পরিবর্তন?"],
    [[8, `Not long ago, a father pushing a pram on a weekday morning attracted curious looks. In a growing number of countries he is now simply part of the street. I regard this as a clearly positive development, provided that it is the result of choice.

Children are the first to gain. A father who prepares lunches and sits through fevers comes to know his child in a way that weekends never allow, and research on families repeatedly finds that such closeness benefits children well into their teens. They also grow up seeing that care is not a female duty and a career not a male privilege, which may shape their own homes one day.

The change is equally valuable for women. For decades, a mother's return to work depended on expensive nurseries or a willing grandmother. Where the father takes over, she can accept the promotion or the evening shift without paying for it in guilt. Economies benefit too, because skills that were acquired at public expense are actually used.

Some commentators worry that men who leave work will find it hard to return, or that neighbours will look down on them. These fears are not groundless. However, they describe exactly what women have faced for generations, and the answer is not to send fathers back to the office but to make career breaks normal for everyone.

In conclusion, the stay-at-home father is good news for children, for women and, quietly, for men themselves. The next step is for employers to treat a few years of raising a family as experience rather than as a gap.`,
      "Gives a clear judgement with one condition, develops three groups who gain, and answers the worry of the other side.",
      "একটা শর্তসহ পরিষ্কার রায়, তিন দলের লাভ বিস্তারিত, আর উল্টো দিকের চিন্তারও জবাব।"]]),
  task2("sports-companies", "development", "business", ["Companies that pay for sport", "খেলায় company-র টাকা"],
    ["Most large sports events are now paid for by big companies.\nIs this a positive or a negative development?", "এখন বেশির ভাগ বড় ক্রীড়া আয়োজনের খরচ দেয় বড় company। এটা ভালো না খারাপ পরিবর্তন?"]),
  task2("phone-translators", "development", "technology", ["Phones that translate", "অনুবাদ করা phone"],
    ["Phones can now translate speech at once, and fewer people are learning foreign languages.\nIs this a positive or a negative development?", "Phone এখন সাথে সাথে কথা অনুবাদ করতে পারে, আর বিদেশি ভাষা শেখা মানুষের সংখ্যা কমছে। এটা ভালো না খারাপ পরিবর্তন?"]),
];
