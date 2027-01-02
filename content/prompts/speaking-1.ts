import { topic } from "./format";

/* Part 1: questions about the learner's own life. All are new. */

export const TOPICS_1 = [
  topic("home", "home", ["Your home", "আপনার বাড়ি"], `
Let's talk about your home. Do you live in a house or a flat? | আপনার বাড়ি নিয়ে কথা বলি। আপনি বাড়িতে থাকেন নাকি flat-এ?
Which room do you spend the most time in? | কোন ঘরে সবচেয়ে বেশি সময় কাটান?
Is there anything you would like to change about your home? | বাড়ির কিছু কি বদলাতে চান?
Do you think you will live there for a long time? | সেখানে কি অনেক দিন থাকবেন বলে মনে হয়?`),
  topic("study", "education", ["Your studies", "আপনার পড়াশোনা"], `
Now I would like to ask about your studies. What do you study, or what did you study? | এবার পড়াশোনা নিয়ে জিজ্ঞেস করি। কী পড়েন, বা পড়েছেন?
Why did you choose that subject? | বিষয়টা কেন বেছে নিলেন?
Do you prefer to study alone or with other people? | একা পড়তে ভালো লাগে, নাকি অন্যদের সাথে?
Is there a subject you would like to learn in the future? | ভবিষ্যতে কি কোনো বিষয় শিখতে চান?`),
  topic("work", "work", ["Your work", "আপনার কাজ"], `
Let's talk about work. What do you do on a normal working day? | কাজ নিয়ে কথা বলি। সাধারণ একটা কাজের দিনে কী করেন?
What do you like most about your work? | কাজের কোন দিকটা সবচেয়ে ভালো লাগে?
Do you usually work better in the morning or in the evening? | সকালে ভালো কাজ করেন, নাকি সন্ধ্যায়?
Would you like to do a different job one day? | একদিন কি অন্য কোনো কাজ করতে চান?`),
  topic("meals", "food", ["Meals", "খাওয়াদাওয়া"], `
Let's talk about food. Who cooks in your home? | খাবার নিয়ে কথা বলি। আপনার বাসায় কে রান্না করেন?
What do you usually have for breakfast? | সকালে সাধারণত কী খান?
Has your taste in food changed since you were a child? | ছোটবেলার তুলনায় কি আপনার পছন্দের খাবার বদলেছে?
Is there any food from another country that you enjoy? | অন্য দেশের কোনো খাবার কি ভালো লাগে?`),
  topic("weather", "environment", ["Weather", "আবহাওয়া"], `
Now let's talk about the weather. What is the weather like in your town at this time of year? | এবার আবহাওয়া। বছরের এই সময়ে আপনার শহরে আবহাওয়া কেমন?
Which season do you like best? | কোন ঋতু সবচেয়ে ভালো লাগে?
Does the weather ever change your plans? | আবহাওয়ার কারণে কি কখনো পরিকল্পনা বদলাতে হয়?
Would you like to live in a colder country? | আরও ঠান্ডা কোনো দেশে কি থাকতে চান?`),
  topic("buses", "transport", ["Getting around", "চলাফেরা"], `
Let's talk about how you get around. How do you usually travel in your town? | চলাফেরা নিয়ে কথা বলি। শহরে সাধারণত কীভাবে যাতায়াত করেন?
What do you do during a long journey? | লম্বা পথে কী করেন?
Is it easy to get around where you live? | আপনার এলাকায় চলাফেরা কি সহজ?
Did you walk to school when you were a child? | ছোটবেলায় কি হেঁটে স্কুলে যেতেন?`),
  topic("phones", "technology", ["Mobile phones", "মোবাইল ফোন"], `
Let's talk about mobile phones. What do you use your phone for the most? | Mobile phone নিয়ে কথা বলি। Phone সবচেয়ে বেশি কী কাজে লাগান?
Do you prefer to call people or to send messages? | ফোন করতে ভালো লাগে, নাকি message পাঠাতে?
When did you get your first phone? | প্রথম phone কবে পেয়েছিলেন?
Could you live without your phone for a week? | এক সপ্তাহ কি phone ছাড়া থাকতে পারবেন?`),
  topic("friends", "people", ["Friends", "বন্ধু"], `
Now I would like to talk about friends. Do you have many friends, or a few close ones? | এবার বন্ধু নিয়ে। আপনার কি অনেক বন্ধু, নাকি অল্প কয়েকজন কাছের?
What do you usually do when you meet? | দেখা হলে সাধারণত কী করেন?
Are you still in touch with friends from school? | স্কুলের বন্ধুদের সাথে কি এখনও যোগাযোগ আছে?
Is it easy for you to make new friends? | নতুন বন্ধু করা কি আপনার জন্য সহজ?`),
  topic("music", "culture", ["Music", "গান"], `
Let's talk about music. When do you listen to music? | গান নিয়ে কথা বলি। কখন গান শোনেন?
What kind of music was popular in your home when you were young? | ছোটবেলায় আপনার বাসায় কী ধরনের গান চলত?
Have you ever learned to play an instrument? | কখনো কি কোনো বাদ্যযন্ত্র শিখেছেন?
Do you prefer live music or recordings? | সরাসরি গান ভালো লাগে, নাকি record করা?`),
  topic("shopping", "business", ["Shopping", "কেনাকাটা"], `
Let's talk about shopping. Do you enjoy buying clothes? | কেনাকাটা নিয়ে কথা বলি। কাপড় কিনতে কি ভালো লাগে?
Do you buy more things in shops or online? | দোকান থেকে বেশি কেনেন, নাকি online-এ?
What was the last thing you bought for yourself? | নিজের জন্য শেষ কী কিনেছেন?
Do you ever buy things that you do not need? | দরকার নেই এমন জিনিস কি কখনো কেনেন?`),
  topic("weekends", "free_time", ["Weekends", "ছুটির দিন"], `
Now let's talk about weekends. What do you usually do on your day off? | এবার ছুটির দিন নিয়ে। ছুটির দিনে সাধারণত কী করেন?
Do you like to plan your weekends or not? | ছুটির দিন আগে থেকে ঠিক করে রাখতে ভালো লাগে?
What did you do last weekend? | গত ছুটিতে কী করেছেন?
Would you like to have a longer weekend? | আরও লম্বা ছুটি কি চান?`),
  topic("reading", "education", ["Reading", "পড়া"], `
Let's talk about reading. What do you like to read? | পড়া নিয়ে কথা বলি। কী পড়তে ভালো লাগে?
Do you read more on paper or on a screen? | কাগজে বেশি পড়েন, নাকি screen-এ?
Did anyone read stories to you when you were a child? | ছোটবেলায় কেউ কি আপনাকে গল্প পড়ে শোনাতেন?
Do you ever read the same book twice? | একই বই কি কখনো দুবার পড়েন?`),
  topic("sleep", "food", ["Sleep", "ঘুম"], `
Let's talk about sleep. How many hours do you usually sleep? | ঘুম নিয়ে কথা বলি। সাধারণত কয় ঘণ্টা ঘুমান?
What helps you to fall asleep? | কী করলে সহজে ঘুম আসে?
Do you ever sleep during the day? | দিনে কি কখনো ঘুমান?
Did you go to bed early when you were a child? | ছোটবেলায় কি তাড়াতাড়ি ঘুমাতে যেতেন?`),
  topic("parks", "environment", ["Parks and trees", "Park ও গাছ"], `
Now let's talk about green places. Is there a park near your home? | এবার সবুজ জায়গা নিয়ে। বাড়ির কাছে কি park আছে?
How often do you spend time outside? | কত ঘন ঘন বাইরে সময় কাটান?
Have you ever planted a tree or a flower? | কখনো কি গাছ বা ফুল লাগিয়েছেন?
Should cities have more trees? | শহরে কি আরও গাছ থাকা উচিত?`),
  topic("photos", "technology", ["Photographs", "ছবি তোলা"], `
Let's talk about photographs. Do you take a lot of photographs? | ছবি তোলা নিয়ে কথা বলি। আপনি কি অনেক ছবি তোলেন?
Do you prefer to take photographs of people or of places? | মানুষের ছবি তুলতে ভালো লাগে, নাকি জায়গার?
Do you ever print your photographs? | ছবি কি কখনো print করেন?
Is there an old photograph that is important to you? | আপনার কাছে দামি কোনো পুরোনো ছবি কি আছে?`),
  topic("neighbours", "people", ["Neighbours", "প্রতিবেশী"], `
Let's talk about your neighbours. Do you know the people who live next to you? | প্রতিবেশী নিয়ে কথা বলি। পাশের বাসার মানুষদের কি চেনেন?
How often do you talk to them? | তাঁদের সাথে কত ঘন ঘন কথা হয়?
Have your neighbours ever helped you? | প্রতিবেশীরা কি কখনো আপনাকে সাহায্য করেছেন?
What makes someone a good neighbour? | ভালো প্রতিবেশী কাকে বলবেন?`),
  topic("languages", "world", ["Languages", "ভাষা"], `
Now let's talk about languages. How many languages can you speak? | এবার ভাষা নিয়ে। কয়টা ভাষা বলতে পারেন?
Why are you learning English? | English কেন শিখছেন?
What is the hardest part of learning a language? | ভাষা শেখার সবচেয়ে কঠিন অংশ কোনটা?
Would you like to learn another language after English? | English-এর পরে কি আরেকটা ভাষা শিখতে চান?`),
  topic("time", "home", ["Being on time", "সময়মতো পৌঁছানো"], `
Let's talk about time. Are you usually on time? | সময় নিয়ে কথা বলি। সাধারণত কি সময়মতো পৌঁছান?
How do you feel when other people are late? | অন্যরা দেরি করলে কেমন লাগে?
Do you wear a watch? | ঘড়ি পরেন?
Is there something you never have enough time for? | এমন কিছু কি আছে যার জন্য কখনো সময় পান না?`),
  // Everyday topics that come up again and again.
  topic("birthdays", "people", ["Birthdays", "জন্মদিন"], `
Let's talk about birthdays. How do people in your family celebrate a birthday? | জন্মদিন নিয়ে কথা বলি। আপনার পরিবারে জন্মদিন কীভাবে পালন হয়?
Did you enjoy your birthdays when you were a child? | ছোটবেলায় জন্মদিন কি ভালো লাগত?
Do you prefer to give presents or to receive them? | উপহার দিতে ভালো লাগে, নাকি পেতে?
Is there a birthday that you remember very well? | কোনো জন্মদিন কি খুব ভালো মনে আছে?`),
  topic("clothes", "culture", ["Clothes", "পোশাক"], `
Let's talk about clothes. What do you usually wear at home? | পোশাক নিয়ে কথা বলি। বাসায় সাধারণত কী পরেন?
Do you wear different clothes on special days? | বিশেষ দিনে কি আলাদা পোশাক পরেন?
Are comfortable clothes more important to you than fashionable ones? | Fashion-এর চেয়ে আরামদায়ক পোশাক কি আপনার কাছে বেশি জরুরি?
How often do you buy new clothes? | কত দিন পরপর নতুন কাপড় কেনেন?`),
  topic("news", "society", ["News", "খবর"], `
Now let's talk about the news. Where do you usually get your news from? | এবার খবর নিয়ে। সাধারণত খবর কোথা থেকে পান?
What kind of news interests you the most? | কোন ধরনের খবর সবচেয়ে বেশি টানে?
Do you talk about the news with your family? | পরিবারের সাথে কি খবর নিয়ে কথা বলেন?
Do you think that there is too much bad news? | আপনার কি মনে হয় খারাপ খবর বেশি?`),
  topic("handwriting", "education", ["Writing by hand", "হাতের লেখা"], `
Let's talk about writing by hand. How often do you write something with a pen? | হাতে লেখা নিয়ে কথা বলি। কলমে কত ঘন ঘন লেখেন?
Is your handwriting easy to read? | আপনার হাতের লেখা কি সহজে পড়া যায়?
How did you learn to write at school? | স্কুলে লেখা শিখেছিলেন কীভাবে?
Will people still write by hand in fifty years? | পঞ্চাশ বছর পরেও কি মানুষ হাতে লিখবে?`),
  topic("cooking", "food", ["Cooking", "রান্না"], `
Let's talk about cooking. Can you cook? | রান্না নিয়ে কথা বলি। রান্না করতে পারেন?
What is the first thing that you learned to cook? | প্রথম কী রান্না শিখেছিলেন?
Do you ever watch cooking programmes? | রান্নার অনুষ্ঠান কি কখনো দেখেন?
Is it better to cook alone or with somebody? | একা রাঁধা ভালো, নাকি কারও সাথে?`),
  topic("water", "environment", ["Rivers and the sea", "নদী আর সাগর"], `
Now I would like to talk about water. Do you live near a river or the sea? | এবার পানি নিয়ে কথা বলতে চাই। নদী বা সাগরের কাছে থাকেন?
Can you swim? | সাঁতার জানেন?
What do people in your country do at the seaside? | আপনার দেশের মানুষ সমুদ্রের ধারে কী করে?
Would you like to go on a long journey by boat? | নৌকায় লম্বা যাত্রায় যেতে চান?`),
  topic("helping", "people", ["Helping others", "অন্যকে সাহায্য"], `
Let's talk about helping. Who helps you when you have a problem? | সাহায্য করা নিয়ে কথা বলি। সমস্যায় পড়লে কে সাহায্য করে?
What did you do to help at home as a child? | ছোটবেলায় বাড়িতে কী সাহায্য করতেন?
Is it easy for you to ask for help? | সাহায্য চাওয়া কি আপনার পক্ষে সহজ?
Have you helped anybody this week? | এই সপ্তাহে কাউকে সাহায্য করেছেন?`),
  topic("computers", "technology", ["Computers", "কম্পিউটার"], `
Let's talk about computers. What was the first computer that you used? | Computer নিয়ে কথা বলি। প্রথম কোন computer ব্যবহার করেছিলেন?
What do you mostly do on a computer now? | এখন computer-এ বেশির ভাগ কী করেন?
Do you get tired when you look at a screen for a long time? | অনেকক্ষণ screen-এ তাকালে কি ক্লান্ত লাগে?
Is there anything that you prefer to do without a computer? | এমন কিছু কি আছে যা computer ছাড়া করতেই ভালো লাগে?`),
];
