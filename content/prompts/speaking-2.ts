import { card } from "./format";

/* Part 2 cards, each with the Part 3 questions that follow it. All are new. */

export const CARDS = [
  card("teacher", "education", ["A teacher who helped you", "যে শিক্ষক সাহায্য করেছেন"],
    ["Describe a teacher who helped you to enjoy a subject.", "এমন একজন শিক্ষকের কথা বলুন যিনি একটা বিষয় ভালো লাগাতে সাহায্য করেছেন।"],
    ["who the teacher was", "what subject he or she taught", "what the lessons were like", "and explain how this teacher changed the way you felt about the subject"], `
What makes a lesson interesting for children? | কী থাকলে শিশুদের কাছে class মজার হয়?
Should teachers be strict? | শিক্ষকের কি কড়া হওয়া উচিত?
Will computers replace teachers one day? | একদিন কি computer শিক্ষকের জায়গা নেবে?
Why do some countries pay teachers better than others? | কিছু দেশে শিক্ষকের বেতন বেশি কেন?
How has teaching changed since your parents were at school? | আপনার বাবা-মায়ের সময়ের তুলনায় পড়ানো কীভাবে বদলেছে?`,
    [[7, `I'd like to talk about Mr Karim, who taught me maths when I was about fourteen. Before that, maths was the subject I was most afraid of. I used to sit at the back and hope that nobody would notice me.

What made his lessons different was that he never started with a rule. He'd come in with a problem from real life, something like how much paint you need for this classroom, and he'd let us argue about it for ten minutes. Only then would he show us the rule, and by that time we actually wanted it. He was also very patient. If you made a mistake, he'd say, "Good, now we have something to talk about," so people stopped being embarrassed.

I remember one day when I got completely stuck at the board. Instead of telling me to sit down, he asked the class to give me hints, one word at a time. It turned into a sort of game, and in the end I solved it myself.

After that year my marks went up, but more importantly I stopped thinking that I was bad at maths. I'm a software engineer now, so I use that kind of thinking every day, and I honestly don't think I'd be doing this job without him.`,
      "About 190 words: nearly two minutes at a calm speed. One small story makes it personal, and every point on the card is there.",
      "প্রায় ১৯০ শব্দ: শান্ত গতিতে প্রায় দুই মিনিট। ছোট একটা গল্পে কথাটা নিজের হয়েছে, আর card-এর সব point আছে।"]]),
  card("meal", "food", ["A meal you enjoyed", "ভালো লাগা একটা খাবার"],
    ["Describe a meal that you enjoyed very much.", "এমন একটা খাবারের কথা বলুন যা খুব ভালো লেগেছিল।"],
    ["what you ate", "where you were", "who you were with", "and explain why you enjoyed this meal so much"], `
Why do families eat together less often now? | পরিবার এখন কম একসাথে খায় কেন?
Is food in restaurants healthier than food at home? | Restaurant-এর খাবার কি বাসার চেয়ে স্বাস্থ্যকর?
How can parents teach children to eat well? | বাবা-মা কীভাবে সন্তানকে ভালো খাওয়া শেখাতে পারেন?
Should governments put a tax on sweet drinks? | মিষ্টি পানীয়ের ওপর কি সরকারের কর বসানো উচিত?
Why is food such an important part of festivals? | উৎসবে খাবার এত গুরুত্বপূর্ণ কেন?`,
    [[6, `I want to talk about a meal that I had last winter in my grandmother's house. She lives in a village near Jashore.

We ate rice, duck curry and some small cakes that are made from rice and sugar. In our country we call them pitha. My grandmother cooked everything by herself and she started very early in the morning. The food was very hot and it smelled really nice.

I was with my parents, my two cousins and my uncle. We sat on the floor in the kitchen because it was cold outside and the kitchen was warm. We talked a lot and my uncle told us funny stories about when my father was a child.

I enjoyed this meal because we don't meet very often. I live in Dhaka and my cousins live in Chittagong, so we are only together one or two times in a year. Also the food was fresh. My grandmother has her own ducks and vegetables, and I think the taste is much better than in the city. When I came back to Dhaka I tried to cook the same thing, but it was not the same.`,
      "Easy to follow and long enough. Mostly simple sentences that are right. For 7 it needs less common words and more varied sentences.",
      "বুঝতে সহজ, যথেষ্ট লম্বা। বেশির ভাগ সহজ sentence, সঠিক। 7 পেতে কম প্রচলিত শব্দ আর নানা রকম sentence লাগবে।"]]),
  card("journey", "transport", ["A journey that went wrong", "যে যাত্রায় গোলমাল হয়েছিল"],
    ["Describe a journey that did not go as you had planned.", "এমন একটা যাত্রার কথা বলুন যা পরিকল্পনামতো হয়নি।"],
    ["where you were going", "how you were travelling", "what went wrong", "and explain how you felt about it afterwards"], `
Why do people enjoy travelling even when it is tiring? | ক্লান্তিকর হলেও মানুষ ঘুরতে ভালোবাসে কেন?
What could make public transport in your country better? | আপনার দেশের গণপরিবহন কীভাবে আরও ভালো হতে পারে?
Will people fly less in the future? | ভবিষ্যতে মানুষ কি কম উড়োজাহাজে চড়বে?
Is it better to travel alone or in a group? | একা ঘোরা ভালো, নাকি দলে?
How do traffic problems affect a city? | যানজট একটা শহরের কী ক্ষতি করে?`),
  card("clean-place", "environment", ["A place with clean air", "পরিষ্কার বাতাসের জায়গা"],
    ["Describe a natural place that you would like to visit again.", "এমন একটা প্রাকৃতিক জায়গার কথা বলুন যেখানে আবার যেতে চান।"],
    ["where it is", "when you went there", "what you did there", "and explain why you would like to go back"], `
Why are some people not interested in nature? | কিছু মানুষের প্রকৃতিতে আগ্রহ নেই কেন?
What are the biggest environmental problems in your country? | আপনার দেশে পরিবেশের সবচেয়ে বড় সমস্যা কী?
Who should protect the environment, governments or ordinary people? | পরিবেশ কে রক্ষা করবে, সরকার নাকি সাধারণ মানুষ?
Can tourism be good for natural places? | পর্যটন কি প্রাকৃতিক জায়গার জন্য ভালো হতে পারে?
What might happen if cities keep growing? | শহর বাড়তেই থাকলে কী হতে পারে?`),
  card("useful-thing", "technology", ["A thing you use every day", "রোজ ব্যবহারের জিনিস"],
    ["Describe a piece of equipment that you use almost every day.", "প্রায় প্রতিদিন ব্যবহার করেন এমন একটা যন্ত্রের কথা বলুন।"],
    ["what it is", "how long you have had it", "what you use it for", "and explain how your life would be different without it"], `
Which invention has changed daily life the most? | কোন আবিষ্কার রোজকার জীবন সবচেয়ে বদলেছে?
Do older people find new technology difficult? | বয়স্কদের কাছে কি নতুন প্রযুক্তি কঠিন?
Why do people replace things that still work? | জিনিস ঠিক থাকতেও মানুষ বদলায় কেন?
Does technology give us more free time or less? | প্রযুক্তিতে কি অবসর বাড়ে, নাকি কমে?
Should children learn to write computer programs? | শিশুদের কি program লেখা শেখা উচিত?`),
  card("decision", "people", ["A difficult decision", "কঠিন একটা সিদ্ধান্ত"],
    ["Describe a difficult decision that you made.", "আপনার নেওয়া একটা কঠিন সিদ্ধান্তের কথা বলুন।"],
    ["what you had to decide", "who you talked to about it", "what you decided in the end", "and explain why the decision was difficult"], `
Do young people make decisions differently from older people? | তরুণরা কি বয়স্কদের চেয়ে আলাদাভাবে সিদ্ধান্ত নেয়?
Should parents choose what their children study? | সন্তান কী পড়বে তা কি বাবা-মায়ের ঠিক করা উচিত?
Is it better to decide quickly or slowly? | দ্রুত সিদ্ধান্ত ভালো, নাকি ধীরে?
Why do some people avoid making decisions at work? | কিছু মানুষ কাজে সিদ্ধান্ত এড়িয়ে যায় কেন?
How do advertisements influence what we decide to buy? | বিজ্ঞাপন কেনার সিদ্ধান্তে কীভাবে প্রভাব ফেলে?`),
  card("business", "business", ["A small business you like", "পছন্দের একটা ছোট ব্যবসা"],
    ["Describe a small shop or business that you like to use.", "আপনার পছন্দের একটা ছোট দোকান বা ব্যবসার কথা বলুন।"],
    ["what it sells or does", "where it is", "how often you go there", "and explain why you like it"], `
Why do many small businesses close in their first years? | অনেক ছোট ব্যবসা শুরুর দিকেই বন্ধ হয় কেন?
Are large supermarkets better for customers than small shops? | ক্রেতার জন্য কি বড় supermarket ছোট দোকানের চেয়ে ভালো?
What qualities does a person need to start a business? | ব্যবসা শুরু করতে কী গুণ লাগে?
How has online shopping changed city centres? | Online কেনাকাটা শহরের কেন্দ্র কীভাবে বদলেছে?
Should schools teach students about money? | স্কুলে কি টাকাপয়সা নিয়ে শেখানো উচিত?`),
  card("discovery", "science", ["Something you learned about science", "বিজ্ঞানের একটা জানা কথা"],
    ["Describe something interesting that you learned about science or nature.", "বিজ্ঞান বা প্রকৃতি নিয়ে জানা মজার একটা বিষয় বলুন।"],
    ["what you learned", "how you learned about it", "how you felt about it", "and explain why it is interesting to you"], `
Why do some students find science boring? | কিছু শিক্ষার্থীর কাছে বিজ্ঞান একঘেয়ে কেন?
Should scientists explain their work to ordinary people? | বিজ্ঞানীদের কি সাধারণ মানুষকে কাজ বোঝানো উচিত?
Who should pay for research? | গবেষণার খরচ কে দেবে?
Can scientific progress be dangerous? | বিজ্ঞানের অগ্রগতি কি বিপজ্জনক হতে পারে?
What problem would you like scientists to solve next? | বিজ্ঞানীরা এরপর কোন সমস্যার সমাধান করুন বলে চান?`),
  card("old-building", "culture", ["An old building", "একটা পুরোনো building"],
    ["Describe an old building that you know well.", "ভালো চেনেন এমন একটা পুরোনো building-এর কথা বলুন।"],
    ["where it is", "what it looks like", "what it is used for now", "and explain why it is important to you or to your town"], `
Is it right to spend public money on old buildings? | পুরোনো building-এ কি জনগণের টাকা খরচ করা ঠিক?
Why are young people less interested in history? | তরুণরা ইতিহাসে কম আগ্রহী কেন?
What can we learn from the way people lived in the past? | আগের মানুষের জীবন থেকে কী শেখা যায়?
Should old buildings be used for modern purposes? | পুরোনো building কি আধুনিক কাজে ব্যবহার করা উচিত?
How do museums help a city? | জাদুঘর একটা শহরের কী কাজে লাগে?`),
  card("language-person", "world", ["Someone who speaks another language well", "অন্য ভাষায় দক্ষ কেউ"],
    ["Describe a person you know who speaks a foreign language well.", "চেনা এমন একজনের কথা বলুন যিনি একটা বিদেশি ভাষা ভালো বলেন।"],
    ["who this person is", "what language he or she speaks", "how he or she learned it", "and explain what you have learned from this person"], `
Why do adults find it harder to learn a language than children? | ভাষা শেখা শিশুদের চেয়ে বড়দের কাছে কঠিন কেন?
Is it enough for everyone to speak English? | সবাই English বললেই কি যথেষ্ট?
Why do some languages disappear? | কিছু ভাষা হারিয়ে যায় কেন?
Can you understand a culture without speaking its language? | ভাষা না জেনে কি একটা সংস্কৃতি বোঝা যায়?
How might translation software change the way we travel? | অনুবাদের software ভ্রমণ কীভাবে বদলাতে পারে?`),
  card("gift", "people", ["A present you gave", "দেওয়া একটা উপহার"],
    ["Describe a present that you enjoyed giving to someone.", "কাউকে দিতে ভালো লেগেছিল এমন একটা উপহারের কথা বলুন।"],
    ["what the present was", "who you gave it to", "how you chose it", "and explain why you enjoyed giving it"], `
Why do people give presents? | মানুষ উপহার দেয় কেন?
Are expensive presents better than cheap ones? | দামি উপহার কি সস্তার চেয়ে ভালো?
Do people spend too much money on weddings? | মানুষ কি বিয়েতে বেশি টাকা খরচ করে?
Is it a good idea to give money and not a present? | উপহার না দিয়ে টাকা দেওয়া কি ভালো?
How have celebrations changed in your country? | আপনার দেশে উৎসব কীভাবে বদলেছে?`),
  card("sport", "free_time", ["A sport you would like to try", "যে খেলা শিখতে চান"],
    ["Describe a sport or activity that you would like to learn.", "শিখতে চান এমন একটা খেলা বা কাজের কথা বলুন।"],
    ["what it is", "where you could learn it", "what might be difficult about it", "and explain why you would like to learn it"], `
Should sport be a compulsory subject at school? | স্কুলে কি খেলা বাধ্যতামূলক হওয়া উচিত?
Why do people like to watch sport? | মানুষ খেলা দেখতে ভালোবাসে কেন?
Are professional players paid too much? | পেশাদার খেলোয়াড়রা কি বেশি টাকা পান?
How can cities help people to be more active? | মানুষকে সচল রাখতে শহর কী করতে পারে?
Does competition bring out the best in people? | প্রতিযোগিতা কি মানুষের সেরাটা বের করে আনে?`),
  card("news", "technology", ["A piece of good news", "একটা ভালো খবর"],
    ["Describe a piece of good news that you heard from someone.", "কারও কাছ থেকে শোনা একটা ভালো খবরের কথা বলুন।"],
    ["what the news was", "who told you", "how you heard it", "and explain why it was good news for you"], `
Why does bad news travel faster than good news? | খারাপ খবর ভালো খবরের চেয়ে দ্রুত ছড়ায় কেন?
How do you know whether news is true? | খবর সত্যি কিনা কীভাবে বোঝেন?
Should children follow the news? | শিশুদের কি খবর দেখা উচিত?
Has social media made people better informed? | Social media কি মানুষকে আরও ভালো জানতে সাহায্য করেছে?
Will newspapers still exist in twenty years? | বিশ বছর পরেও কি পত্রিকা থাকবে?`),
  card("help", "society", ["A time you helped someone", "কাউকে সাহায্য করার সময়"],
    ["Describe a time when you helped someone you did not know.", "অচেনা কাউকে সাহায্য করার একটা ঘটনা বলুন।"],
    ["who the person was", "what the problem was", "what you did", "and explain how you felt after helping"], `
Are people in cities less helpful than people in villages? | শহরের মানুষ কি গ্রামের মানুষের চেয়ে কম সাহায্য করে?
Why do some people work without pay for a charity? | কিছু মানুষ বিনা বেতনে সেবামূলক কাজ করেন কেন?
Should schools ask students to do community work? | স্কুলে কি সমাজসেবা করানো উচিত?
Is it always right to help others? | অন্যকে সাহায্য করা কি সবসময় ঠিক?
What can a government do for people who have very little? | যাদের খুব কম আছে, সরকার তাদের জন্য কী করতে পারে?`,
    [[8, `This happened about two years ago, on a really wet evening in July. I was waiting for a bus when I noticed an elderly man standing by the road with a piece of paper in his hand, looking completely lost.

It turned out that he'd come from a village to visit his daughter in hospital, and the address he'd been given was wrong. His phone had died, and to make things worse he didn't have much money on him. Most people were just rushing past, which I can understand, given the rain.

I rang the hospital for him, and after being passed from one department to another, I finally got hold of a nurse who found his daughter's name. It was on the other side of the city, so rather than explain the route, I decided to go with him. It took us well over an hour, and on the way he told me all about his farm and how she'd been the first girl in the village to go to college.

When we got there, she burst into tears, and he wouldn't let go of my hand. I got home soaked and very late, but I don't think I've ever felt better about an evening. What struck me was how little it had cost me, just a couple of hours, and how much it had meant to them. Since then I've tried to stop when someone looks lost, instead of assuming that somebody else will.`,
      "Natural spoken English: short forms, turned out that, get hold of, burst into tears. The story is clear, and it ends with a thought.",
      "স্বাভাবিক মুখের ভাষা: সংক্ষিপ্ত রূপ, turned out that, get hold of, burst into tears। গল্প পরিষ্কার, শেষে একটা ভাবনা।"]]),
  card("noise", "society", ["A noisy place", "কোলাহলের একটা জায়গা"],
    ["Describe a noisy place that you have been to.", "গেছেন এমন একটা কোলাহলপূর্ণ জায়গার কথা বলুন।"],
    ["where it was", "why you were there", "what made the noise", "and explain how you felt there"], `
Is noise a serious problem in cities? | শহরে শব্দ কি বড় সমস্যা?
Should there be laws about noise at night? | রাতের শব্দ নিয়ে কি আইন থাকা উচিত?
Why do some people enjoy crowded places? | কিছু মানুষ ভিড় পছন্দ করে কেন?
How does noise affect the way people work? | শব্দ কাজে কীভাবে প্রভাব ফেলে?
Do people need silence? | মানুষের কি নীরবতা দরকার?`),
  card("plan", "work", ["Something you planned well", "ভালো করে করা একটা পরিকল্পনা"],
    ["Describe something you planned that went well.", "আপনার করা এমন একটা পরিকল্পনার কথা বলুন যা ভালোভাবে হয়েছে।"],
    ["what you planned", "how you prepared for it", "who helped you", "and explain why it went well"], `
Is planning more important than hard work? | পরিকল্পনা কি পরিশ্রমের চেয়ে জরুরি?
What makes someone a good leader? | ভালো নেতা কাকে বলে?
Why do big projects often take longer than expected? | বড় কাজ প্রায়ই বেশি সময় নেয় কেন?
Should people plan their whole career when they are young? | তরুণ বয়সেই কি পুরো career ঠিক করা উচিত?
Do people work better in teams or alone? | মানুষ দলে ভালো কাজ করে, নাকি একা?`),
  card("childhood-game", "free_time", ["A game from your childhood", "ছোটবেলার একটা খেলা"],
    ["Describe a game that you played when you were a child.", "ছোটবেলায় খেলতেন এমন একটা খেলার কথা বলুন।"],
    ["what the game was", "where you played it", "who you played with", "and explain why you enjoyed it"], `
Do children play differently now? | শিশুরা কি এখন আলাদাভাবে খেলে?
What can children learn from games? | খেলা থেকে শিশুরা কী শেখে?
Are computer games bad for children? | Computer game কি শিশুদের জন্য খারাপ?
Should parents play with their children? | বাবা-মায়ের কি সন্তানের সাথে খেলা উচিত?
Why do adults stop playing? | বড়রা খেলা ছেড়ে দেয় কেন?`),
  card("book-film", "culture", ["A story that stayed with you", "মনে থাকা একটা গল্প"],
    ["Describe a story from a book or a film that you remember well.", "বই বা film-এর এমন একটা গল্প বলুন যা ভালো মনে আছে।"],
    ["what the story is about", "when you first read or saw it", "which person in it you liked", "and explain why you still remember it"], `
Why do people like stories? | মানুষ গল্প ভালোবাসে কেন?
Is a book usually better than the film? | বই কি সাধারণত film-এর চেয়ে ভালো?
Should films show history exactly as it was? | Film-এ কি ইতিহাস হুবহু দেখানো উচিত?
What makes a story popular in many countries? | কী থাকলে একটা গল্প অনেক দেশে জনপ্রিয় হয়?
Will artificial intelligence write good novels? | AI কি ভালো উপন্যাস লিখবে?`),
  card("crowd-event", "culture", ["A festival in your country", "আপনার দেশের একটা উৎসব"],
    ["Describe a festival that is important in your country.", "আপনার দেশের একটা গুরুত্বপূর্ণ উৎসবের কথা বলুন।"],
    ["what the festival is", "when it takes place", "what people do", "and explain why it is important"], `
Why do countries keep old traditions? | দেশগুলো পুরোনো ঐতিহ্য ধরে রাখে কেন?
Have festivals become too commercial? | উৎসব কি বেশি বাণিজ্যিক হয়ে গেছে?
Do festivals bring people together? | উৎসব কি মানুষকে এক করে?
Should visitors take part in local festivals? | দর্শনার্থীদের কি স্থানীয় উৎসবে যোগ দেওয়া উচিত?
Which traditions may disappear in the future? | ভবিষ্যতে কোন ঐতিহ্য হারিয়ে যেতে পারে?`),
  card("skill", "work", ["A skill you learned at work or school", "শেখা একটা দক্ষতা"],
    ["Describe a practical skill that you have learned.", "আপনার শেখা একটা হাতেকলমে দক্ষতার কথা বলুন।"],
    ["what the skill is", "how you learned it", "how long it took", "and explain how it has been useful"], `
Which skills will be important in the future? | ভবিষ্যতে কোন দক্ষতা জরুরি হবে?
Can everything be learned online? | সব কি online-এ শেখা যায়?
Who should pay for the training of workers? | কর্মীদের training-এর খরচ কে দেবে?
Are practical skills respected as much as university degrees? | হাতের কাজ কি degree-র মতো সম্মান পায়?
Why do some people stop learning when they leave school? | স্কুল ছাড়ার পর কিছু মানুষ শেখা বন্ধ করে কেন?`),
  card("weather-event", "environment", ["Weather you will never forget", "ভোলা যায় না এমন আবহাওয়া"],
    ["Describe a day when the weather was very unusual.", "খুব অস্বাভাবিক আবহাওয়ার একটা দিনের কথা বলুন।"],
    ["when it was", "what the weather was like", "what you did that day", "and explain why you remember it"], `
Is the weather in your country changing? | আপনার দেশের আবহাওয়া কি বদলাচ্ছে?
How can people prepare for storms and floods? | ঝড় আর বন্যার জন্য মানুষ কীভাবে তৈরি হতে পারে?
Does the weather affect how people feel? | আবহাওয়া কি মানুষের মনে প্রভাব ফেলে?
Should rich countries help poor ones after a disaster? | দুর্যোগের পর ধনী দেশের কি গরিব দেশকে সাহায্য করা উচিত?
How does climate influence the way houses are built? | জলবায়ু বাড়ি বানানোর ধরনে কীভাবে প্রভাব ফেলে?`),
  card("rule", "society", ["A rule you did not like", "অপছন্দের একটা নিয়ম"],
    ["Describe a rule at school or at work that you did not like.", "স্কুল বা কাজের এমন একটা নিয়মের কথা বলুন যা পছন্দ হয়নি।"],
    ["what the rule was", "who made it", "what happened if people broke it", "and explain why you did not like it"], `
Why do societies need rules? | সমাজে নিয়ম লাগে কেন?
Should children help to make the rules at school? | স্কুলের নিয়ম বানাতে কি শিশুদেরও থাকা উচিত?
Are strict punishments the best way to stop crime? | কড়া শাস্তি কি অপরাধ থামানোর সেরা উপায়?
Is it ever right to break a rule? | কখনো কি নিয়ম ভাঙা ঠিক?
How do rules at work differ between countries? | দেশ ভেদে কাজের নিয়ম কীভাবে আলাদা?`),
  card("healthy-habit", "food", ["A healthy habit", "স্বাস্থ্যকর একটা অভ্যাস"],
    ["Describe something you do to stay healthy.", "সুস্থ থাকতে আপনি করেন এমন একটা কাজের কথা বলুন।"],
    ["what you do", "how often you do it", "when you started", "and explain how it helps you"], `
Why is it difficult to change a habit? | অভ্যাস বদলানো কঠিন কেন?
Are people healthier today than fifty years ago? | পঞ্চাশ বছর আগের চেয়ে কি মানুষ এখন বেশি সুস্থ?
Should employers help their staff to stay healthy? | কর্মীদের সুস্থ রাখতে কি মালিকের সাহায্য করা উচিত?
Is health care something that should be free? | চিকিৎসা কি বিনামূল্যে হওয়া উচিত?
How do films and advertisements influence what we eat? | Film আর বিজ্ঞাপন আমাদের খাওয়ায় কীভাবে প্রভাব ফেলে?`),
  card("waiting", "home", ["A time you had to wait", "অপেক্ষা করার একটা সময়"],
    ["Describe a time when you had to wait for a long time.", "অনেকক্ষণ অপেক্ষা করতে হয়েছিল এমন একটা সময়ের কথা বলুন।"],
    ["what you were waiting for", "how long you waited", "what you did while you were waiting", "and explain how you felt about it"], `
Are people less patient than they used to be? | মানুষ কি আগের চেয়ে কম ধৈর্যশীল?
In which jobs is patience important? | কোন কাজে ধৈর্য জরুরি?
How can companies make waiting easier for customers? | Company কীভাবে ক্রেতার অপেক্ষা সহজ করতে পারে?
Does technology make us expect everything at once? | প্রযুক্তির কারণে কি আমরা সব সাথে সাথে চাই?
Can waiting for something make it more valuable? | অপেক্ষা করলে কি জিনিসের মূল্য বাড়ে?`),
  card("city-change", "transport", ["A change in your town", "আপনার শহরের একটা পরিবর্তন"],
    ["Describe a change that has made your town better.", "আপনার শহরকে ভালো করেছে এমন একটা পরিবর্তনের কথা বলুন।"],
    ["what the change was", "when it happened", "who it helped", "and explain why you think it was a good change"], `
What makes a city a pleasant place to live? | কী থাকলে শহরে থাকতে ভালো লাগে?
Should cars be banned from city centres? | শহরের কেন্দ্রে কি গাড়ি নিষিদ্ধ হওয়া উচিত?
Why do so many people want to live in large cities? | এত মানুষ বড় শহরে থাকতে চায় কেন?
How will cities look in fifty years? | পঞ্চাশ বছর পর শহর কেমন হবে?
Should ordinary people help to plan their city? | শহরের পরিকল্পনায় কি সাধারণ মানুষের থাকা উচিত?`),
  card("famous-person", "people", ["A person you admire", "যাকে শ্রদ্ধা করেন"],
    ["Describe a person you admire but have never met.", "কখনো দেখা হয়নি কিন্তু শ্রদ্ধা করেন এমন একজনের কথা বলুন।"],
    ["who this person is", "what he or she has done", "how you heard about this person", "and explain why you admire him or her"], `
Why do young people follow famous people? | তরুণরা বিখ্যাত মানুষদের অনুসরণ করে কেন?
Do famous people have a duty to behave well? | বিখ্যাত মানুষদের কি ভালো আচরণ করার দায় আছে?
Is it easier to become famous today? | এখন কি বিখ্যাত হওয়া সহজ?
Should private lives of famous people be protected? | বিখ্যাত মানুষের ব্যক্তিগত জীবন কি সুরক্ষিত থাকা উচিত?
What is the difference between being famous and being successful? | বিখ্যাত হওয়া আর সফল হওয়ার তফাত কী?`),
  card("lost-thing", "home", ["Something you lost", "হারানো একটা জিনিস"],
    ["Describe something you lost and then found again.", "হারিয়ে আবার খুঁজে পাওয়া একটা জিনিসের কথা বলুন।"],
    ["what you lost", "how you lost it", "where you found it", "and explain how you felt when you found it"], `
Why do people keep things they do not use? | ব্যবহার না করা জিনিসও মানুষ রাখে কেন?
What should you do if you find money in the street? | রাস্তায় টাকা পেলে কী করা উচিত?
Are people too attached to their possessions? | মানুষ কি জিনিসের প্রতি বেশি টান অনুভব করে?
Do people take less care of cheap things? | সস্তা জিনিসের কি কম যত্ন নেওয়া হয়?
Would life be better with fewer things? | কম জিনিস থাকলে কি জীবন ভালো হতো?`),
  card("water-place", "world", ["A place near water", "পানির ধারের একটা জায়গা"],
    ["Describe a place near water that you enjoyed.", "পানির ধারে ভালো লাগা একটা জায়গার কথা বলুন।"],
    ["where it was", "how you got there", "what you did there", "and explain why you enjoyed it"], `
Why do people like to live near water? | মানুষ পানির ধারে থাকতে ভালোবাসে কেন?
How important are rivers for your country? | আপনার দেশের জন্য নদী কতটা জরুরি?
Should beaches be free for everybody? | সৈকত কি সবার জন্য ফ্রি হওয়া উচিত?
Why is clean water still a problem in some places? | কিছু জায়গায় এখনও পরিষ্কার পানির সমস্যা কেন?
Could water become a cause of conflict? | পানি কি একদিন বিরোধের কারণ হতে পারে?`),
  // For the weekly tests
  card("first-day", "education", ["Your first day somewhere new", "নতুন জায়গায় প্রথম দিন"],
    ["Describe your first day at a new school or a new job.", "নতুন স্কুল বা কাজে আপনার প্রথম দিনের কথা বলুন।"],
    ["where it was", "who you met", "what you did", "and explain how you felt at the end of the day"], `
What can a school do for new students? | নতুন শিক্ষার্থীর জন্য স্কুল কী করতে পারে?
Why are first days stressful? | প্রথম দিন চাপের হয় কেন?
Is it good to change jobs often? | ঘন ঘন চাকরি বদলানো কি ভালো?
How long does it take to feel at home in a new place? | নতুন জায়গায় মানিয়ে নিতে কত সময় লাগে?`),
  card("market", "food", ["A market you know", "চেনা একটা বাজার"],
    ["Describe a market where people buy food.", "মানুষ খাবার কেনে এমন একটা বাজারের কথা বলুন।"],
    ["where it is", "what you can buy there", "when it is busy", "and explain what you like or do not like about it"], `
Why do some people prefer markets to supermarkets? | কিছু মানুষ supermarket-এর চেয়ে বাজার পছন্দ করেন কেন?
Is food in your country expensive? | আপনার দেশে কি খাবারের দাম বেশি?
How do people know whether food is fresh? | খাবার তাজা কিনা মানুষ কীভাবে বোঝে?
Will people still cook at home in the future? | ভবিষ্যতেও কি মানুষ বাসায় রান্না করবে?`),
  card("tree-animal", "environment", ["An animal you find interesting", "আগ্রহ জাগানো একটা প্রাণী"],
    ["Describe a wild animal that you find interesting.", "আপনার কাছে মজার লাগে এমন একটা বন্য প্রাণীর কথা বলুন।"],
    ["what the animal is", "where it lives", "how you learned about it", "and explain why you find it interesting"], `
Should animals be kept in zoos? | প্রাণীদের কি চিড়িয়াখানায় রাখা উচিত?
Why are some animals in danger of dying out? | কিছু প্রাণী হারিয়ে যাওয়ার ঝুঁকিতে কেন?
Do people have a duty to protect animals? | প্রাণী রক্ষা করা কি মানুষের দায়িত্ব?
How can children learn to respect nature? | শিশুরা কীভাবে প্রকৃতিকে সম্মান করতে শিখবে?
Can cities make room for wild animals? | শহরে কি বন্য প্রাণীর জায়গা হতে পারে?`),
  card("website", "technology", ["A website or app you like", "পছন্দের website বা app"],
    ["Describe a website or an app that has been useful to you.", "আপনার কাজে লেগেছে এমন একটা website বা app-এর কথা বলুন।"],
    ["what it is", "how you found it", "what you use it for", "and explain why it has been useful"], `
Do people spend too much time online? | মানুষ কি online-এ বেশি সময় কাটায়?
Should apps for children be controlled by law? | শিশুদের app কি আইন দিয়ে নিয়ন্ত্রণ করা উচিত?
How do free apps make money? | ফ্রি app কীভাবে টাকা আয় করে?
Is personal information safe on the internet? | Internet-এ কি ব্যক্তিগত তথ্য নিরাপদ?
What will we use in place of phones one day? | একদিন phone-এর বদলে আমরা কী ব্যবহার করব?`),
  card("argument", "society", ["A time you disagreed", "দ্বিমত হওয়ার একটা সময়"],
    ["Describe a time when you disagreed with someone you respect.", "শ্রদ্ধা করেন এমন কারও সাথে দ্বিমত হওয়ার একটা ঘটনা বলুন।"],
    ["who the person was", "what you disagreed about", "how you explained your opinion", "and explain what happened in the end"], `
Is it polite to disagree with older people? | বয়স্কদের সাথে দ্বিমত করা কি ভদ্রতা?
Why do some discussions turn into fights? | কিছু আলোচনা ঝগড়া হয়ে যায় কেন?
Should students learn how to debate? | শিক্ষার্থীদের কি বিতর্ক শেখা উচিত?
Do people listen to each other less than before? | মানুষ কি আগের চেয়ে কম একে অন্যের কথা শোনে?
Can a society be healthy without disagreement? | দ্বিমত ছাড়া কি সমাজ সুস্থ থাকতে পারে?`),
  card("experiment", "science", ["Something you tried for the first time", "প্রথমবার করা কিছু"],
    ["Describe something new that you tried recently.", "সম্প্রতি প্রথমবার করেছেন এমন কিছুর কথা বলুন।"],
    ["what it was", "why you tried it", "how it went", "and explain whether you would do it again"], `
Why are some people afraid of new things? | কিছু মানুষ নতুন জিনিসে ভয় পায় কেন?
Does a company need to take risks? | Company-র কি ঝুঁকি নেওয়া দরকার?
Are young people more open to change? | তরুণরা কি পরিবর্তন সহজে মেনে নেয়?
How do scientists learn from mistakes? | বিজ্ঞানীরা ভুল থেকে কীভাবে শেখেন?
Can too much change be harmful to a society? | বেশি পরিবর্তন কি সমাজের ক্ষতি করতে পারে?`),
  card("art-work", "culture", ["Something beautiful made by hand", "হাতে বানানো সুন্দর কিছু"],
    ["Describe something beautiful that was made by hand.", "হাতে বানানো সুন্দর একটা জিনিসের কথা বলুন।"],
    ["what it is", "who made it", "where you saw it", "and explain why you think it is beautiful"], `
Are things made by hand worth their higher price? | হাতে বানানো জিনিসের বেশি দাম কি ঠিক?
Will traditional crafts survive? | ঐতিহ্যবাহী হস্তশিল্প কি টিকবে?
Should the state support artists? | সরকারের কি শিল্পীদের সাহায্য করা উচিত?
Who decides whether something is art? | কোনটা শিল্প তা কে ঠিক করে?
Does art have to be beautiful? | শিল্পকে কি সুন্দর হতেই হবে?`),
  card("other-country", "world", ["A country you would like to live in", "যে দেশে থাকতে চান"],
    ["Describe a country where you would like to live for a year.", "এক বছর থাকতে চান এমন একটা দেশের কথা বলুন।"],
    ["which country it is", "what you know about it", "what you would do there", "and explain why you would like to live there"], `
What are the benefits of living abroad? | বিদেশে থাকার সুবিধা কী?
What problems do people face when they move to another country? | অন্য দেশে গেলে মানুষ কী সমস্যায় পড়ে?
Are countries becoming too similar? | দেশগুলো কি বেশি এক রকম হয়ে যাচ্ছে?
Should people learn the customs of a country before they move? | যাওয়ার আগে কি সেই দেশের রীতিনীতি শেখা উচিত?
How does migration change a country? | অভিবাসন একটা দেশকে কীভাবে বদলায়?`),
];
