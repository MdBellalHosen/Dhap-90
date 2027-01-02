import type { Test } from "@/features/tests/types";

import { information, listening, matching, mcq, notes, reading, summary, tfng } from "./write";

/* Short tests for a busy day. They are not part of the plan. */

export const express: Test = {
  id: "express-1",
  kind: "short",
  title: { en: "Express Test: 25 minutes", bn: "Express Test: ২৫ মিনিট" },
  sections: [
    listening(
      1,
      "A school visit to the museum",
      "express-1/part-1",
      { G: ["Gina", "bf_emma"], R: ["Mr Rahman", "bm_fable"] },
      `
N Express Test. Listening. You will hear a teacher telephoning a museum to arrange a visit. First you have some time to look at questions 1 to 5.
P 25
N Now listen carefully and answer questions 1 to 5.
G City Museum, education office, Gina speaking. | City Museum, education অফিস, Gina বলছি।
R Good morning. My name's Rahman, I teach history at Linton School. I'd like to bring a class to the museum. | সুপ্রভাত। আমার নাম Rahman, Linton School-এ ইতিহাস পড়াই। একটা class নিয়ে museum-এ আসতে চাই।
G Lovely. How many pupils are there? | চমৎকার। কয়জন ছাত্র?
R There are thirty-one on my list, but two never come on trips. So twenty-nine, and three adults. | তালিকায় একত্রিশজন, কিন্তু দুজন কখনো বেড়াতে আসে না। তাই ঊনত্রিশ, সাথে তিনজন বড় মানুষ।
G That's fine. Thirty is the most we can take in one group. And which part would you like to see? | ঠিক আছে। এক দলে সর্বোচ্চ ত্রিশজন নিতে পারি। কোন অংশ দেখতে চান?
R We've been reading about Egypt, but I hear those rooms are closed. | আমরা Egypt নিয়ে পড়ছিলাম, কিন্তু শুনলাম ওই ঘরগুলো বন্ধ।
G Until May, I'm afraid. The new floor isn't dry. But we've got a wonderful room about ships, and the children can build one out of paper. | মে পর্যন্ত, দুঃখিত। নতুন মেঝে শুকায়নি। তবে জাহাজ নিয়ে দারুণ একটা ঘর আছে, বাচ্চারা কাগজ দিয়ে একটা বানাতেও পারে।
R They'll enjoy that. Our town used to have a harbour. Let's take that one. | ওদের ভালো লাগবে। আমাদের শহরে একসময় বন্দর ছিল। ওটাই নিই।
G Good. Mondays are quiet, and on Tuesday mornings we have a free hour at ten. | বেশ। সোমবার শান্ত, আর মঙ্গলবার সকালে দশটায় এক ঘণ্টা খালি আছে।
R Tuesday would be better. I have the whole morning free. | মঙ্গলবারই ভালো। পুরো সকাল খালি আছি।
G Then I'll write down Tuesday the eighteenth. Is that all right? | তাহলে আঠারো তারিখ মঙ্গলবার লিখছি। ঠিক আছে?
R Perfect. And the price? | দারুণ। আর দাম?
G For schools it's two pounds fifty a child, and the adults don't pay. | স্কুলের জন্য বাচ্চা প্রতি দুই পাউন্ড পঞ্চাশ, বড়দের লাগে না।
N Before you hear the rest of the conversation, look at questions 6 to 10.
P 25
N Now listen and answer questions 6 to 10.
R We'll come by train. Is it far from the station? | আমরা train-এ আসব। Station থেকে কি দূর?
G Ten minutes on foot. Walk along the river until you see a white bridge, and we're on the other side. Please don't use the main entrance, though. Groups come in through the garden. | হেঁটে দশ মিনিট। সাদা একটা সেতু দেখা পর্যন্ত নদী ধরে হাঁটুন, আমরা ওপারে। তবে মূল প্রবেশপথ নয়। দলগুলো ঢোকে বাগান দিয়ে।
R Through the garden. Can the children eat somewhere? | বাগান দিয়ে। বাচ্চারা কোথাও খেতে পারবে?
G There's a room on the first floor where they can have their own sandwiches. The café is rather small, and quite expensive. | দোতলায় একটা ঘর আছে, নিজেদের sandwich খেতে পারে। Café-টা বেশ ছোট, দামও বেশি।
R They'll bring their lunch, then. Should they bring anything else? | তাহলে দুপুরের খাবার নিয়ে আসবে। আর কিছু আনতে হবে?
G A pencil each. No pens, please, we've had accidents. And it's cold in that room, because of the old wood, so they should keep their jackets on. | একটা করে pencil। কলম নয়, দুর্ঘটনা ঘটেছে। আর পুরোনো কাঠের জন্য ওই ঘরটা ঠান্ডা, তাই jacket পরে থাকা ভালো।
R I'll tell their parents. Is there a shop? Otherwise I'll hear about it all the way home. | বাবা-মায়েদের বলব। দোকান আছে? নইলে সারা পথ সেই কথাই শুনব।
G There is, next to the cloakroom, but please let in only six children at a time. And could you send me a list of any allergies, before Friday if possible? | আছে, cloakroom-এর পাশে, তবে একবারে মাত্র ছয়জন বাচ্চা ঢুকবে। আর কারও allergy থাকলে তালিকাটা পাঠাবেন, সম্ভব হলে শুক্রবারের আগে?
R I'll email it to you today. Thank you very much. | আজই email করব। অনেক ধন্যবাদ।
P 5
N That is the end of the recording. You now have a short time to check your answers.
P 20
`,
      [
        notes(
          "wordOrNumber",
          "City Museum: visit of a school",
          `
# The booking
Number of pupils: {1}
Room: {2} (the rooms about Egypt are closed)
Day: {3} 18th, at ten o'clock
Price for each child: £{4}
The {5} do not have to pay
# Information for the teacher
Groups come in through the {6}
The children can eat on the first floor
Each child needs a {7}
The children should wear their {8}
Not more than {9} children in the shop at once
Send a list of {10} before Friday
`,
          `
1 | 29 | So twenty-nine, and three adults. | Thirty-one are on the list, but two do not come. | তালিকায় একত্রিশ, কিন্তু দুজন আসে না।
2 | ships;ship | we've got a wonderful room about ships | They take the room about ships. | জাহাজের ঘরটাই নেয়।
3 | Tuesday | Then I'll write down Tuesday the eighteenth. | On Monday the museum is quiet, but the free hour is on Tuesday. | সোমবার শান্ত, কিন্তু খালি ঘণ্টা মঙ্গলবারে।
4 | 2.50;2.5 | it's two pounds fifty a child | Two pounds fifty: write 2.50. | দুই পাউন্ড পঞ্চাশ: লিখুন 2.50।
5 | adults | the adults don't pay | The three adults are free. | তিনজন বড় মানুষের লাগে না।
6 | garden | Groups come in through the garden. | The main entrance is not for groups. | মূল প্রবেশপথ দলের জন্য নয়।
7 | pencil | A pencil each. No pens, please | Pens are not allowed. | কলম চলবে না।
8 | jackets;jacket | so they should keep their jackets on | The room is cold because of the old wood. | পুরোনো কাঠের জন্য ঘর ঠান্ডা।
9 | 6;six | please let in only six children at a time | "At a time" becomes "at once". | "At a time" হয়েছে "at once"।
10 | allergies | could you send me a list of any allergies | Singular allergy, plural allergies. | একবচনে allergy, বহুবচনে allergies।
`,
        ),
      ],
    ),
    reading(
      1,
      "The most expensive colour",
      `
A: Ask people all over the world for their favourite colour, and more of them will say blue than anything else. Nature is less generous. Blue fills the sky and the sea, but it cannot be scraped off either of them, and blue stones, flowers and animals are rare. Cave painters had red, black and yellow earth to work with, and no blue at all. Many ancient languages had no word for it. | সারা পৃথিবীর মানুষকে প্রিয় রং জিজ্ঞেস করলে সবচেয়ে বেশি বলবে নীল। প্রকৃতি অতটা উদার নয়। নীলে আকাশ আর সাগর ভরা, কিন্তু কোনোটা থেকেই চেঁছে নেওয়া যায় না, আর নীল পাথর, ফুল, প্রাণী দুর্লভ। গুহার শিল্পীদের হাতে ছিল লাল, কালো আর হলুদ মাটি, নীল একেবারেই না। অনেক প্রাচীন ভাষায় এর জন্য শব্দও ছিল না।
B: For six thousand years the finest blue came from a single valley in the mountains of Afghanistan. The stone found there, lapis lazuli, was carried by donkey and ship to Venice, where it was ground, mixed with wax and washed for days until only the purest grains were left. Painters called the result ultramarine, "from beyond the sea", and it cost more than gold. Customers who ordered a picture wrote into the contract how much of it had to be used, usually for the robe of the Virgin Mary. Some artists ruined themselves by buying it. | ছয় হাজার বছর ধরে সেরা নীল এসেছে আফগানিস্তানের পাহাড়ের একটা মাত্র উপত্যকা থেকে। সেখানকার পাথর lapis lazuli গাধা আর জাহাজে যেত Venice-এ, সেখানে গুঁড়া করে মোমের সাথে মিশিয়ে দিনের পর দিন ধোয়া হতো, যতক্ষণ না শুধু সবচেয়ে খাঁটি দানা থাকে। শিল্পীরা একে বলতেন ultramarine, "সাগরের ওপার থেকে", আর দাম ছিল সোনার চেয়ে বেশি। ছবির ফরমাশ দেওয়ার সময় ক্রেতা চুক্তিতে লিখতেন কতটা ব্যবহার করতে হবে, সাধারণত কুমারী মেরির পোশাকে। কিনতে গিয়ে কিছু শিল্পী সর্বস্বান্ত হয়েছেন।
C: Cloth was coloured with something else. The leaves of the indigo plant give a deep blue that does not fade, and India grew the best of it. Under British rule, farmers in Bengal were forced to plant indigo on land that they needed for rice, at prices that kept them in debt. In 1859 they refused. Whole villages stood together, courts were surprised by thousands of complaints, and within a few years the planters had left Bengal. The colour of a shirt in London had changed the history of a country. | কাপড় রং হতো অন্য কিছুতে। নীলগাছের পাতা থেকে গাঢ় এক নীল আসে যা ফিকে হয় না, আর সবচেয়ে ভালোটা জন্মাত India-য়। ব্রিটিশ শাসনে বাংলার কৃষকদের ধানের জমিতে নীল চাষ করতে বাধ্য করা হতো, এমন দামে যা তাদের দেনায় রাখত। ১৮৫৯-এ তারা না বলে দেয়। গ্রামের পর গ্রাম একসাথে দাঁড়ায়, হাজার হাজার অভিযোগে আদালত অবাক, আর কয়েক বছরেই নীলকররা বাংলা ছাড়ে। London-এর একটা শার্টের রং একটা দেশের ইতিহাস বদলে দেয়।
D: The first modern blue was a mistake. In Berlin, around 1706, a maker of colours called Diesbach wanted to produce a red. One of his materials was dirty, and instead of red he got a strong dark blue. It was cheap, it was soon sold all over Europe, and it reached Japan, where Hokusai used it for his famous wave. A hundred years later a French society offered a prize for an artificial ultramarine. It was won in 1828, and from then on anybody could afford to paint the sky. | প্রথম আধুনিক নীল ছিল একটা ভুল। ১৭০৬-এর দিকে Berlin-এ Diesbach নামের এক রং নির্মাতা লাল বানাতে চেয়েছিলেন। একটা উপাদান ময়লা ছিল, আর লালের বদলে পেলেন জোরালো গাঢ় নীল। সস্তা, দ্রুত সারা Europe-এ বিক্রি হতে থাকে, পৌঁছায় Japan-এ, যেখানে Hokusai তাঁর বিখ্যাত ঢেউয়ে ব্যবহার করেন। একশো বছর পর এক ফরাসি সমিতি কৃত্রিম ultramarine-এর জন্য পুরস্কার ঘোষণা করে। ১৮২৮-এ তা জেতা হয়, আর তখন থেকে যে কেউ আকাশ আঁকতে পারে।
E: One might think that the search was over. But in 2009 a student at Oregon State University took a sample out of the oven and could not believe his eyes. His professor, Mas Subramanian, was looking for a material for computers, and the mixture of metals had turned a brilliant blue that nobody had seen before. It does not fade, it is not poisonous, and it reflects heat, so roofs painted with it stay cooler. A large firm now sells it. It is still among the most expensive colours that one can buy, which would not have surprised the painters of Venice. | ভাবা যেত খোঁজ শেষ। কিন্তু ২০০৯-এ Oregon State University-র এক ছাত্র চুলা থেকে একটা নমুনা বের করে নিজের চোখকে বিশ্বাস করতে পারেনি। তার অধ্যাপক Mas Subramanian computer-এর জন্য একটা উপাদান খুঁজছিলেন, আর ধাতুর মিশ্রণটা এমন উজ্জ্বল নীল হয়ে গেছে যা আগে কেউ দেখেনি। ফিকে হয় না, বিষাক্ত নয়, আর তাপ ফিরিয়ে দেয়, তাই এই রঙের ছাদ ঠান্ডা থাকে। বড় এক firm এখন এটা বিক্রি করে। দামে এখনও সবচেয়ে দামি রংগুলোর একটা, যা শুনে Venice-এর শিল্পীরা অবাক হতেন না।
`,
      [
        tfng(`
1 Blue is the most popular colour in the world. | TRUE | more of them will say blue than anything else | More than anything else means the most popular. | অন্য সবকিছুর চেয়ে বেশি মানে সবচেয়ে জনপ্রিয়।
2 Painters in caves used a little blue. | FALSE | Cave painters had red, black and yellow earth to work with, and no blue at all. | No blue at all. | একেবারেই নীল ছিল না।
3 Customers sometimes said how much ultramarine a picture should have. | TRUE | wrote into the contract how much of it had to be used | They wrote it into the contract. | চুক্তিতে লিখে দিতেন।
4 Hokusai was the first painter in Japan to use the blue from Berlin. | NOT GIVEN | it reached Japan, where Hokusai used it for his famous wave | We read that he used it, but not who was the first. | তিনি ব্যবহার করেছেন সেটা আছে, কে প্রথম তা বলা নেই।
5 Subramanian had planned to make a new colour. | FALSE | was looking for a material for computers | The blue was an accident. | নীলটা ছিল ঘটনাচক্র।
`),
        information(
          "E",
          `
6 how ordinary people won against those with power | C | Whole villages stood together, courts were surprised by thousands of complaints | The planters had to leave Bengal. | নীলকরদের বাংলা ছাড়তে হয়।
7 a practical advantage of a modern colour | E | it reflects heat, so roofs painted with it stay cooler | Cooler roofs are an advantage. | ঠান্ডা ছাদ একটা সুবিধা।
8 a colour that appeared because of a dirty material | D | One of his materials was dirty, and instead of red he got a strong dark blue. | Diesbach had wanted red. | Diesbach চেয়েছিলেন লাল।
9 the way in which a stone was turned into paint | B | it was ground, mixed with wax and washed for days | Three steps: ground, mixed, washed. | তিন ধাপ: গুঁড়া, মেশানো, ধোয়া।
`,
        ),
        summary(
          "wordFromPassage",
          "Blue and money",
          `
The blue from Afghanistan was worth more than {10}, and its name means that it came from beyond the {11}. Farmers in Bengal had to grow indigo although they needed their land for {12}, and this kept them in {13}.
`,
          `
10 | gold | it cost more than gold | "Cost more" becomes "was worth more". | "Cost more" হয়েছে "was worth more"।
11 | sea | Painters called the result ultramarine, "from beyond the sea" | Ultra means beyond, marine belongs to the sea. | Ultra মানে ওপারে, marine মানে সাগরের।
12 | rice | on land that they needed for rice | Rice is what they ate. | ধানই ছিল তাদের খাবার।
13 | debt | at prices that kept them in debt | The b in debt is silent. | Debt-এর b উচ্চারণ হয় না।
`,
        ),
      ],
    ),
  ],
};

export const mini: Test = {
  id: "mini-1",
  kind: "short",
  title: { en: "Mini Test: 50 minutes", bn: "Mini Test: ৫০ মিনিট" },
  writing: ["w1-library"],
  speaking: ["s2-waiting"],
  general: { writing: ["gt1-borrowed-camera"] },
  sections: [
    listening(
      3,
      "Choosing a subject",
      "mini-1/part-3",
      { S: ["Sonia", "bf_isabella"], M: ["Mark", "am_michael"] },
      `
N Mini Test. Listening. You will hear a student called Sonia asking an older student, Mark, about courses for the next year. First you have some time to look at questions 1 to 4.
P 25
N Now listen carefully and answer questions 1 to 4.
S Mark, can I ask you something? I have to choose my courses by Friday, and I'm completely lost. | Mark, একটা কথা জিজ্ঞেস করি? শুক্রবারের মধ্যে course বাছতে হবে, আর আমি একদম দিশেহারা।
M Sure. I was in the same place two years ago. What have you got so far? | অবশ্যই। দুই বছর আগে আমারও একই অবস্থা ছিল। এখন পর্যন্ত কী ঠিক করেছ?
S Only Biology, because I have to. My parents would like me to take Economics. They say there are more jobs. | শুধু Biology, কারণ ওটা নিতেই হবে। বাবা-মা চান Economics নিই। বলেন চাকরি বেশি।
M And what would you like? | আর তুমি কী চাও?
S Something that I can use, but not with people in suits. I think I want to work outside. | এমন কিছু যা কাজে লাগবে, তবে suit পরা মানুষের সাথে নয়। মনে হয় বাইরে কাজ করতে চাই।
M Then talk to Professor Hale. Don't just read the website, it's two years old. I did that, and I ended up in a course that didn't exist any more. | তাহলে Professor Hale-এর সাথে কথা বলো। শুধু website পড়ো না, দুই বছরের পুরোনো। আমি তাই করেছিলাম, গিয়ে পড়লাম এমন course-এ যা আর নেই।
S Oh no! And how many hours a week do you really work? They say forty. | হায়! আসলে সপ্তাহে কত ঘণ্টা কাজ করো? বলে তো চল্লিশ।
M In the first year it was less. Now, with the laboratory reports, it's more like fifty. The lectures aren't the problem, it's the writing. | প্রথম বছর কম ছিল। এখন laboratory-র report নিয়ে পঞ্চাশের মতো। Lecture সমস্যা নয়, লেখাটাই।
S I have a job in a shop on Saturdays. I don't want to give that up. | শনিবারে একটা দোকানে কাজ করি। ওটা ছাড়তে চাই না।
M Then don't take two courses with reports in the same term. That's the best advice I can give you. | তাহলে একই term-এ report-ওয়ালা দুটো course নিও না। এটাই আমার সেরা পরামর্শ।
N Before you hear the rest of the conversation, look at questions 5 to 10.
P 30
N Now listen and answer questions 5 to 10.
S So can you tell me about some of them? What about Soil Science? It sounds terribly dry. | তাহলে কয়েকটা নিয়ে বলবে? Soil Science কেমন? শুনতে ভীষণ নীরস।
M It sounds dry, but it's the one I enjoyed most. Every second week we were in a field somewhere, up to our knees in mud. | শুনতে নীরস, কিন্তু আমার সবচেয়ে ভালো লেগেছে ওটাই। এক সপ্তাহ পরপর কোনো না কোনো মাঠে, হাঁটু পর্যন্ত কাদায়।
S And Statistics? | আর Statistics?
M You'll hate it, and you'll need it. Take it early, because nearly all the other courses expect you to know it. | ঘৃণা করবে, আবার লাগবেও। তাড়াতাড়ি নিয়ে নাও, কারণ বাকি প্রায় সব course ধরে নেয় তুমি এটা জানো।
S OK. Then there's Marine Biology. Everybody wants to do that one. | আচ্ছা। তারপর Marine Biology। সবাই ওটাই করতে চায়।
M That's just it. There are twenty places and about a hundred students. You have to be quick, or you won't get in. | সেটাই তো কথা। আসন বিশটা, ছাত্র প্রায় একশো। দ্রুত হতে হবে, নইলে জায়গা পাবে না।
S What about Plant Medicine? | আর Plant Medicine?
M Hm. The subject's fascinating. But Dr Olsen reads everything from her notes, and she never looks up. I learned more from the book. | হুম। বিষয়টা দারুণ। কিন্তু Dr Olsen সব notes দেখে পড়েন, কখনো মুখ তোলেন না। বই থেকে বেশি শিখেছি।
S And is there anything with computers? | আর computer নিয়ে কিছু আছে?
M Digital Maps. It's brand new, so I can't tell you what it's like. But my flatmate starts in October, and he's very excited. | Digital Maps। একদম নতুন, তাই কেমন বলতে পারছি না। তবে আমার flatmate অক্টোবরে শুরু করছে, খুব উত্তেজিত।
S And the last one is Forest Management. | শেষটা Forest Management।
M Oh, that has an exam at the end that lasts for three hours. Most of the other courses only ask for an essay. Half of my friends failed it the first time. | ওহ, ওটার শেষে তিন ঘণ্টার exam। বাকি বেশির ভাগ course শুধু essay চায়। আমার অর্ধেক বন্ধু প্রথমবার ফেল করেছে।
S Thank you, Mark. I think I know what to do now. | ধন্যবাদ, Mark। মনে হয় এবার বুঝেছি কী করব।
P 5
N That is the end of the recording. You now have a short time to check your answers.
P 20
`,
      [
        mcq(`
1 What does Sonia want from her studies? / a lot of money / work in the open air / the same job as her parents | B | I think I want to work outside. | Outside means in the open air. | Outside মানে খোলা আকাশের নিচে।
2 Why does Mark warn her about the website? / It is out of date. / It is hard to understand. / It is closed until Friday. | A | Don't just read the website, it's two years old. | Two years old: some courses are gone. | দুই বছরের পুরোনো: কিছু course আর নেই।
3 What takes most of Mark's time? / the lectures / his job in a shop / writing reports | C | The lectures aren't the problem, it's the writing. | The job in the shop is Sonia's. | দোকানের কাজটা Sonia-র।
4 What is Mark's best advice? / to give up the job / not to take certain courses together / to begin with the easiest courses | B | don't take two courses with reports in the same term | Two courses with reports are too much at once. | Report-ওয়ালা দুটো course একসাথে বেশি।
`),
        matching(
          ["What does Mark say about each course?", "প্রতিটা course নিয়ে Mark কী বলে?"],
          `
The teacher is not good.
It is only for older students.
It should be taken at the beginning.
It is difficult to get a place.
It is more fun than it sounds.
It has a hard test at the end.
He does not know it yet.
It costs extra.
`,
          `
5 Soil Science | E | It sounds dry, but it's the one I enjoyed most. | Sounds dry, but he enjoyed it. | শুনতে নীরস, কিন্তু উপভোগ করেছে।
6 Statistics | C | Take it early, because nearly all the other courses expect you to know it. | Early means at the beginning. | Early মানে শুরুর দিকে।
7 Marine Biology | D | There are twenty places and about a hundred students. | Only one in five gets a place. | পাঁচজনে একজন জায়গা পায়।
8 Plant Medicine | A | Dr Olsen reads everything from her notes, and she never looks up | The subject is fascinating, the teaching is not. | বিষয় দারুণ, পড়ানোটা নয়।
9 Digital Maps | G | It's brand new, so I can't tell you what it's like. | His flatmate begins in October. | Flatmate শুরু করবে অক্টোবরে।
10 Forest Management | F | that has an exam at the end that lasts for three hours | Half of his friends failed it. | অর্ধেক বন্ধু ফেল করেছে।
`,
        ),
      ],
    ),
    reading(
      2,
      "The concrete that heals itself",
      `
The dome of the Pantheon in Rome has no steel inside it. It was finished around the year 126, it measures more than forty-three metres across, and it is still the largest dome of its kind in the world. Harbour walls that the Romans built have been beaten by the sea for two thousand years. A modern bridge, by contrast, is expected to last for about a century, and many need repairs after fifty years. For a long time this was an embarrassment to engineers, who knew the recipe of the Romans and could not see what was so special about it. | Rome-এর Pantheon-এর গম্বুজের ভেতরে কোনো steel নেই। শেষ হয় ১২৬ সালের দিকে, এপাশ থেকে ওপাশ তেতাল্লিশ মিটারের বেশি, আর আজও পৃথিবীতে এ ধরনের সবচেয়ে বড় গম্বুজ। রোমানদের বানানো বন্দরের দেয়াল দুই হাজার বছর ধরে সাগরের মার খাচ্ছে। অথচ আধুনিক সেতু টেকার কথা একশো বছরের মতো, আর অনেকগুলোর পঞ্চাশ বছর পরেই মেরামত লাগে। প্রকৌশলীদের কাছে এটা অনেক দিন ছিল লজ্জার, কারণ রোমানদের প্রণালী তাঁরা জানতেন, কিন্তু বিশেষত্বটা দেখতে পেতেন না।
The recipe had been written down by the architect Vitruvius. Burnt limestone was mixed with water, pieces of rock, and a fine volcanic ash from the bay of Naples. Most researchers gave the credit to the ash. What they also noticed, in almost every sample, were small white lumps of lime, a few millimetres wide. These were explained as a sign of poor work. The mixture, it was said, had not been stirred long enough. | প্রণালীটা লিখে গেছেন স্থপতি Vitruvius। পোড়া চুনাপাথর মেশানো হতো পানি, পাথরের টুকরা আর Naples উপসাগরের মিহি আগ্নেয় ছাইয়ের সাথে। বেশির ভাগ গবেষক কৃতিত্ব দিতেন ছাইকে। প্রায় প্রতিটা নমুনায় আরেকটা জিনিস চোখে পড়ত, কয়েক মিলিমিটার চওড়া চুনের ছোট সাদা দলা। এগুলোকে ধরা হতো খারাপ কাজের চিহ্ন। বলা হতো, মিশ্রণটা যথেষ্ট নাড়া হয়নি।
Admir Masic, a professor at the Massachusetts Institute of Technology, found this hard to believe. Why should people who took so much trouble over everything else have been careless about this? In 2023 his team published another explanation. The Romans, they suggested, did not add water to the burnt lime first, as has always been assumed. They mixed it dry with the ash, and only then poured in the water. The reaction produces great heat, and in that heat the lime does not dissolve completely. The white lumps were no accident. They were the secret. | Massachusetts Institute of Technology-র অধ্যাপক Admir Masic-এর এটা বিশ্বাস হয়নি। যারা বাকি সবকিছুতে এত যত্ন নিত তারা এতে অসাবধান হবে কেন? ২০২৩-এ তাঁর দল আরেকটা ব্যাখ্যা প্রকাশ করে। তাদের মতে, রোমানরা পোড়া চুনে আগে পানি দিত না, যেমনটা সবসময় ধরে নেওয়া হয়েছে। শুকনো অবস্থায় ছাইয়ের সাথে মেশাত, তারপর পানি ঢালত। এতে প্রচণ্ড তাপ হয়, আর সেই তাপে চুন পুরোপুরি গলে না। সাদা দলাগুলো দুর্ঘটনা নয়। ওগুলোই ছিল রহস্য।
For lumps of this kind break easily. When a tiny crack opens in the concrete, it tends to run through them, as they are the weakest points. Rain enters the crack, dissolves some of the lime, and carries it along. There the lime turns hard again and closes the gap before it can grow. To test the idea, the team made two blocks, one by the Roman method and one without the lumps, broke both of them, and let water run through the half-millimetre gap. After two weeks no water came through the Roman block. Through the other it never stopped. | কারণ এ ধরনের দলা সহজে ভাঙে। Concrete-এ ছোট্ট ফাটল ধরলে তা সাধারণত এগুলোর ভেতর দিয়ে যায়, কারণ এগুলোই সবচেয়ে দুর্বল জায়গা। ফাটলে বৃষ্টি ঢোকে, কিছু চুন গলিয়ে সাথে নিয়ে যায়। সেখানে চুন আবার শক্ত হয়ে ফাঁক বন্ধ করে দেয়, বড় হওয়ার আগেই। ভাবনাটা পরীক্ষা করতে দলটা দুটো block বানায়, একটা রোমান পদ্ধতিতে, একটা দলা ছাড়া, দুটোই ভাঙে, আর আধা মিলিমিটার ফাঁক দিয়ে পানি চালায়। দুই সপ্তাহ পর রোমান block দিয়ে আর পানি আসে না। অন্যটা দিয়ে পানি কখনো থামেনি।
The discovery matters for more than history. The making of cement is responsible for about eight per cent of all the carbon dioxide that human beings produce, more than all aeroplanes together. If a road or a tunnel lasted twice as long, half of that could be saved. A company has already begun to sell concrete with lumps of lime. It cannot promise two thousand years, its founders admit, since nobody will be there to check. But they would be content with two hundred. | আবিষ্কারটা শুধু ইতিহাসের জন্য জরুরি নয়। মানুষ যত carbon dioxide তৈরি করে তার প্রায় আট শতাংশ আসে cement থেকে, সব বিমান মিলিয়েও এত নয়। রাস্তা বা tunnel দ্বিগুণ টিকলে তার অর্ধেক বাঁচানো যেত। এক company ইতিমধ্যে চুনের দলাওয়ালা concrete বিক্রি শুরু করেছে। দুই হাজার বছরের কথা দিতে পারে না, প্রতিষ্ঠাতারা স্বীকার করেন, কারণ মিলিয়ে দেখার কেউ থাকবে না। তবে দুশো হলেই তাঁরা খুশি।
`,
      [
        mcq(`
1 What did engineers find embarrassing? / Roman buildings last longer than modern ones. / They had lost the Roman recipe. / The dome of the Pantheon needed repairs. / Modern bridges are more expensive. | A | A modern bridge, by contrast, is expected to last for about a century | The recipe was known. The reason for its success was not. | প্রণালী জানা ছিল, সাফল্যের কারণ জানা ছিল না।
2 How were the white lumps explained in the past? / They came from the sea. / The workers had been careless. / They had formed later. / The ash was of poor quality. | B | These were explained as a sign of poor work. | People thought that the mixture had not been stirred long enough. | মনে করা হতো যথেষ্ট নাড়া হয়নি।
3 What was new in the explanation of 2023? / the kind of ash / the size of the lumps / the order in which things were mixed / the temperature of the water | C | They mixed it dry with the ash, and only then poured in the water. | First dry, then the water. | আগে শুকনো, তারপর পানি।
4 Why are the founders of the company mentioned? / They have broken a promise. / They are modest about their product. / They have tested it for two hundred years. / They doubt the discovery. | B | It cannot promise two thousand years, its founders admit | They would be content with two hundred years. | দুশো বছরেই তাঁরা খুশি।
`),
        tfng(`
5 The Pantheon is strengthened with steel. | FALSE | The dome of the Pantheon in Rome has no steel inside it. | There is no steel at all. | কোনো steel-ই নেই।
6 Vitruvius was the first person to use volcanic ash. | NOT GIVEN | The recipe had been written down by the architect Vitruvius. | He wrote the recipe down. Who used it first is not said. | তিনি লিখে গেছেন। কে প্রথম ব্যবহার করেছে, বলা নেই।
7 The water stopped running through the Roman block after some time. | TRUE | After two weeks no water came through the Roman block. | The crack had closed. | ফাটল বন্ধ হয়ে গিয়েছিল।
8 Aeroplanes produce more carbon dioxide than the making of cement. | FALSE | about eight per cent of all the carbon dioxide that human beings produce, more than all aeroplanes together | It is the other way round. | ব্যাপারটা উল্টো।
`),
        summary(
          "wordFromPassage",
          "How a crack is closed",
          `
A small {9} usually goes through the lumps, because they are weak. Then {10} gets in and takes some of the {11} with it. This becomes {12} once more, and the {13} is shut.
`,
          `
9 | crack | When a tiny crack opens in the concrete, it tends to run through them | Tiny becomes small. | Tiny হয়েছে small।
10 | rain;water | Rain enters the crack, dissolves some of the lime, and carries it along. | "Enters" becomes "gets in". | "Enters" হয়েছে "gets in"।
11 | lime | dissolves some of the lime, and carries it along | The lumps are made of lime. | দলাগুলো চুনের।
12 | hard | There the lime turns hard again and closes the gap before it can grow. | "Turns hard again" becomes "becomes hard once more". | "Turns hard again" হয়েছে "becomes hard once more"।
13 | gap;crack | closes the gap before it can grow | To close and to shut mean the same. | Close আর shut একই অর্থ।
`,
        ),
      ],
    ),
  ],
};
