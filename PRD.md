# PRD: Dhap 90 (ধাপ ৯০)

৯০ দিনের IELTS প্রস্তুতির personal web app। Listening, Reading, Writing, Speaking, Grammar, Vocabulary, Mock Test আর AI Chat সব এক জায়গায়।

| বিষয় | মান |
|---|---|
| Version | 3.1 |
| তারিখ | 2 January 2027 |
| অবস্থা | ৮টা phase-এরই code তৈরি। App live, আসল AI key বসানো। দুটো কাজ বাকি, যা Admin-কে করতে হবে: AI-এর score মেপে দেখা (Calibration), আর একজন শিক্ষকের হাতে content যাচাই (অংশ 15)। দুটোর জন্যই app-এ এখন আলাদা বোতাম আছে |
| Role | শুধু Admin (একটা account) |
| Hosting | Vercel Hobby (free) |
| Live link | https://dhap-90.vercel.app |
| মাসিক খরচ | $0, যতক্ষণ free limit-এর ভেতরে এবং ব্যক্তিগত ব্যবহারে থাকে |
| নাম | Dhap 90 |

"IELTS" শব্দটা app-এর নামে রাখা হয়নি, কারণ এটা registered trademark এবং IELTS partner-রা অনুমতি ছাড়া এর ব্যবহার নিষেধ করে [1]।

---

## 1. আগে জানার মতো ছয়টা সিদ্ধান্ত

1. **Cambridge IELTS Book 1-20 থেকে কিছু কপি হবে না।** Passage, audio, প্রশ্ন সবই copyrighted, আর app free হলেও অনুমতি লাগে [1]। App-এর সব test হবে নতুন লেখা, তবে একই format, প্রশ্নের ধরন আর কঠিনতার মাত্রায়। বই আপনার কাছে থাকলে তার score রাখার জন্য আলাদা **Book Score Log** থাকবে। July 2026-এ Book 21-ও বেরিয়েছে [2], তাই log-এ বইয়ের সংখ্যা বাঁধা থাকবে না।
2. **Listening ও Reading-এর score সাথে সাথে আসবে, answer key থেকে।** এখানে AI লাগবে না।
3. **Writing ও Speaking-এর score হবে "AI estimate"।** এগুলো সাধারণত এক মিনিটের মধ্যে দেখানোর লক্ষ্য থাকবে, কিন্তু একটা নির্দিষ্ট সংখ্যা নয়, range হিসেবে (যেমন 6.5-7.0)।
4. **8+ লক্ষ্য, গ্যারান্টি নয়।** একটা গবেষণায় ৫২ জন শিক্ষার্থী প্রায় ৮৮ দিনে গড়ে 0.3 band বেড়েছে। যারা 6.5-7.5 থেকে শুরু করেছিল, তাদের গড় উন্নতি ছিল শূন্যের কাছাকাছি [3]। তাই placement test দিয়ে শুরু হবে, আর দরকার হলে ৯০ দিনের cycle আবার চালানো যাবে।
5. **Chat box data বদলাতে পারবে, source code নয়।** শব্দ, lesson, schedule, test, setting সবই chat থেকে বদলানো যাবে। নতুন feature লাগলে code বদলাতে হবে।
6. **IELTS না জানলেও শুরু করা যাবে।** Day 1-এর আগে Module 0 আছে, যেখানে পরীক্ষাটা কী সেটাই শেখানো হবে। পুরো পথ ৬টা module-এ ভাগ (অংশ 4)।

---

## 2. লক্ষ্য

### যা করতে হবে
- একদম শূন্য থেকে advanced পর্যন্ত একটা পরিষ্কার দৈনিক পথ দেওয়া: ৬ দিন lesson, সপ্তম দিন test।
- চারটা skill-এর অনুশীলন, আর computer-delivered IELTS-এর মতো mock test।
- প্রতিটা ভুল ধরে রাখা এবং পরে আবার practice করানো।
- সব lesson, ব্যাখ্যা, শব্দ আর instruction English ও বাংলা দুই ভাষায় রাখা।
- Vercel-এ live থাকা, মাসে কোনো খরচ ছাড়া।

### যা করা হবে না (v1)
- Public sign-up, student account বা payment।
- IELTS-এর অফিসিয়াল score দেওয়ার দাবি।
- কোনো প্রকাশিত বই বা website থেকে test নেওয়া।
- আলাদা mobile app। Web app-টাই phone-এর home screen-এ বসানো যাবে।

### সাফল্য মাপার উপায়

| মাপ | লক্ষ্য |
|---|---|
| ৭২টা lesson-এর মধ্যে সম্পূর্ণ | 60+ |
| সাপ্তাহিক test দেওয়া | 12টার মধ্যে 11+ |
| Error Log-এর ভুল পরে ঠিক হওয়া | 70%+ |
| Placement থেকে final mock | 0.5 band উন্নতি (পরিকল্পনার ধারণা, নিশ্চয়তা নয়) |

---

## 3. ব্যবহারকারী ও role

**Role একটাই: Admin।** Sign-up page থাকবে না। Email ও password বসবে environment variable-এ, আর তা যেকোনো সময় বদলানো যাবে।

"যেকোনো ধরনের student" চাহিদাটা মেটানো হবে **level ও track দিয়ে**, আলাদা account দিয়ে নয়। এক login একাধিক মানুষ ব্যবহার করলে সবার progress মিশে যাবে। ভবিষ্যতে student account যোগ করার পথ খোলা রাখতে সব progress table-এ শুরু থেকেই `user_id` থাকবে।

| Track | Placement ফল | ৯০ দিনে কী হবে |
|---|---|---|
| Foundation | 4.0 বা কম | Grammar Day 1 থেকে, test ছোট, পড়া ও audio সহজ |
| Builder | 4.5-5.5 | আগের grammar দ্রুত quiz দিয়ে পার, মূল জোর প্রশ্নের ধরনে |
| Advanced | 6.0-7.0 | Grammar-এ শুধু দুর্বল অংশ, বেশি timed practice ও rewriting |
| Target 8+ | 7.5+ | পূর্ণ test, error-free writing, কঠিন passage ও Part 3 speaking |

**Mode:** Academic মূল। General Training-এ যাওয়া যায় Settings থেকে বা chat-এ বলে, যেকোনো সময়। Listening ও Speaking দুটোতে একই, Reading ও Writing আলাদা [4]। General Training-এ যা বদলায়:
- চারটা Full Test-এর Reading আর Writing Task 1 (চিঠি)। Weekly, Express ও Mini Test-এর Reading একই থাকে, Writing Task 1 হলে চিঠি আসে।
- Plan-এর T1-এর দিনগুলোতে chart-এর lesson-এর জায়গায় চিঠির ৯টা lesson।
- Reading-এর band আলাদা table থেকে (অংশ 9.1)। আগের test যে version-এ দেওয়া, তার ফল সেই version-এই থাকে।

---

## 4. Basic থেকে Advanced: ৬টা module

ধরে নেওয়া হচ্ছে শিক্ষার্থী IELTS সম্পর্কে কিছুই জানে না। তাই পরীক্ষার পরিচয় আগে, English-এর ভিত্তি তারপর, test-এর কৌশল তার পরে। IDP-ও নতুনদের বলে আগে format বুঝতে, শুরুতেই full mock না দিতে [42]।

| Module | কখন | Level | Lesson | শেষ করলে যা পারবেন | পার হওয়ার শর্ত |
|---|---|---|---|---|---|
| **0. IELTS চেনা** | Day 1-এর আগে | শূন্য | 10 | পরীক্ষাটা কী, কীভাবে নম্বর হয়, পর্দা কেমন | ১০ প্রশ্নের quiz-এ 8 |
| **1. ভিত্তি** | সপ্তাহ 1-2 | A1-A2 | 12 | শুদ্ধ ছোট sentence, নাম-নম্বর শুনে লেখা, ১ মিনিট নিজের কথা | Grammar quiz গড়ে 80%, Listening P1-এ 6/10 |
| **2. সেতু** | সপ্তাহ 3-4 | A2-B1 | 12 | চার paragraph-এর essay, ২ মিনিট talk, সহজ passage | Full Mock 1-এ L ও R 16+ |
| **3. IELTS মূল অংশ** | সপ্তাহ 5-8 | B1-B2 | 24 | সব প্রশ্নের ধরন, T1-এর সব chart, T2-এর সব ধরন | Full Mock 2-এ L ও R 23+ |
| **4. Advanced** | সপ্তাহ 9-11 | B2-C1/C2 | 18 | গতি, সূক্ষ্ম শব্দ, নমনীয় sentence, কঠিন P3-P4 | সাপ্তাহিক test-এ 75%+ |
| **5. পরীক্ষার প্রস্তুতি** | সপ্তাহ 12, Day 85-90 | লক্ষ্য 8+ | 6 | নির্ভুলতা, সময় মাপা, শেষ দুর্বলতা | L ও R 35+ (Band 8-এর গড় মান [17]) |

- শর্ত পূরণ না হলে app পরের module আটকাবে না, তবে পরিষ্কার বলবে: **"এই module আবার করলে বেশি লাভ হবে"** এবং দুর্বল lesson-গুলো সাজিয়ে দেবে।
- যে lesson জানা, সেখানে নিয়ম বাদ দিয়ে সরাসরি **Practise**-এ যাওয়া যায়। ৮০% পেলেই lesson শেষ।
- ৯০ দিনে সব module শেষ হওয়া মানেই Band 8 নয়। Module 2-তে বেশি সময় লাগলে সেটাই ঠিক পথ।

### 4.1 Module 0-এর ১০টা lesson

প্রতিটা ১০-১৫ মিনিট, English ও বাংলায়, মোট প্রায় ২ ঘণ্টা। শেষে ১০ প্রশ্নের একটা quiz (৮টা ঠিক হলে পাস), তারপর placement test।

| # | Lesson | মূল কথা |
|---|---|---|
| 0.1 | IELTS কী, কার লাগে | English কতটা পারেন তার পরীক্ষা। বিদেশে পড়া, চাকরি বা immigration-এ লাগে। পাস-ফেল নেই |
| 0.2 | Academic না General Training | পড়াশোনা হলে Academic, সাধারণত immigration বা কাজ হলে GT। যেখানে আবেদন করবেন তাদের শর্ত দেখতে হবে |
| 0.3 | পরীক্ষার দিন | Listening, Reading, Writing এক দিনে। Speaking আলাদা দিনেও হতে পারে |
| 0.4 | Band কীভাবে হয় | প্রতিটা skill 0-9, চারটার গড় হলো overall |
| 0.5 | Listening-এর চার part | ৪০ প্রশ্ন, audio একবার। সহজ থেকে কঠিন |
| 0.6 | Reading-এর তিন passage | ৪০ প্রশ্ন, ৬০ মিনিট। উত্তর passage-এই থাকে |
| 0.7 | Writing-এর দুই task | T1 chart-এর বর্ণনা, T2 essay। T2-এর ওজন দ্বিগুণ |
| 0.8 | Speaking-এর তিন part | পরিচিত প্রশ্ন, ২ মিনিট talk, গভীর আলোচনা |
| 0.9 | পরীক্ষার পর্দা | Timer, highlight, প্রশ্নে যাওয়া-আসা হাতে-কলমে |
| 0.10 | লক্ষ্য ঠিক করা | কত band লাগবে, কবে পরীক্ষা, দিনে কত সময় |

### 4.2 প্রতিটা lesson-এর গঠন

1. **কেন শিখছি:** এক লাইনে, IELTS-এ কোথায় লাগে।
2. **দেখি:** বাংলায় নিয়ম, দুটো উদাহরণ।
3. **একসাথে করি:** ধাপে ধাপে সমাধান, প্রতিটা ধাপের কারণ সহ।
4. **নিজে করি:** grammar-এ ১০টা প্রশ্ন, সহজ থেকে কঠিন: বাছাই, শূন্যস্থান, আর ভুল sentence ঠিক করা। প্রতিটার পর সাথে সাথে ব্যাখ্যা।
5. **ভুল দেখি:** প্রতিটা ভুলের বাংলা ব্যাখ্যা, Error Log-এ জমা, ভুলগুলো তখনই আবার করা যায়। লেখা উত্তর অন্যভাবেও ঠিক হলে "আমার উত্তরও ঠিক" বোতাম।
6. **IELTS-এ লাগাই:** পরীক্ষার কোথায় কীভাবে কাজে লাগবে।

Skill lesson-এ এর সাথে থাকে ছোট লেখা বা recording, আর Writing ও Speaking-এ নিজের কাজ: শব্দ গোনা, timer, মিলিয়ে দেখার তালিকা আর নমুনা উত্তর। চাইলে AI-এর feedback। AI key না থাকলে নিজে মিলিয়ে নিতে হয়।

**এখন আছে:** Module 0, ৭২টা grammar lesson, আর ৭৭টা skill lesson: সপ্তাহ ১-এর চার skill, সপ্তাহ ২ থেকে ১০-এর প্রতিটা Writing ও Speaking, আর General Training-এর চিঠির ৯টা। সপ্তাহ ২ থেকে Listening ও Reading-এর কাজ যায় প্রশ্নের ধরনের কৌশল ও drill-এ।

কোনো পরিভাষা প্রথমবার এলে তার পাশে বাংলা অর্থ থাকবে। "Skimming", "paraphrase", "collocation"-এর মতো শব্দ আগে থেকে জানা বলে ধরা হবে না।

---

## 5. বই আর website থেকে যা পাওয়া গেছে

### 5.1 কী দেখা হয়েছে
- Cambridge IELTS Academic **11 থেকে 19**: ৯টা বই, ৩৬টা test, 2,880টা প্রশ্ন।
- গোনা হয়েছে software দিয়ে, সন্দেহজনক জায়গা চোখে দেখে। দু-একটা প্রশ্নের ভুল থাকতে পারে।
- নেওয়া হয়েছে শুধু **কাঠামো ও সংখ্যা**। বইয়ের কোনো passage, প্রশ্ন, audio বা নমুনা উত্তর app বা repo-তে যাবে না।

### 5.2 কোন প্রশ্ন কত আসে

**Listening (1,440 প্রশ্ন)**

| ধরন | অংশ | কয়টা test-এ |
|---|---|---|
| Notes completion | 45% | 36/36 |
| Multiple choice, এক উত্তর | 18% | 35/36 |
| Matching (box থেকে) | 14% | 30/36 |
| Multiple choice, একাধিক উত্তর | 9% | 30/36 |
| Table completion | 5% | 13/36 |
| Map/plan labelling | 5% | 12/36 |
| Form completion | 2% | 4/36 |
| Flow-chart | 2% | 5/36 |

**Part 4-এর ১০টা প্রশ্নই ৩৬টা test-এ notes completion।** তাই এটা আলাদা করে সবচেয়ে বেশি practice করানো হবে।

**Reading (1,440 প্রশ্ন)**

| ধরন | অংশ | কয়টা test-এ | বেশি আসে |
|---|---|---|---|
| True/False/Not Given | 17% | 31/36 | Passage 1 |
| Matching information | 11% | 25/36 | Passage 2 |
| Notes completion | 10% | 21/36 | Passage 1 |
| Summary, passage থেকে শব্দ | 10% | 23/36 | Passage 2 |
| Yes/No/Not Given | 8% | 23/36 | Passage 3 |
| Multiple choice, এক উত্তর | 8% | 25/36 | Passage 3 |
| Matching features (ব্যক্তি, তারিখ) | 7% | 18/36 | 2 ও 3 |
| Summary, তালিকা থেকে শব্দ | 6% | 18/36 | Passage 3 |
| Matching headings | 6% | 12/36 | 2 ও 3 |
| Sentence completion | 5% | 14/36 | Passage 2 |
| Table completion | 4% | 9/36 | Passage 1 |
| Multiple choice, একাধিক উত্তর | 3% | 14/36 | Passage 2 |
| Sentence endings | 2% | 8/36 | 2 ও 3 |
| Diagram label | 1% | 3/36 | Passage 1 |
| Short answer | 1%-এর কম | 1/36 | |

Practice-এর পরিমাণ এই অনুপাতে ভাগ হবে। Short answer বা diagram-এ বেশি সময় দেওয়া হবে না।

### 5.3 Writing ও Speaking-এ কী আসে (৩৬টা test)

| T1 | সংখ্যা | T2 | সংখ্যা | Speaking P2 | সংখ্যা |
|---|---|---|---|---|---|
| Map বা plan | 8 | Discuss both views | 12 | জিনিস, বই, website | 12 |
| Line graph | 7 | Agree/disagree | 10 | অভিজ্ঞতা বা ঘটনা | 11 |
| Bar chart | 7 | দুই প্রশ্ন (কেন, কী করা যায়) | 6 | জায়গা | 8 |
| Process | 6 | Advantages-disadvantages | 5 | ব্যক্তি | 5 |
| একাধিক chart/table | 5 | Positive নাকি negative | 3 | | |
| Pie chart | 3 | | | | |

T1-এ map ও process মিলে ১৪টা, অর্থাৎ প্রতি পাঁচটায় প্রায় দুটো। অনেকে শুধু graph শেখে, তাই plan-এ এ দুটোকে প্রধান skill-এর দিনে রাখা হয়েছে।

### 5.4 কঠিনতা

| মাপ | ফল |
|---|---|
| Reading passage-এর দৈর্ঘ্য | গড়ে 860-890 শব্দ, তিনটা মিলে প্রায় 2,640 |
| Sentence-এর দৈর্ঘ্য | গড়ে 22-24 শব্দ |
| সবচেয়ে প্রচলিত 2,000 শব্দ জানলে | Reading-এর প্রায় 74%, Listening-এর 78-84% শব্দ চেনা |
| 5,000 শব্দ জানলে | Reading-এর প্রায় 85%, Listening-এর 88-91% |
| 10,000 শব্দ জানলে | Reading-এর প্রায় 92%, Listening-এর 93-95% |
| Listening-এ হাতে লিখতে হয় | ৪০টার মধ্যে গড়ে ২২টা, বেশির ভাগে এক শব্দ |

**মানে কী:** ৯০ দিনের 1,440 শব্দ শুরু মাত্র। তাই topic ধরে পড়া, আর পড়তে গিয়ে পাওয়া শব্দ এক click-এ যোগ করা জরুরি। আর Listening-এর অর্ধেকের বেশি উত্তরে বানানের ওপর mark নির্ভর করে, তাই Dictation আর Spelling section বাড়তি কিছু নয়, মূল কাজ।

### 5.5 Examiner-রা যা নিয়ে বারবার বলেন
বইয়ের নমুনা উত্তরগুলোর band 4.0 থেকে 7.5। মন্তব্যে যে সমস্যাগুলো ঘুরে ফিরে আসে:

| সমস্যা | App যা করবে |
|---|---|
| T1-এ overview নেই বা দুর্বল | Overview আলাদা box-এ না লিখলে সতর্কতা |
| T1-এ সব সংখ্যা একে একে লেখা, তুলনা নেই | "সবচেয়ে বেশি, সবচেয়ে কম, বদল" checklist |
| ভবিষ্যতের plan-এ past tense | Map lesson-এ tense drill |
| T2-এ topic নিয়ে লেখা, কিন্তু প্রশ্নের উত্তর নয় | লেখার আগে প্রশ্নটা বাংলায় নিজের ভাষায় লিখতে হবে |
| যুক্তি আছে, উদাহরণ নেই | প্রতি paragraph-এ উদাহরণ আছে কিনা দেখা |
| Firstly, Secondly ধরনের যান্ত্রিক linking | Linking-এর বিকল্প দেখানো |
| বানান ও শব্দের রূপে ভুল | নিজের ভুল থেকে আলাদা তালিকা |

### 5.6 ১৬টা প্রশ্নের ধরনের কৌশল

প্রতিটা একটা করে lesson, সাথে ২০টা practice।

| # | ধরন | কীভাবে করবেন | ফাঁদ |
|---|---|---|---|
| 1 | Notes, form, table | আগে পড়ে আন্দাজ করুন কী বসবে: নাম, সংখ্যা, নাকি noun | বানান, word limit, plural-এর s |
| 2 | MCQ, এক উত্তর | আগে প্রশ্ন, পরে option। উত্তর নিজের ভাষায় ভেবে মেলান | তিনটা option-এর কথাই শোনা যায় |
| 3 | MCQ, একাধিক উত্তর | পাঁচটা option-এর পার্থক্য দাগান | একটা পেয়েই থেমে যাওয়া |
| 4 | Matching (box) | Box-এর শব্দের অন্য রূপ ভেবে রাখুন | হুবহু একই শব্দ শুনে বেছে নেওয়া |
| 5 | Map/plan | শুরুর জায়গা ও দিক আগে ধরুন | left/right গুলিয়ে ফেলা |
| 6 | Flow-chart | ধাপের ক্রম শব্দ শুনুন: then, after that | এক ধাপ হারালে সব হারানো |
| 7 | True/False/Not Given | Statement-এর প্রতিটা অংশ passage-এ মেলান | নিজের জ্ঞান দিয়ে উত্তর দেওয়া |
| 8 | Yes/No/Not Given | লেখকের মত খুঁজুন, তথ্য নয় | অন্যের মতকে লেখকের মত ভাবা |
| 9 | Matching information | আগে অন্য প্রশ্ন করুন, paragraph চেনা হলে এটা | উত্তর ক্রমে আসে না |
| 10 | Matching headings | Paragraph-এর মূল কথা এক লাইনে লিখুন | একটা শব্দ মিলতেই বেছে নেওয়া |
| 11 | Summary, passage থেকে | শূন্যস্থানে কোন part of speech লাগবে ঠিক করুন | শব্দ বদলে লেখা |
| 12 | Summary, তালিকা থেকে | Grammar দিয়ে আগে option কমান | তালিকায় আসল শব্দের synonym থাকে |
| 13 | Matching features | নামগুলো passage-এ আগে দাগান | একজন একাধিকবার আসতে পারে |
| 14 | Sentence completion | Keyword দিয়ে জায়গা খুঁজে হুবহু শব্দ নিন | Word limit |
| 15 | Sentence endings | প্রথম অংশের অর্থ আগে বুঝুন | Grammar মেলে, অর্থ মেলে না |
| 16 | Diagram, short answer | ছবির নাম আর নির্দেশ আগে পড়ুন | বেশি শব্দ লেখা |

### 5.7 Mock বানানোর নকশা

| Part | গঠন |
|---|---|
| Listening P1 | Notes 10 (কখনও table বা form) |
| Listening P2 | MCQ 4-6, সাথে matching, map বা একাধিক উত্তর |
| Listening P3 | MCQ 4-6, সাথে matching, একাধিক উত্তর বা flow-chart |
| Listening P4 | Notes 10, সাধারণত এক শব্দের উত্তর |
| Reading P1, 13 প্রশ্ন | TFNG 5-8, বাকিটা notes বা table। বর্ণনামূলক: ইতিহাস, প্রাণী, আবিষ্কার |
| Reading P2, 13 প্রশ্ন | Matching information বা headings, summary, একাধিক উত্তর |
| Reading P3, 14 প্রশ্ন | MCQ 4-5, YNNG 4-6, summary তালিকা থেকে। মতামত, গবেষণা, বই আলোচনা |
| পুরো test | Listening-এ ৪-৫ ধরন, Reading-এ ৬-৭ ধরন |

`content:check` এই নকশার বাইরে গেলে সতর্ক করবে।

### 5.8 Website-গুলো থেকে

| Website | যা ভালো, app-এ রাখছি | যা রাখছি না |
|---|---|---|
| [Engnovate](https://engnovate.com/) [34] | ১০ মিনিটের level test, প্রশ্নের ধরন ধরে ভুল বিশ্লেষণ, dictation ও shadowing, নিজের ভাষা থেকে English লেখা | Leaderboard (একজন user), তৈরি essay generator (নকল শেখায়) |
| [IELTS Online Tests](https://ieltsonlinetests.com/) [35] | Placement test, ধাপে ধাপে পথ, চার skill-এর আলাদা tips | টাকা দিয়ে evaluation, live class |
| [Magoosh](https://ielts.magoosh.com/) [36] | প্রতিটা প্রশ্নের ব্যাখ্যা, score predictor, "এটা বোঝাও" tutor, সপ্তাহে ৬ দিনের schedule | Video course (v1-এ নয়) |
| [IELTS Liz](https://ieltsliz.com/) [37] | আগে test-এর পরিচয় ও বাস্তব লক্ষ্য, topic ধরে সাজানো | Lesson-গুলো Band 7-9-এর জন্য, শূন্য থেকে নয়। App সেই ফাঁক ভরবে |
| [British Council](https://takeielts.britishcouncil.org/prepare) [38] | 25 ও 50 মিনিটের ছোট mock | Content কপি নয়, শুধু link |
| [TestGlider](https://www.testglider.com/ielts/en/study-center) [39] | দৈনিক রুটিন ও progress; এক তুলনামূলক লেখা অনুযায়ী mock-এর সাথে যুক্ত শব্দের deck [40] | টাকার plan |

**App-এর নিজস্ব জায়গা:** এই ছয়টার দেখা page-গুলোর কোনোটাতেই বাংলায় শূন্য থেকে band 8 পর্যন্ত একটানা পথ চোখে পড়েনি। সেটাই এই app-এর মূল কাজ। প্রতিটা site-এর প্রধান page দেখা হয়েছে, login-এর ভেতরটা নয়।

---

## 6. ৯০ দিনের plan

Day 1-এর আগে Module 0 আর placement test (অংশ 4)। তারপর ১২ সপ্তাহ × (৬ lesson + ১ test) = ৮৪ দিন। শেষ ৬ দিন review আর final mock। মোট ৭২ lesson, ১২ সাপ্তাহিক test।

এই plan-টা curriculum design, কোনো প্রমাণিত ফর্মুলা নয়।

### 6.1 এক দিনের lesson

| ধাপ | পূর্ণ দিন (৩ ঘণ্টা) | ব্যস্ত দিন (৯০ মিনিট) |
|---|---|---|
| পুরোনো শব্দ ও ভুল review | 20 min | 10 min |
| Grammar | 30 min | 15 min |
| প্রধান skill | 60 min | 35 min |
| দ্বিতীয় skill | 40 min | 15 min |
| নতুন শব্দ | 20 min | 10 min |
| আজকের ভুল লেখা | 10 min | 5 min |

- দিনটা "complete" হবে Grammar, প্রধান skill আর নতুন শব্দ শেষ হলে।
- এক দিন বাদ গেলে plan ভাঙবে না। দুটো option আসবে: **পুরো plan এক দিন পেছাও**, অথবা **আজ ছোট করে দুটো করো**।
- নতুন শব্দ দিনে 20টা, ৭২ দিনে 1,440। ৫টা করে শেখা হয়, তাই যেকোনো ৫টার পর থেমে পরে বাকিটা করা যায়।

### 6.2 দিনভিত্তিক schedule

L = Listening, R = Reading, W = Writing, S = Speaking, T1/T2 = Writing Task 1/2, P = Part।

**সপ্তাহ 1. Vocabulary: Home, family, daily life (A1)**

| Day | Grammar | প্রধান skill | দ্বিতীয় skill |
|---|---|---|---|
| 1 | Sentence order: বাংলা SOV, English SVO | L: names, numbers, spelling | R: ছোট notice পড়া |
| 2 | be: am, is, are | R: সহজ তথ্য খোঁজা | S: নিজের পরিচয় |
| 3 | Pronouns, possessives | W: শুদ্ধ ছোট sentence | L: date, time |
| 4 | Singular, plural | S: P1 home, family | W: ৫ sentence-এর paragraph |
| 5 | a, an, the (basic) | L: সহজ notes completion | R: main idea |
| 6 | Present simple | W: topic sentence | S: daily routine |
| 7 | **Weekly Test 1** | | |

**সপ্তাহ 2. Vocabulary: Education, work (A1-A2)**

| Day | Grammar | প্রধান skill | দ্বিতীয় skill |
|---|---|---|---|
| 8 | Present continuous ও simple-এর পার্থক্য | L: P1 notes ও form, word limit | R: skimming |
| 9 | Questions, negatives (do, does) | R: notes completion | S: P1 study, work |
| 10 | Prepositions of time, place | W: point + reason + example | L: direction ও জায়গা |
| 11 | there is/are, have/has | S: উত্তর বড় করা | W: ছবি বা জায়গার বর্ণনা |
| 12 | can, must, should | L: সহজ map labelling | R: scanning |
| 13 | Past simple | W: সহজ table-এর বর্ণনা | S: অতীতের ঘটনা |
| 14 | **Weekly Test 2** | | |

**সপ্তাহ 3. Vocabulary: Food, health (A2)**

| Day | Grammar | প্রধান skill | দ্বিতীয় skill |
|---|---|---|---|
| 15 | Past continuous | L: note completion | R: True/False/Not Given পরিচিতি |
| 16 | Future: will, going to | R: True/False/Not Given | S: P1 food, health |
| 17 | Countable, uncountable, quantifiers | W: T1 bar chart, overview | L: quantity ও number |
| 18 | Comparative, superlative | S: P2 প্রথম ১ মিনিট talk | W: তুলনার sentence |
| 19 | Adverbs ও তাদের জায়গা | L: multiple choice (এক উত্তর) | R: sentence completion |
| 20 | Conjunctions: because, so, although | W: T2 চার paragraph-এর গঠন | S: P2 health |
| 21 | **Weekly Test 3** | | |

**সপ্তাহ 4. Vocabulary: Transport, cities (A2-B1)**

| Day | Grammar | প্রধান skill | দ্বিতীয় skill |
|---|---|---|---|
| 22 | Present perfect | L: table completion | R: matching headings পরিচিতি |
| 23 | Present perfect ও past simple | R: matching headings | S: P2 নিজের অভিজ্ঞতা |
| 24 | Gerund, infinitive | W: T1 line graph | L: P2 monologue |
| 25 | Subject-verb agreement | S: P2 পূর্ণ ২ মিনিট | W: T2 introduction, thesis |
| 26 | Punctuation, fragment, run-on | L: P1 + P2 timed | R: summary completion |
| 27 | Articles পূর্ণ নিয়ম, zero article | W: T2 opinion essay | S: P1 timed |
| 28 | **Full Mock 1** | | |

**সপ্তাহ 5. Vocabulary: Environment (B1)**

| Day | Grammar | প্রধান skill | দ্বিতীয় skill |
|---|---|---|---|
| 29 | Past perfect | L: P3 matching | R: Yes/No/Not Given পরিচিতি |
| 30 | Present perfect continuous, tense review | R: Yes/No/Not Given | S: P3 opinion + reason |
| 31 | Zero, first conditional | W: T2 দুই প্রশ্নের essay (কেন, কী করা যায়) | L: flow-chart completion |
| 32 | Second conditional | S: P3 hypothetical উত্তর | W: T2 body paragraph |
| 33 | Passive: present, past | L: P3 multiple choice | R: diagram label |
| 34 | Passive: process, perfect, modal | W: T1 process diagram | S: P2 + P3 environment |
| 35 | **Weekly Test 5** | | |

**সপ্তাহ 6. Vocabulary: Technology, media (B1)**

| Day | Grammar | প্রধান skill | দ্বিতীয় skill |
|---|---|---|---|
| 36 | Defining relative clause | L: sentence completion | R: matching information পরিচিতি |
| 37 | Non-defining relative clause | R: matching information | S: P2 একটা জিনিসের বর্ণনা |
| 38 | Modals: probability, advice | W: T1 map ও plan | L: P3 বক্তাদের মতামত |
| 39 | Reported speech, reporting verbs | S: প্রশ্ন paraphrase করা | W: T2 discuss both views, plan |
| 40 | Linking words | L: P4 notes completion | R: matching features |
| 41 | Indirect questions, question tags | W: T2 discuss both views, পূর্ণ | S: P3 technology |
| 42 | **Weekly Test 6** | | |

**সপ্তাহ 7. Vocabulary: Society, crime, government (B2)**

| Day | Grammar | প্রধান skill | দ্বিতীয় skill |
|---|---|---|---|
| 43 | Third conditional | L: P4 note completion | R: multiple choice |
| 44 | Mixed conditional, unless, provided | R: distractor চেনা | S: P2 অতীতের সিদ্ধান্ত |
| 45 | Noun clauses: that, what, whether | W: T2 advantages-disadvantages | L: synonym ও distractor |
| 46 | Contrast: despite, whereas | S: P3 দুই পক্ষ তুলনা | W: T1 pie chart |
| 47 | Purpose, result clauses | L: একাধিক উত্তরের MCQ | R: matching sentence endings |
| 48 | Dependent prepositions | W: T2 positive নাকি negative | S: P3 crime, law |
| 49 | **Weekly Test 7** | | |

**সপ্তাহ 8. Vocabulary: Economy, business (B2)**

| Day | Grammar | প্রধান skill | দ্বিতীয় skill |
|---|---|---|---|
| 50 | Trend ও data-র grammar | L: দ্রুত গতির P4 | R: passage 1, ১৮ মিনিটে |
| 51 | Advanced comparison | R: passage 2 timed | S: P2 তুলনা সহ |
| 52 | Complex noun phrase | W: T1 mixed charts | L: কথার মধ্যে data |
| 53 | Nominalisation | S: কম প্রচলিত শব্দ স্বাভাবিকভাবে | W: T2 idea development |
| 54 | Hedging | L: পূর্ণ ৪০ প্রশ্ন | R: passage 3 |
| 55 | Parallel structure | W: T1 + T2, ৬০ মিনিট | S: পূর্ণ 11-14 মিনিট |
| 56 | **Full Mock 2** | | |

**সপ্তাহ 9. Vocabulary: Science, research (B2-C1)**

| Day | Grammar | প্রধান skill | দ্বিতীয় skill |
|---|---|---|---|
| 57 | Reduced relative clause | L: নিজের দুর্বল ধরন | R: inference |
| 58 | Participle clause | R: পূর্ণ ৬০ মিনিট | S: কম থেমে বলা |
| 59 | Phrasal verbs | W: T2 নিজের essay এক band ওপরে | L: ভিন্ন accent |
| 60 | Causative: have/get something done | S: P3 গভীর উত্তর | W: T1 overview নিখুঁত করা |
| 61 | wish, if only, would rather | L: spelling ও plural-এ হারানো mark | R: দুর্বল ধরন |
| 62 | Reference, substitution | W: T2 timed + rewrite | S: P2 গল্প বলা |
| 63 | **Weekly Test 9** | | |

**সপ্তাহ 10. Vocabulary: Culture, history, arts (C1)**

| Day | Grammar | প্রধান skill | দ্বিতীয় skill |
|---|---|---|---|
| 64 | Inversion | L: পূর্ণ test + ২ মিনিট check | R: গতি ও নির্ভুলতা |
| 65 | Cleft sentence | R: পূর্ণ ৬০ মিনিট | S: stress, intonation |
| 66 | Fronting, emphasis | W: T1 ২০ মিনিটে | L: কঠিন P3-P4 |
| 67 | Ellipsis | S: অচেনা cue card | W: T2 ৪০ মিনিটে |
| 68 | Subjunctive, formal structure | L: দুর্বল ধরন | R: paraphrase চেনা |
| 69 | Impersonal passive | W: formal essay | S: P3 abstract বিষয় |
| 70 | **Weekly Test 10** | | |

**সপ্তাহ 11. Vocabulary: Globalisation, language, space (C1-C2)**

| Day | Grammar | প্রধান skill | দ্বিতীয় skill |
|---|---|---|---|
| 71 | Register control | L: পূর্ণ test | R: passage 2-3, ৪০ মিনিটে |
| 72 | অতিরিক্ত connector ছাড়া cohesion | R: পূর্ণ ৬০ মিনিট | S: পূর্ণ test + transcript দেখা |
| 73 | Sentence variety | W: পূর্ণ ৬০ মিনিট | L: P4 shadowing |
| 74 | Advanced article use | S: সবচেয়ে দুর্বল criterion | W: পুরোনো essay নতুন করে |
| 75 | Noun + preposition pattern | L: দুর্বল ধরন | R: দুর্বল ধরন |
| 76 | Semicolon, colon, dash | W: অচেনা topic-এ T2 | S: অচেনা cue card |
| 77 | **Weekly Test 11** | | |

**সপ্তাহ 12. Vocabulary: সব topic মিলিয়ে review**

| Day | Grammar | প্রধান skill | দ্বিতীয় skill |
|---|---|---|---|
| 78 | Editing: tense | L: পূর্ণ test | R: Error Log আবার করা |
| 79 | Editing: article, preposition | R: পূর্ণ ৬০ মিনিট | S: পূর্ণ test |
| 80 | Editing: agreement, plural | W: পূর্ণ ৬০ মিনিট | L: Error Log আবার করা |
| 81 | Editing: sentence structure | S: Day 1-এর recording-এর সাথে তুলনা | W: T1 সব ধরন |
| 82 | Editing: word choice | L: P4 | R: passage 3 |
| 83 | পুরো essay error-free করা | W: শেষ পূর্ণ T2 | S: P3 |
| 84 | **Full Mock 3** | | |

**শেষ ৬ দিন**

| Day | কাজ |
|---|---|
| 85 | Mock 3-এর প্রতিটা ভুল বিশ্লেষণ |
| 86 | Listening ও Reading-এর দুর্বল ধরন |
| 87 | Writing-এর দুর্বল criterion |
| 88 | Speaking-এর দুর্বল criterion |
| 89 | হালকা review, exam-day checklist |
| 90 | **Final Mock** + ৯০ দিনের পূর্ণ report |

### 6.3 Grammar-এর নিয়ম
- মোট ৭২টা lesson, A1 থেকে C1/C2।
- প্রতিটা lesson-এ আছে: বাংলা ও English-এ নিয়ম, উদাহরণ ও অনুবাদ, বাংলাভাষীদের সাধারণ ভুল, ধাপে ধাপে একটা সমাধান, ১০টা exercise, আর IELTS-এ এর ব্যবহার। মোট ৭২০টা exercise।
- Article, preposition, agreement ও plural বারবার ফিরে আসে: আলাদা lesson-এ, সপ্তাহ ১২-র editing lesson-এ, আর ভুল হলে Error Log দিয়ে।
- শেষবার 80% না পেলে lesson-টা "আবার করুন" চিহ্নসহ **Review** পাতায় থাকে।

---

## 7. মূল module

### 7.1 Listening
- ৪ part, প্রতিটায় ১০ প্রশ্ন, audio একবার বাজে [5]।
- **প্রশ্নের ধরন (৬):** multiple choice; matching; plan/map/diagram labelling; form/note/table/flow-chart completion; sentence completion; short answer [5]।
- **Practice mode:** audio থামানো, পেছানো, গতি 0.75x-1.25x। উত্তর জমা দেওয়ার পর result page-এ transcript।
- **Test mode:** একবারই বাজবে, pause নেই, শেষে ২ মিনিট check [6]। Audio ঘড়ির সাথে বাঁধা: page refresh করলে যেখানে থাকার কথা সেখান থেকেই চলে।
- উত্তর ভুল হলে transcript-এর ঠিক যে লাইনে উত্তর ছিল সেটা highlight হবে এবং সেখান থেকে audio বাজবে।

**Listening পাতা (Phase 8):** ৪০-এ কত পেয়েছেন আর লক্ষ্যের জন্য আর কত নম্বর, ১০টা নিয়ম, band ধরে চার ধাপ (কোথায় আটকায়, রোজ কী করবেন, কখন পরের ধাপে যাবেন), আর প্রতিটা প্রশ্নের ধরন paper-এর কত ভাগ ও তাতে আপনি কেমন। Exercise:
- **কোনটা টিকল?** তিনটা উত্তর শোনা যায়, দুটো ফিরিয়ে নেওয়া হয়। কোনটা টিকল, আর বাকিগুলো কেন গেল। ৪টা set, ২৪টা কথোপকথন।
- **ছোট শব্দ:** of, to, was, have: শুনে ফাঁকা পূরণ। Dictation আর Shadowing-এর ১৪টা recording থেকে, প্রতিবার অন্য শব্দ বাদ।
- **আপনার হারানো মুহূর্ত:** নিজের ভুল উত্তরগুলোর ঠিক ওই সেকেন্ড আবার শোনা। সব শব্দ লিখতে পারলে সমস্যা কানে নয়, অর্থে।

### 7.2 Reading
- Academic: ৩ passage, মোট 2,150-2,750 শব্দ, ৪০ প্রশ্ন, ৬০ মিনিট [7]।
- General Training: Section 1 দৈনন্দিন ছোট text, Section 2 কর্মক্ষেত্র, Section 3 একটা লম্বা text। চারটা Full Test-এ 14, 13 ও 13টা প্রশ্ন, মোট 1,700-2,500 শব্দ। Section 3-এ বসে ওই test-এর Academic passage 2।
- **প্রশ্নের ধরন (১১):** multiple choice; True/False/Not Given; Yes/No/Not Given; matching information; matching headings; matching features; matching sentence endings; sentence completion; summary/note/table/flow-chart completion; diagram label; short answer [7]।
- প্রতিটা উত্তরের সাথে থাকবে: passage-এর প্রমাণ বাক্য, বাংলা ব্যাখ্যা, আর ভুল option কেন ভুল।

**Reading পাতা (Phase 8):** Listening পাতার মতোই, ১২টা নিয়ম সহ। Exercise:
- **প্রমাণ দিন:** True, False না Not Given, আর কোন sentence তা দেখায়। দুটোই ঠিক হলে তবে নম্বর। ৮টা লেখা, ৪৮টা statement।
- **খুঁজে বের করুন:** ২৫ সেকেন্ডে একটা নাম, সংখ্যা বা key word, না পড়ে। ১২টা লেখা।
- **পাঁচবার পড়া:** একই ছোট লেখা পাঁচবার, ঘড়ি ধরে। ছোট একটা গবেষণায় ১৩ সপ্তাহে নতুন লেখাতেও গতি বেড়েছে।
- **একই অর্থ:** ৩০টা sentence, তিনটার কোনটা একই কথা বলে। **লম্বা sentence:** ১৬টা, কে, কী করে, আসলে কী বোঝায়।

### 7.3 Writing
- T1: কমপক্ষে 150 শব্দ, প্রায় ২০ মিনিট। T2: কমপক্ষে 250 শব্দ, প্রায় ৪০ মিনিট। T2-এর ওজন T1-এর দ্বিগুণ [8]।
- **T1 Academic:** map/plan, line, bar, process, mixed, pie। **T1 GT:** formal, semi-formal, informal চিঠি, প্রতিটায় তিনটা কথা লিখতে হয়। ২০টা প্রশ্ন, প্রতিটার নমুনা উত্তর সহ [44]।
- **T2:** discuss both views, agree/disagree, দুই প্রশ্নের essay, advantages-disadvantages, positive/negative development। কোনটা কত আসে তা অংশ 5.3-এ।
- Live word count, timer, autosave। Test mode-এ spell-check বন্ধ।
- Feedback-এর পর **Rewrite** বোতাম, আর দুই version পাশাপাশি।

### 7.4 Speaking
- P1: 4-5 মিনিট। P2: ১ মিনিট প্রস্তুতি, ২ মিনিট পর্যন্ত কথা। P3: 4-5 মিনিট। মোট 11-14 মিনিট [9]।
- Examiner প্রশ্ন audio-তে শোনাবে, উত্তর record হবে, প্রতিটা উত্তর আলাদা upload হবে।
- Transcript, চার criterion-এর feedback, pause ও filler-এর হিসাব, আর নিজের উত্তরের উন্নত version।
- Browser-এর speech recognition ব্যবহার হয় না, কারণ support আংশিক [10]। Transcript আর score দুটোই আসে server-এ পাঠানো recording থেকে।
- মাঝপথে page বন্ধ হলে বা internet গেলে interview একই জায়গা থেকে চলে; যে উত্তর upload হয়নি সেটা device-এ থাকে, পরে আবার পাঠায়।

**Speaking-এর নিয়ম ও exercise (Phase 8):** ২০টা নিয়ম, ভুল আর ঠিক উদাহরণ সহ, band ধরে চার ধাপ। সব exercise phone-এর ভেতরেই মাপে, recording কোথাও পাঠায় না, AI লাগে না।
- **তিন চক্কর:** একই cue card তিনবার, ২, দেড় আর ১ মিনিটে (বা ৪, ৩, ২)। তিনবারের থামা, সবচেয়ে লম্বা চুপ আর কণ্ঠ কত সময় ছিল পাশাপাশি। একা করা যায় এমন কাজের মধ্যে সাবলীলতার প্রমাণ এটারই সবচেয়ে ভালো, তবে গবেষণাগুলো ছোট। ৪, ৩, ২ মিনিটেরটাই পরীক্ষিত; ছোট রূপটা আমাদের নিজের।
- **ঝটপট উত্তর:** ৬টা প্রশ্ন, দুই সেকেন্ডের মধ্যে শুরু, দশ সেকেন্ড বা বেশি। **না থেমে এক মিনিট:** দুই সেকেন্ডের বেশি চুপ নয়।
- **শব্দটা না বলে বোঝান:** ৩০টা শব্দ, প্রতিটায় তিনটা নিষেধ শব্দ।
- **Pronunciation:** ১৪ জোড়া ধ্বনি, এখন চার কণ্ঠে শুনে চেনা।

**Examiner-এর সাথে কথা (Phase 7):** পূর্ণ interview-এর প্রশ্ন আগে থেকে ঠিক করা। এখানে AI উত্তর শুনে পরের প্রশ্ন বানায়।
- বিষয় আসে নিজেদের Part 1 topic আর cue card-এর Part 3 থেকে, ৫ বা ৮টা প্রশ্ন। প্রথম প্রশ্ন আমাদের তালিকার; একই বিষয়ে আবার এলে অন্যটা।
- প্রতিবার AI পায় এ পর্যন্ত কথাবার্তা (লেখা) আর নতুন উত্তরের recording। ফেরত দেয় কী শুনেছে, ছোট একটা নিরপেক্ষ প্রতিক্রিয়া, আর একটা প্রশ্ন দুই ভাষায়।
- App যা মানে না: ফাঁকা প্রশ্ন, ৪০ শব্দের বেশি, বাংলা ছাড়া, বা আগে করা প্রশ্ন। তখন AI-কে একবার ঠিক করতে বলা হয়।
- প্রশ্ন শোনায় device-এর নিজের কণ্ঠ (speechSynthesis), তাই খরচ নেই, অপেক্ষাও নেই।
- মাঝে কোনো সংশোধন নয়। শেষে: কী ভালো হলো, ৮টা পর্যন্ত সংশোধন, আরও ঠিকঠাক শব্দ, এক-দুটো উত্তর এক band ওপরে। যে ভুল বা শব্দ আপনি বলেননি, AI উদ্ধৃত করলে app বাদ দেয়। গতি, filler, থামা আর ছোট উত্তরের হিসাব code করে।
- Band নেই, recording জমা থাকে না, শুধু লেখা। শোনার মতো AI না পেলে Whisper লেখে, তারপর Groq বা OpenRouter প্রশ্ন করে।

### 7.5 Vocabulary (English-বাংলা)
- প্রতিটা শব্দে: অর্থ (বাংলা ও English), part of speech, British IPA, audio, উদাহরণ ও তার অনুবাদ, আর একসাথে বসা শব্দ।
- ৩,০৬০টা শব্দ নিজেরা বাছা। ১,৪৪০টা ৯০ দিনের plan-এ, প্রতি সপ্তাহের topic ধরে, A1 থেকে C1। আর ১,৬২০টা plan-এর বাইরে ২৭টা deck-এ (প্রতিটায় ৬০, তিনটা set)। কোনো শব্দ দুবার নেই, কোনো list কপি করা হয়নি, অর্থ আর উদাহরণও নতুন লেখা। এতে "ইংরেজির ৯০%" বা band 8 নিশ্চিত হয় না: ওই স্তরের পাঠক আরও অনেক শব্দ জানেন, তাই app রোজ পড়া আর শোনার কথাও বলে। পরে তালিকা বাড়াতে NGSL (2,809) ও NAWL (960) দেখা যেতে পারে; site বলছে এগুলো Creative Commons [11]।
- IPA বানানো eSpeak NG দিয়ে, তারপর আরেকটা খোলা উচ্চারণ-তালিকার (misaki) সাথে মিলিয়ে ভুলগুলো ঠিক করা। Audio একই উচ্চারণ থেকে Kokoro-তে।
- Oxford 3000/5000 ব্যবহার হবে না, কারণ পুনঃব্যবহারের অনুমতি নিশ্চিত নয়।
- Review: 1, 3, 7, 14, 30, 60 দিন পর। ভুল হলে কাল আবার, তারপর দুই ধাপ নিচ থেকে (Phase 8-এর আগে একেবারে শুরু থেকে হতো)। ১২০টার বেশি জমে গেলে app নতুন শব্দ থামাতে বলে। সহজ নিয়মই যথেষ্ট, কারণ এক meta-analysis-এ সমান আর বাড়তে থাকা বিরতির ফল একই এসেছে [12]।
- চার ধরনের quiz: শুনে অর্থ বলা, অর্থ বাছা, শূন্যস্থানে শব্দ লেখা (প্রথম অক্ষর দেওয়া থাকে), নিজের sentence লেখা।
- **আগে যাচাই:** একটা set শেখার আগে নিজেকে যাচাই করা যায়; যেগুলো পারেন সেগুলো বাদ যায়।
- **Word Radio:** শব্দ, দুই সেকেন্ড সময়, অর্থ, আবার শব্দ, কিছু না চেপে। Phone-এ বাংলা কণ্ঠ থাকলে অর্থটাও বলে।
- আগে থেকে জানা শব্দে চিহ্ন দিলে সেটা এক মাস পর একবারই আসে। ৬০ দিনের ধাপ পার হলে শব্দটা "জানা"।
- খোঁজা, filter, নিজের শব্দ যোগ, CSV import/export।

### 7.6 Grammar (Phase 8)
- আলাদা পাতা, ৯৬টা lesson ছয় level-এ (A1 থেকে C2)। এর ৭২টা plan-এ, ২৪টা শুধু এখানে: future perfect, inversion, cleft sentence, participle clause, কথার grammar ইত্যাদি।
- **Level check:** প্রতি level-এ ৮টা প্রশ্ন, B1 থেকে শুরু। ৭০% পেলে ওপরে, না পেলে নিচে। প্রতিবার অন্য প্রশ্ন।
- বাংলাভাষীদের ১০টা বড় ভুল, irregular verb ও word family-র practice, আর এক পাতায় সব tense, preposition, article ও linker।
- Band 8 কঠিন grammar চায় না, চায় বেশির ভাগ sentence-এ ভুল না থাকুক। তাই মাপা হয় কতটা নির্ভুল, কতটা কঠিন তা নয়।

---

## 8. Mock Test

### 8.1 দেওয়ার ধরন
- **Full Mock:** Listening → Reading → Writing → Speaking, প্রায় ২ ঘণ্টা ৪৫ মিনিট।
- **Mock Test পাতা (Phase 8):** আসল পরীক্ষার ক্রমে Listening, Reading, Writing একটানা, তারপর Speaking, যা এক সপ্তাহের মধ্যে অন্য দিনেও দেওয়া যায়। শুরুর আগে তৈরি হওয়ার তালিকা। প্রতিটা paper জমা দিলেই score দেখায়, তারপর পরেরটা।
- **আলাদা part:** চারটার যেকোনো একটা আলাদা করে দেওয়া যাবে। চারটা শেষ হলে overall band আসবে।
- **Express (২৫ মিনিট) ও Mini (৫০ মিনিট):** ব্যস্ত দিনের জন্য, একটা করে। British Council-ও এই দুই মাপের mock দেয় [38]। ৪০টার কম প্রশ্ন বলে এতে band নয়, কতটা ঠিক সেটা দেখায়।
  - Express: Listening Part 1 আর Reading-এর একটা সহজ passage।
  - Mini: Listening Part 3, Reading passage 2, Writing Task 1, Speaking Part 2 ও 3।
- **Full Test 1 থেকে 8:** প্রতিটায় চারটা part-ই আছে। ১ থেকে ৪ plan-এ আসে Day 28, 56, 84 আর 90-এ। ৫ থেকে ৮ বাড়তি: plan-এর পরে, বা পরীক্ষার আগের শেষ কয়েক সপ্তাহে। এগুলোর Reading শুধু Academic, চিঠি দুই version-এই আছে। এক বসায় পরপর বা আলাদা আলাদা দিনে দেওয়া যায়। প্রতিটা part-এর শেষ band নিয়ে overall band হয়, কোনটা বাকি সেটাও দেখায়।
- **Weekly Test (প্রায় ৭৫ মিনিট):** Listening 20 প্রশ্ন, Reading এক passage 13 প্রশ্ন, Writing এক task, Speaking P2। সপ্তাহ 4, 8, 12-এ এর জায়গায় Full Mock। সপ্তাহ ১-এর Writing ও Speaking ছোট, lesson-এর মতো।
- **One Skill:** আগের mock-এর একটা skill আবার দেওয়া, কারণ আসল পরীক্ষাতেও computer test-এর ৬০ দিনের মধ্যে একটা skill আবার দেওয়া যায় [13]।

### 8.2 পরীক্ষার পর্দা
আসল computer test-এর সুবিধাগুলো থাকবে, তবে নিজস্ব design-এ। কোনো অফিসিয়াল logo বা screen নকল হবে না।

| সুবিধা | আচরণ | উৎস |
|---|---|---|
| Split screen | Reading-এ বামে passage, ডানে প্রশ্ন | [14] |
| Navigation bar | নিচে ৪০টা প্রশ্ন, উত্তর দেওয়া/বাকি আলাদা | [15] |
| Highlight, notes | Passage-এর text select করে। এগুলো শুধু ওই device-এ থাকে | [14] |
| Timer | সবসময় দেখা যাবে | [16] |
| Text size, রং, volume | বদলানো যাবে | [16] |
| Help | Instruction | [15] |
| ১০ ও ৫ মিনিটের সতর্কতা | Reading ও Writing-এ পর্দাজুড়ে একটা লাইন, ৮ সেকেন্ড | [15] |
| Hide | পর্দা ঢেকে রাখা, ঘড়ি চলতে থাকে। Computer-এ | [15] |
| কালোতে হলুদ লেখা | চোখের আরামের জন্য তৃতীয় রং | [16] |
| Copy, paste | Writing test-এ শুধু নিজের লেখা থেকে। বাইরের লেখা paste হয় না | design |
| Flag, word count | আমাদের যোগ করা, আসল test-এ আছে কিনা নিশ্চিত করা হয়নি | design |

```
+--------------------------------------------------------------+
| Reading, passage 2           38:12 left       Aa  Help  Exit |
+------------------------------+-------------------------------+
| The passage text, scrolls    | Questions 14-19               |
| on its own. Selecting text   | Choose TRUE, FALSE or         |
| offers Highlight and Note.   | NOT GIVEN.                    |
|                              | 14  statement...   ( )( )( )  |
|                              | 15  statement...   ( )( )( )  |
+------------------------------+-------------------------------+
| 1 2 3 4 5 6 7 8 9 10 11 12 13 [14] 15 16 ... 40     Submit   |
+--------------------------------------------------------------+
```

### 8.3 নিয়ম
- Timer-এর হিসাব server-এর `started_at` থেকে, তাই refresh করলে সময় বাড়বে না।
- উত্তর সাথে সাথে browser-এ, আর বদল হলে প্রতি ৩০ সেকেন্ডে server-এ save।
- Internet গেলে পরীক্ষা চলবে, ফিরলে sync হবে।
- সময় শেষ হলে নিজে থেকে submit। Internet না থাকলে উত্তর device-এ থাকে, সংযোগ ফিরলে নিজে থেকে জমা হয়।
- একই test দুই tab-এ খুললে পুরোনো tab নতুন উত্তর মুছতে পারবে না।
- **পরীক্ষার সময় বাংলা অনুবাদ ও chat বন্ধ।** Submit-এর পর দুটোই খুলবে।
- Listening audio আগে পুরো load হবে, তারপর শুরু। পরীক্ষা চলাকালে phone-এর পর্দা নিজে নিভে যায় না, যদি browser সেটা করতে দেয়।
- কোন যন্ত্রে দেওয়া (phone, tablet, computer) তা ফলের সাথে থাকে। Phone-এ শুরু করলে আগেই বলে দেয়: আসল পরীক্ষা computer-এ, শেষ দুটো mock laptop-এ দিন।

### 8.4 উত্তর মেলানো
Cambridge বইয়ের "Marking the practice tests" অংশের নিয়ম [41] অনুযায়ী:

| নিয়ম | উদাহরণ |
|---|---|
| বড়/ছোট হাতের অক্ষর দুটোই ঠিক | `Hotel`, `hotel` |
| বানান ঠিক হতে হবে | `recieve` ভুল |
| British ও American বানান দুটোই ঠিক | `colour`, `color` |
| সংখ্যা, তারিখ, টাকার প্রচলিত সব রূপ ঠিক | `15`, `fifteen` |
| প্রচলিত সংক্ষেপ ঠিক | `km`, `kilometres` |
| Word limit পার হলে ভুল | দুই শব্দের সীমায় তিন শব্দ |
| শূন্যস্থানের বাইরের শব্দ আবার লিখলে ভুল | "in the ..."-এ শুধু শব্দটা, `in the` সহ নয় |
| যতটা চাওয়া, তার বেশি letter দিলে ভুল | একটা চাইলে `A, B` ভুল |
| ব্র্যাকেটের শব্দ ঐচ্ছিক | `(the) station` |

- আগে-পরের space উপেক্ষা। Plural দরকার হলে singular ভুল।
- App প্রতিটা বানান ভুল আলাদা করে দেখাবে: "শুনেছেন ঠিক, বানানে mark গেছে।"
- উত্তর গ্রহণ না হলে **"আমার উত্তরও ঠিক"** বোতাম: উত্তরটা আলাদা তালিকায় (`extra_accepted`) যোগ হয়, আগের সব score আবার হিসাব হয়, আর বোতামটা ফিরিয়েও নেওয়া যায়।
- "দুটো বাছুন" প্রশ্নে প্রতিটা ঠিক অক্ষরে এক নম্বর, ক্রম যা-ই হোক।

### 8.5 Result
Submit করলেই Listening ও Reading-এর raw score আর band। Writing ও Speaking-এর জন্য "scoring" অবস্থা, তারপর range। এর সাথে:
- প্রশ্নের ধরন অনুযায়ী নির্ভুলতা
- প্রতিটা ভুলের ব্যাখ্যা (English ও বাংলা)
- প্রতি part-এ লাগা সময়
- আগের mock-এর সাথে তুলনা
- পরের ৭ দিনে কী করা উচিত, তিনটা কাজ
- **দ্বিতীয় চেষ্টা (Phase 8):** উত্তর দেখার আগে শুধু হারানো প্রশ্নগুলো, ঘড়ি ছাড়া। ঠিক হলে নম্বর গেছে সময় বা মনোযোগে, আবার ভুল হলে জিনিসটা শেখা বাকি। Score বদলায় না।
- **কেন গেল:** প্রতিটা ভুলে এক চাপে কারণ: শব্দ জানতাম না, ফাঁদ, প্রশ্ন ভুল বুঝেছি, জায়গা পাইনি, সময় ছিল না।

### 8.6 Mock-এর এক পাতার report (Phase 8)
এই ক্রমে: overall ও চার paper, লক্ষ্যের জন্য আর কত নম্বর; আগে কী ঠিক করবেন; Listening ও Reading-এর নম্বর কোথায় গেল (বানান বা s, ফাঁকা, দ্বিতীয়বারে ঠিক, শেখা বাকি) ও দুর্বল তিন ধরন; Writing ও Speaking-এর criterion।
- **কোনটা আগে, সেটা code ঠিক করে:** প্রতি ধরনে হারানো নম্বর আর প্রতি criterion-এ লক্ষ্য থেকে দূরত্ব মিলিয়ে, এক skill থেকে দুটোর বেশি নয়।
- **AI শুধু বুঝিয়ে বলে:** গোনা সংখ্যাগুলো পায়, উত্তরগুলো নয়। ফেরত দেয় দুই বাক্যের সারাংশ, কী ভালো, আর তিনটা কাজ: app-এর কোন পাতায়, কীভাবে, কতবার। পাতা বাছতে হয় আমাদের তালিকা থেকে; অন্য নাম, একই পাতা দুবার বা বাংলা ছাড়া উত্তর app মানে না। Band বাড়ার কথা দেওয়া নিষেধ।
- পরে কোনো paper বদলালে পরামর্শ নতুন করে লেখা হয়। AI না চললে code-এর তালিকাটাই থাকে।

---

## 9. Scoring

### 9.1 Raw থেকে band
ielts.org শুধু কয়েকটা গড় মান প্রকাশ করে এবং বলে সীমা test ভেদে একটু বদলায় [17]। নিচের পূর্ণ table আনুমানিক। Phase 8 থেকে Listening ও Academic Reading-এর সীমা IDP-র প্রকাশ করা table মেনে [19][52]; আগে 7.5, 6.5, 5.5 আর 4-এ এক-দুই নম্বর আলাদা ছিল। পুরোনো ফলও নতুন সীমায় মেলানো হয়েছে, হাতে বদলানো সীমা বাদে। এটা database-এ থাকবে যাতে বদলানো যায়, আর ফলের পাশে "estimated band" লেখা থাকবে।

| Band | Listening | Academic Reading | GT Reading |
|---|---|---|---|
| 9 | 39-40 | 39-40 | 40 |
| 8.5 | 37-38 | 37-38 | 39 |
| 8 | 35-36 | 35-36 | 37-38 |
| 7.5 | 32-34 | 32-34 | 36 |
| 7 | 30-31 | 30-31 | 34-35 |
| 6.5 | 26-29 | 26-29 | 32-33 |
| 6 | 23-25 | 23-25 | 30-31 |
| 5.5 | 18-22 | 18-22 | 27-29 |
| 5 | 16-17 | 15-17 | 23-26 |
| 4.5 | 13-15 | 13-14 | 19-22 |
| 4 | 11-12 | 11-12 | 15-18 |
| 3.5 | 8-10 | 8-10 | 12-14 |
| 3 | 6-7 | 6-7 | 9-11 |
| 2.5 | 4-5 | 4-5 | 6-8 |

এর নিচে হলে "2.5-এর নিচে" দেখাবে। ৪০টার কম প্রশ্নে (এক part, drill, Weekly Test) band দেখানো হয় না, শুধু কতটা ঠিক আর শতকরা। Weekly Test-এর Writing ও Speaking-এ band range আসে, যেমন অংশ 9.3-এ।

**Readiness Meter:** Cambridge বইগুলো band দেয় না, বলে তিন স্তর [41]। ৪০-এ প্রায় 11-18 পর্যন্ত "এখনও তৈরি নন", মাঝেরটা "হতে পারে, আরও practice দরকার", আর test ভেদে 24-31 থেকে "সম্ভবত তৈরি"। App শেষ ৩টা test-এর গড়ে এই তিন স্তর দেখায়: 19-এর নিচে, 19 থেকে 28-এর নিচে, আর 28 বা বেশি (24-31-এর মাঝামাঝি ধরা)। 8+ লক্ষ্যে "তৈরি" মানে L ও R দুটোতেই 35+।

### 9.2 Overall band
চারটা band-এর গড়। গড়ের শেষে .25 হলে পরের half band, .75 হলে পরের whole band [17]।

```ts
const toHalfBand = (x: number) => Math.floor(x * 2 + 0.5) / 2;
const overall = (l: number, r: number, w: number, s: number) =>
  toHalfBand((l + r + w + s) / 4);
const writing = (t1: number, t2: number) => toHalfBand((t1 + 2 * t2) / 3);
```

| গড় | Overall |
|---|---|
| 6.125 | 6.0 |
| 6.25 | 6.5 |
| 7.75 | 8.0 |

**8.0-এর হিসাব:** Listening 8.5, Reading 8.5, Writing 7.0, Speaking 7.0 → গড় 7.75 → overall 8.0। অর্থাৎ চারটাতেই 8 লাগে না। App-এর **Target Planner** এমন সংমিশ্রণ দেখাবে।

### 9.3 Writing ও Speaking-এর AI scoring
**Criteria, সবার ওজন সমান [17]:**
- Writing: Task Achievement (T1) বা Task Response (T2); Coherence and Cohesion; Lexical Resource; Grammatical Range and Accuracy
- Speaking: Fluency and Coherence; Lexical Resource; Grammatical Range and Accuracy; Pronunciation

**কীভাবে হবে:**
1. AI প্রতিটা criterion-এ আলাদা band দেয়, সাথে লেখা থেকে প্রমাণ বাক্য। Output নির্দিষ্ট JSON; না মিললে একবার ঠিক করতে বলা হয়।
2. মোট band হিসাব করে code, AI নয়।
3. শব্দসংখ্যা code গোনে। কম হলে AI-কে জানানো হয়।
4. প্রমাণ হিসেবে দেওয়া বাক্য লেখায় সত্যিই আছে কিনা code মিলিয়ে দেখে; না থাকলে বাদ দেয়।
5. ফল range হিসেবে দেখায় (হিসাবের band থেকে আধা band নিচে ও ওপরে; 7 বা বেশি হলে ওপরে এক band, কারণ ভালো লেখায় AI প্রায়ই কম দেয়), "AI estimate" লেখা সহ।
6. Pronunciation শুধু তখনই score পায় যখন AI audio শুনেছে। শুধু transcript থাকলে "score করা যায়নি", আর band হয় বাকি তিনটা থেকে।
7. Lesson-এর ছোট লেখা আর বলায় band নেই, শুধু কী ভালো, কী ঠিক করবেন।

**সীমাবদ্ধতা:** ৬৫টা গবেষণায় AI আর মানুষের নম্বরের মিল (QWK) ছিল 0.00 থেকে 0.97, অনেকগুলোই 0.70-এর নিচে [20]। আরেক পরীক্ষায় AI-এর নম্বর মানুষের চেয়ে কম ছড়ানো ছিল [21]। তাই 7 আর 8.5-এর পার্থক্য AI ভালোভাবে না-ও ধরতে পারে।

**Calibration:** examiner-এর নম্বর জানা এমন 5-10টা essay দিয়ে **Calibrate** page-এ model পরীক্ষা হবে। ৫টা বা বেশি essay হলে গড় পার্থক্যটা (সিকি band-এর ধাপে) Writing-এর score-এ যোগ করার বোতাম আসে। Model বা prompt বদলালে page-ই জানায় যে আবার করতে হবে।

**অফিসিয়াল মাপকাঠি:** Writing-এর public band descriptors (May 2023 version) [32] আর Speaking-এরটা [33] scoring prompt-এর ভিত্তি। নিচেরটা নিজের ভাষায় সংক্ষেপ; prompt লেখার সময় মূল document পাশে রাখতে হবে।

| Band | Writing | Speaking |
|---|---|---|
| 5 | প্রশ্নের কিছু অংশ বাদ, মত অস্পষ্ট, শব্দ কম ও পুনরাবৃত্ত, জটিল sentence-এ ভুল | থেমে থেমে বা একই কথা ঘুরিয়ে বলা, চেনা topic-এ চলে |
| 6 | সব অংশে উত্তর, কিন্তু কিছু যুক্তি অসম্পূর্ণ। Linking যান্ত্রিক | লম্বা উত্তর দিতে পারে, মাঝে মাঝে খেই হারায় |
| 7 | স্পষ্ট মত শুরু থেকে শেষ, যুক্তি বিস্তারিত, অনেক sentence নির্ভুল | সহজে লম্বা বলা, কম প্রচলিত শব্দ, নমনীয় sentence |
| 8 | ভালোভাবে সমর্থিত যুক্তি, বেশির ভাগ sentence নির্ভুল, শব্দ বিস্তৃত | থামা শুধু ভাবনার জন্য, শব্দ সূক্ষ্ম, বোঝা সহজ |
| 9 | প্রশ্নের গভীরে যাওয়া, ভুল অতি বিরল | প্রায় অনায়াস, সূক্ষ্ম অর্থও প্রকাশ |

**Code-এ বসবে এমন নিয়ম [32]:**
- কোনো band পেতে হলে তার সব ভালো বৈশিষ্ট্য থাকতে হবে।
- ২০ শব্দ বা কম হলে Band 1।
- প্রশ্নের সাথে প্রায় সম্পর্ক না থাকলে Band 2 বা কম।
- প্রশ্ন থেকে হুবহু কপি করা অংশ (পরপর ৬ শব্দ বা বেশি) শব্দ গোনায় ধরা হয় না।
- Academic T1-এ পরিষ্কার overview না থাকলে Task Achievement 7 বা বেশি দেওয়া হয় না।
- General Training-এর চিঠিতে তিনটা কথার একটা বাদ গেলে Task Achievement 4-এর বেশি নয়। একটা কথা নামমাত্র লেখা থাকলে 5-এর বেশি নয়।

---

## 10. Chat Box

সব page-এ ডান পাশে খোলা যায় এমন panel (phone-এ পুরো পর্দা), শুধু পরীক্ষা চলার সময় বন্ধ। বাংলা, English ও Banglish তিনটাই বোঝার নির্দেশ দেওয়া আছে।

### যা যা করতে পারবে

| দল | Action | অনুমতি |
|---|---|---|
| পড়া | `search_content`, `get_progress`, `explain_mistake`, `get_today`, `get_feedback` (শেষ লেখা বা বলার ফল) | সরাসরি |
| শব্দ | `add_words`, `edit_word` | সরাসরি, Undo সহ |
| Plan | `move_day`, `swap_lesson`, `set_daily_time`, `set_exam_date` | সরাসরি, Undo সহ |
| Lesson | `create_lesson`, `edit_lesson`, `create_exercise` | Preview দেখে Save |
| Test | `create_test_draft`, `edit_question`, `edit_band_table` | Preview দেখে Save |
| Setting | `set_target`, `switch_mode` (Academic বা General Training), `set_theme`, `set_language`, `toggle_section` | সরাসরি, Undo সহ |
| মুছে ফেলা | `archive_item` (নিজের শব্দ, lesson বা test) | নিশ্চিত করতে হয়। আসলে মোছে না, লুকায়, তাই পরেও ফেরানো যায় |

প্রতিটা বদল **AI ও পরিবর্তন** পাতায় তালিকা হয়ে থাকে, সেখান থেকেও Undo করা যায়। যা পরে আরেকবার বদলেছে তা Undo করা যায় না; app সেটা বলে দেয়।

### উদাহরণ
- "আজ environment নিয়ে ১০টা নতুন শব্দ যোগ করো"
- "কাল পরীক্ষা আছে, কালকের lesson পরশু নাও"
- "Matching headings-এ আমি বারবার ভুল করছি, ৫টা practice বানাও"
- "আমার শেষ essay-র grammar ভুলগুলো বাংলায় বোঝাও"

### নিরাপত্তা
- শুধু ওপরের তালিকার action। Raw SQL, file বা source code বদল নয়।
- প্রতিটা input Zod দিয়ে যাচাই, প্রতিটা বদল `change_log`-এ আগের মান সহ।
- Paste করা লেখা বা passage-এর ভেতরের নির্দেশ মানা হবে না।
- Email, password আর API key chat দিয়ে দেখা বা বদলানো যাবে না।

---

## 11. অতিরিক্ত ৪৭টা section

| # | Section | কাজ | Phase |
|---|---|---|---|
| 1 | Placement Test | শুরুর level ও track ঠিক করা: ৩০ প্রশ্ন, grammar 16, reading 8, listening 6 | 2, তৈরি |
| 2 | Progress | চার skill-এর band, সময়, ধারাবাহিকতা | 2, তৈরি |
| 3 | Error Log | সব ভুল এক জায়গায়, 2, 7, 21 দিন পর আবার। ফাঁকা উত্তর জমা হয় না। নিজেও লেখা যায় | 2, তৈরি |
| 4 | Target Planner | কোন skill-এ কত পেলে 8.0 হয় | 2, তৈরি |
| 5 | Band Calculator | Raw score থেকে band | 2, তৈরি |
| 6 | Question Type Drills | ১৬ ধরনের কৌশল, প্রতিটার drill। এখন ৪২টা drill, প্রতিটা ধরনের অন্তত দুটো, প্রথমটা সহজ | 2 ও 6, তৈরি |
| 7 | Dictation Lab | শুনে লেখা, শব্দে শব্দে মেলানো। ৮টা set, A1 থেকে C1 | 3, তৈরি |
| 8 | Spelling and Numbers | নাম, নম্বর, তারিখ, বানান। ৬টা set, Dictation পাতায় | 3, তৈরি |
| 9 | Shadowing | শুনে সাথে সাথে বলা, recording তুলনা। এখন ৬টা talk, বাক্য ধরে বা একটানা | 4, তৈরি |
| 10 | Pronunciation Lab | f/p, v/b, z/j, th, s/sh, শব্দের stress। এখন ১৪টা ধ্বনির জোড়া শুনে চেনা, চার কণ্ঠে, ১৬টা শব্দের stress, নিজের উচ্চারণ record করে তুলনা | 4, তৈরি |
| 11 | Speaking Examiner | Computer-এর examiner-এর সাথে পূর্ণ interview। প্রশ্নগুলো আগে record করা, উত্তর শুনে নতুন প্রশ্ন বানায় না | 4, তৈরি |
| 12 | Cue Card Bank | P2 card, P3 প্রশ্ন সহ। এখন ৪০টা card, প্রতিটার P3 সহ, আর ৩৮টা Part 1 topic | 4 ও 7, তৈরি |
| 13 | Speed Reading | মিনিটে কত শব্দ ও কতটা বোঝা গেল। ১২টা লেখা, A2 থেকে C1 | 3 ও 8, তৈরি |
| 14 | Paraphrase Trainer | একই কথা অন্যভাবে। এখন ৪টা set, ৩০টা প্রশ্ন | 4, তৈরি |
| 15 | Collocation Bank | একসাথে বসা শব্দ, ১২টা topic-এ ১৪৪টা | 3, তৈরি |
| 16 | Chart Lab | T1-এর chart, map, process দেখে overview লেখা। এখন ২৬টা chart, table, process ও map | 4, তৈরি |
| 17 | Letter Lab | GT চিঠির tone ও format। তিন ধরনের চিঠির কাঠামো, কাজ ধরে বাক্য, আর ৩টা practice | 5, তৈরি |
| 18 | Idea Bank | T2 topic-এ যুক্তি, উদাহরণ, বাংলা ব্যাখ্যা। এখন ১২টা topic | 4, তৈরি |
| 19 | Model Answers | একই প্রশ্নে 6, 7, 8 মানের উত্তর পাশাপাশি। এখন কিছু প্রশ্নে তিন মানের, বাকিগুলোতে একটা করে | 4, তৈরি |
| 20 | Rewrite Studio | নিজের essay-র version তুলনা | 4, তৈরি |
| 21 | Bangla Speaker Mistakes | সব grammar lesson থেকে বাংলাভাষীদের সাধারণ ভুল, সাথে ১০টা করে ঠিক করার practice | 3, তৈরি |
| 22 | Typing Trainer | Computer test-এর জন্য typing গতি। ৬টা লেখা, মিনিটে কত শব্দ, কত ভাগ ঠিক | 5, তৈরি |
| 23 | Book Score Log | নিজের Cambridge বইয়ের test-এর score | 2, তৈরি |
| 24 | Exam Day Guide | Bangladesh-এ booking, কাগজপত্র, দিনের checklist, ফল পাওয়ার পর কী করা যায়। টিক মনে থাকে। তথ্য January 2027-এ দেখা [45]-[49] | 5, তৈরি |
| 25 | Free Resources | অফিসিয়াল practice page-এর link, আর Australia ও New Zealand-এর কণ্ঠ শোনার জায়গা | 5, তৈরি |
| 26 | Bangla to English Writer | আগে বাংলায় ভাবনা লেখা, তারপর ধাপে ধাপে English sentence। এখন ৩টা set, ২৪টা sentence, আর নিজের ভাবনা থেকে | 4, তৈরি |
| 27 | Mock Vocabulary | Result-এর passage বা transcript থেকে বাছা শব্দ নিজের তালিকায়, কোন test থেকে এসেছে তা সহ | 3, তৈরি |
| 28 | Daily Challenge | দিনে ৫টা নতুন প্রশ্ন, প্রায় ৫ মিনিট। গোনা হয় গত ৭ দিনের কত দিন, লক্ষ্য ৫; এক দিন বাদ গেলে হিসাব শূন্য হয় না | 5 ও 8, তৈরি |
| 29 | Readiness Meter | পরীক্ষা দেওয়ার মতো তৈরি কিনা, শেষ ৩ test থেকে | 2, তৈরি |
| 30 | AI Tutor | যেকোনো প্রশ্নের পাশে "এটা বোঝাও" বোতাম | 4, তৈরি |
| 31 | Examiner-এর সাথে কথা | AI উত্তর শুনে তার থেকেই পরের প্রশ্ন করে, শেষে feedback (অংশ 7.4) | 7, তৈরি |
| 32 | সাপ্তাহিক রিপোর্ট | শেষ সাত দিন, আগের সপ্তাহের সাথে তুলনা, দুর্বল ধরন, এবার কী করবেন | 7, তৈরি |
| 33 | Reminder | Phone বা computer-এ দিনে এক বা দুবার, কাজ বাকি থাকলে; শুক্রবার রিপোর্টের খবর; না চললে calendar file | 7, তৈরি |
| 34 | Band 7 থেকে 8 | ১২টা lesson, প্রতি skill-এ তিনটা, Lessons পাতায়। Plan-এর বাইরে: ওই skill-এ 6.5 বা বেশি এলে খুলবেন | 7, তৈরি |
| 35 | প্রমাণ দিন | TFNG, আর কোন sentence তা দেখায় (7.2) | 8, তৈরি |
| 36 | খুঁজে বের করুন | না পড়ে নাম, সংখ্যা বা শব্দ খোঁজা (7.2) | 8, তৈরি |
| 37 | পাঁচবার পড়া | একই লেখা পাঁচবার, গতির জন্য (7.2) | 8, তৈরি |
| 38 | একই অর্থ ও লম্বা sentence | Paraphrase চেনা, আর বড় sentence ভাঙা (7.2) | 8, তৈরি |
| 39 | কোনটা টিকল? | উত্তর বদলানোর ফাঁদ (7.1) | 8, তৈরি |
| 40 | ছোট শব্দ | দ্রুত কথায় of, to, was ধরা (7.1) | 8, তৈরি |
| 41 | আপনার হারানো মুহূর্ত | নিজের ভুলের ঠিক ওই সেকেন্ড (7.1) | 8, তৈরি |
| 42 | তিন চক্কর | একই বিষয় তিনবার, কম সময়ে (7.4) | 8, তৈরি |
| 43 | ঝটপট উত্তর ও না থেমে এক মিনিট | দ্রুত শুরু, কম চুপ (7.4) | 8, তৈরি |
| 44 | শব্দটা না বলে বোঝান | শব্দ মনে না এলে কী করবেন (7.4) | 8, তৈরি |
| 45 | Grammar level check | ১০ মিনিটে A1 থেকে C2-এর কোথায় (7.6) | 8, তৈরি |
| 46 | Word Radio | হাত না লাগিয়ে শব্দ শোনা (7.5) | 8, তৈরি |
| 47 | দ্বিতীয় চেষ্টা | হারানো প্রশ্ন ঘড়ি ছাড়া আবার (8.5) | 8, তৈরি |

**Admin tools (আলাদা, সব তৈরি):** AI Calibrate, AI Usage ও Change Log, Settings, Backup (Settings-এর ভেতরে), আর Content Manager। Content Manager-এ দেখা যায় app-এ কী কত আছে, নিজের বানানো lesson ও test (সরিয়ে রাখা, ফেরানো), আর কী কী বদলানো হয়েছে (আগের মতো করা, "এটাও ঠিক" বলা উত্তর ফিরিয়ে নেওয়া)। নতুন কিছু বানানো হয় chat থেকে।

**Check sheet (Phase 6, তৈরি):** প্রতিটা test ও drill-এর একটা পাতা যা print বা PDF করে শিক্ষককে দেওয়া যায়। আগে passage বা script আর প্রশ্ন, শেষে আলাদা পাতায় উত্তর, প্রমাণ আর কারণ। মেলানো হলে কে, কবে তা লেখা থাকে। পরে ওই test-এর লেখা, প্রশ্ন বা উত্তর বদলালে চিহ্নটা আর গোনা হয় না। Tests পাতায় কতগুলো মেলানো হয়েছে তা দেখা যায়।

**সাপ্তাহিক রিপোর্টের নিয়ম:** AI লাগে না, সব database থেকে গোনা, তাই একই সপ্তাহে সবসময় একই পরামর্শ। কোনো ধরনের প্রশ্নকে দুর্বল বলে শুধু ৪টা বা বেশি উত্তরে ৭০%-এর কম হলে। পরামর্শ সর্বোচ্চ তিনটা, এই ক্রমে: plan পিছিয়ে, দুর্বল ধরন, জমে থাকা ভুল, না বলা, না লেখা, জমে থাকা শব্দ, পুরো test না দেওয়া। শব্দ ঝালাইয়ের শুধু শেষ তারিখ জমা থাকে, তাই আগের সপ্তাহের সংখ্যা দেখানো হয় না।

**Reminder-এর নিয়ম:** Plan-এর ওই দিনের বাকি কাজ আর মিনিট, সাথে ঝালাইয়ের শব্দ ও ভুল। দিনের কাজ শেষ আর ঝালাই না থাকলে কিছু যায় না। একই সময়ের message একবারই যায় (`notices` table)। পাঠানো না গেলে পরের ঘণ্টায় আবার চেষ্টা, তিন ঘণ্টা পর্যন্ত। যে device আর নেয় না সেটা তালিকা থেকে বাদ।

Section 10-এর শব্দগুলো সাধারণ ধারণা থেকে নেওয়া, গবেষণায় যাচাই করা নয়। ব্যবহারের সময় নিজের recording দেখে তালিকা ঠিক করতে হবে।

---

## 12. দুই ভাষার নিয়ম
- প্রতিটা লেখার দুটো field: `en` ও `bn`। কোনোটা খালি থাকলে content publish হবে না।
- ওপরে switch: **English**, **বাংলা**, **দুটোই**। পছন্দ মনে রাখবে।
- Passage ও transcript-এ paragraph ধরে "অনুবাদ দেখাও"।
- Lesson, result আর Speed Reading-এর লেখায় শব্দে double-click করলে (phone-এ চেপে ধরলে) বাংলা অর্থ আর "শব্দটা শিখব"। তালিকায় না থাকলে নিজে অর্থ লিখে রাখা যায়।
- Test চলাকালে অনুবাদ বন্ধ।
- বাংলা অনুবাদ AI খসড়া করলে `needs_review` চিহ্ন থাকবে, মানুষ দেখে approve করবে।

---

## 13. Design

### দিক
বিষয়টা একটা স্কেল: 0 থেকে 9, আধা করে বাড়ে। পুরো app-এর চেনা চিহ্ন তাই **Band Rail**: half-band দাগ কাটা একটা scale, যেখানে দেখা যায় এখন কোথায়, লক্ষ্য কোথায়, আর AI estimate হলে কতটা range। বাকি সব শান্ত ও কাজের।

```
Overall   4 --+-- 5 --+-- 6 ==+== 7 --+-- 8 --+-- 9
                          [6.0-6.5]       ^ target 8.0
```

Phase 8-এ দ্বিতীয় চেনা চিহ্ন যোগ হয়েছে: **৯০ দিনের কাপড়।** Today-র ওপরে নীল জমিনে একটা তাঁতের ফালি। এক দিন শেষ হলে একটা নকশা বোনা হয়, তারা মানে test-এর দিন, সোনালি মানে আজ। বোতাম আর বাছাইয়ের ঘরের কোণেও সেই ধাপকাটা নকশা। বাকি সব সাদামাটা।

### রং

| নাম (code-এ) | হালকা | গাঢ় | ব্যবহার |
|---|---|---|---|
| `ground` | `#F4F7FC` | `#0B1428` | পেছনের রং |
| `sheet` | `#FFFFFF` | `#142039` | পড়া ও লেখার জায়গা |
| `ink` | `#10203F` | `#E6EDFA` | লেখা |
| `brand` | `#1B4DB1` | `#8DB4FF` | বোতাম, link, চালু অবস্থা: school-এর নীল |
| `accent` | `#FFB81C` | `#FFB81C` | আজকের দিন, লক্ষ্য, সতর্কতা: সোনালি |
| `cloth` | `#12306F` | `#12306F` | ৯০ দিনের কাপড়, mock-এর শুরু |
| `correct` | `#187238` | `#6FD08C` | ঠিক উত্তর |
| `wrong` | `#BE1E37` | `#FF8FA0` | ভুল উত্তর, সময় শেষের সতর্কতা |

- তৃতীয় রং **কালোতে হলুদ**, পরীক্ষার computer-এর মতো: Settings-এ বা test-এর **Aa** থেকে।
- Accent-এর ওপর লেখা সবসময় গাঢ়, সাদা নয়। লেখার সব রঙের contrast 4.5:1 বা বেশি।
- ঠিক/ভুল শুধু রং দিয়ে নয়, icon ও লেখা দিয়েও বোঝাবে।

### Font
- **Anek Latin + Anek Bangla:** একই পরিবারের দুই লিপি, তাই English ও বাংলা পাশাপাশি সমান ওজনের লাগে। Interface ও শিরোনামে।
- **Anek-এর চওড়া রূপ:** বড় শিরোনাম ও score-এ, দুই লিপিতেই (repo-তে রাখা ছোট font file, licence OFL)।
- **Literata:** শুধু লম্বা passage ও model answer-এ।
- Body 17px, বাংলা line-height 1.7, English 1.55। লাইনের দৈর্ঘ্য সর্বোচ্চ ৭২ অক্ষর।

### Layout
- Home মানে **Today**। প্রথমেই আজকের কাজ, পরিসংখ্যান নয়।
- বাম পাশে menu, ভাগ করা: দিন (Today, Plan), Skills (Listening, Reading, Writing, Speaking, Grammar, Words), Tests (Mock Test, All tests, Mistakes), Study, You, Help, App। Phone-এ নিচে পাঁচটা tab: Today, Skills, Words, Mock, More।
- **ফিরুন (Back):** phone ও tablet-এ ওপরে সবসময় একটা button, কারণ home screen থেকে খোলা app-এ browser-এর bar থাকে না। যে পাতা থেকে এসেছেন সেখানেই নেয়, যেখানে ছিলেন সেই জায়গায়। শেষ হওয়া test, দ্বিতীয় চেষ্টা আর mock-এর শুরুর পাতা বাদ দিয়ে যায়, যাতে কিছু ভুলে দুবার শুরু না হয়। আগে কিছু খোলা না থাকলে এক ধাপ ওপরের পাতায়। Test চলার সময় এর বদলে **Exit**।
- Phone আগে: 320 pixel থেকে সব পাতা পাশে না সরিয়ে দেখা যায়, আঙুলের জন্য প্রশ্নের নম্বর 44 pixel, test-এ নম্বরের সারি আর Submit আলাদা লাইনে।
- Today-র প্রতিটা কাজে সরাসরি link: lesson, শব্দ, review বা drill। একটা শেষ হলে বোতাম পরেরটায় নিয়ে যায়।
- সব কিছু বাম দিকে align। একই মাপের card-এর সারি নয়; কাজগুলো একটা তালিকা, যার উচ্চতা সময়ের অনুপাতে।

```
+-----------+-----------------------------------+------------------+
| Today     | Friday 22 January                 | Listening        |
| Lessons   | Day 22                            | Band Rail        |
| Words  40 | Transport and cities              | Reading          |
| Tests     |                                   | Band Rail        |
| Plan      | 20 Review    Open your review     |                  |
| Mistakes 3| 30 Grammar   Open the lesson  [v] | Days finished 21 |
| Practice  | 60 Listening How it works     [ ] | Words to review  |
| Progress  | 40 Reading   Open the drills  [ ] | Mistakes to redo |
| ...       | 20 New words Learn the words  [ ] | Mock 1 in 6 days |
+-----------+-----------------------------------+------------------+
```

### Motion ও ভাষা
- একটাই বড় animation: result এলে Band Rail-এর চিহ্ন আগের জায়গা থেকে নতুন জায়গায় সরবে। `prefers-reduced-motion` মানা হবে।
- Mock-এ কোনো animation নেই।
- বোতামে ঠিক কাজের নাম: "Start grammar", "Submit test", "Save word"।
- Error বলবে কী হলো ও কী করতে হবে: "AI-এর আজকের limit শেষ। Essay save আছে, কাল আবার Score চাপুন।"

---

## 14. Technical

### 14.1 Stack

| কাজ | পছন্দ | বিকল্প |
|---|---|---|
| Framework | Next.js 16, TypeScript, Turbopack | |
| Runtime | Node 26 বা 24 | |
| Style | Tailwind CSS | |
| Database | Neon Postgres + Drizzle ORM | Supabase |
| Listening-এর audio file | Repo-র `public/audio/`, login ছাড়া খোলে না | Vercel Blob, file অনেক হলে |
| Speaking-এর recording | Neon-এর `recordings` table, যাতে আর কোনো service না লাগে | Vercel Blob, জায়গা ফুরালে |
| Login | নিজস্ব: scrypt hash + signed cookie | Better Auth (2FA চাইলে) |
| Live করা | Production build-এর শুরুতে database নিজে আপডেট হয় (`scripts/prepare.ts`), preview build database ছোঁয় না | নিজের PC থেকে `db:migrate` ও `db:seed` |
| প্রথমবার setup | Setting না থাকলে login page-ই email ও password থেকে Vercel-এ বসানোর লাইন বানায়, কিছু জমা রাখে না | `npm run admin:hash` |
| AI score ও chat | Score: `gemini-4-hydrogen`, `gemini-3.8-flash`, `gemini-3.6-flash`, `gemini-3.5-flash-lite`। Chat: একই চারটা, `gemini-3.5-flash-lite` সবার আগে | Groq `openai/gpt-oss-120b`, তারপর `openrouter/free` |
| Speech-to-text | Gemini audio input | Groq `whisper-large-v3` |
| Listening audio | Kokoro, নিজের PC-তে একবার তৈরি | `gemini-3.8-flash-tts` |
| Reminder | Web Push, `web-push` library, `public/sw.js`; সময় মাপে Vercel Schedules (`vercel.json`) [50] | Calendar file (.ics) |
| Test | Vitest, Playwright | |

**Neon কেন:** Supabase free এক সপ্তাহ ব্যবহার না হলে project pause করে [22]; Neon নিজে ঘুমায়, নিজে জাগে [23]।

### 14.2 Free limit (1 January 2027-এ দেখা)

| Service | Limit | App-এর জন্য |
|---|---|---|
| Vercel Hobby [24] | 100 GB transfer, 1M function call, 4 CPU-hour / মাস, function সর্বোচ্চ 300 s | একজনের জন্য যথেষ্ট |
| Vercel function [24] | Request সর্বোচ্চ 4.5 MB, সময় সর্বোচ্চ 300 s | প্রতিটা উত্তরের recording আলাদা পাঠানো হয়, score-এর কাজ 300 s-এর ভেতরে থামে |
| Vercel Schedules [51] | Hobby-তে মাসে 5,000 বার, ১৫ মিনিটে একবারের বেশি নয়, ১৫ মিনিট পর্যন্ত দেরি। এখন beta | দিনে ১৮ বার, মাসে প্রায় 560 |
| Neon Free [23] | Project প্রতি 1 GB, মাসে 100 CU-hour | যথেষ্ট, background polling করা যাবে না। Reminder দেখতে দিনে ১৮ বার জাগলে মাসে প্রায় 11 CU-hour। একটা পূর্ণ Speaking-এ প্রায় 3 MB লাগার হিসাব (32 kbps); Speaking পাতা থেকে পুরোনো sound মোছা যায়, লেখা ও score থাকে |
| Gemini [26] | চারটা model-ই free plan-এ আছে। Request limit প্রকাশিত নয় | নিজের AI Studio account-এ দেখতে হবে। বাংলাদেশ Gemini API-র দেশের তালিকায় আছে, বয়স ১৮+ হতে হয় [43] |
| Groq [27] | `gpt-oss-120b` ও `whisper-large-v3`: মিনিটে 10, দিনে 100 request; লেখায় মিনিটে 8K token | Fallback |
| OpenRouter [28] | মিনিটে 20, দিনে 50 request | শেষ ভরসা |

**শর্ত:**
- Vercel Hobby শুধু ব্যক্তিগত বা অ-বাণিজ্যিক কাজে [29]। App বিক্রি করলে বা ব্যবসায় লাগালে paid plan লাগবে।
- Vercel-এ limit পার হলে bill আসে না, তবে feature সাধারণত ৩০ দিন আটকে থাকে [24]।
- Gemini free-তে পাঠানো লেখা Google তাদের product উন্নত করতে ব্যবহার করে [26]। তাই essay বা speaking-এ ব্যক্তিগত গোপন তথ্য দেওয়া যাবে না।
- Vercel Hobby-র content AI training-এ ব্যবহার হতে পারে [29]। Team settings থেকে এটা বন্ধ করে নিতে হবে।
- Groq বাংলাদেশ থেকে চলে কিনা যাচাই করা যায়নি। App শুধু Gemini দিয়েই পুরোটা চলে।
- Model-এর নাম code-এ নয়, `GEMINI_MODEL`, `GROQ_MODEL`, `OPENROUTER_MODEL`-এ বদলানো যায়। কোনো model বন্ধ হলে **AI ও পরিবর্তন** পাতায় সেটা দেখায়।

### 14.3 AI কাজ না করলে
1. **কেউ চুপ থাকলে app বসে থাকে না।** কেউ error দিলে সাথে সাথে পরেরটা। উত্তর না এলে chat-এ ৬, Writing-এ ১৫, নতুন lesson বা test-এ ২০, Speaking-এ ৩০ সেকেন্ড পরে পাশাপাশি আরেকটা। প্রথম ঠিক উত্তরটা নেওয়া হয়, বাকিগুলো থামে।
2. ক্রম: চারটা Gemini model, তারপর Groq, তারপর OpenRouter। "High demand" (503) বললে একটু পরে আবার চাওয়া হয়, chat-এ একবার, বাকিতে দুবার। Audio কেউ শুনতে না পারলে Whisper transcript, তখন Pronunciation score বাদ।
3. চুপ থাকা model এক ঘণ্টা, ব্যস্ত বা সীমা শেষ হওয়া model দশ মিনিট সবার শেষে থাকে।
4. কতটা ভাববে তা বলে দেওয়া হয়: chat-এ low, বাকিতে medium। না বললে `gemini-4-hydrogen` high ধরে নেয়, আর উত্তর আসতে এক মিনিটের বেশি লাগতে পারে।
5. সব ব্যর্থ হলে উত্তর save থাকে, কারণটা দেখায়, সাথে আবার score চাওয়ার বোতাম।
6. কোন model score দিয়েছে তা result-এ লেখা থাকে।
7. Key না বসালেও app চলে: লেখা, বলা, নমুনা উত্তর আর নিজে মেলানোর তালিকা থাকে, শুধু AI-এর score আর chat বন্ধ থাকে।
8. "ব্যস্ত" আর "মানেনি" আলাদা করে বলে। Key ভুল হলে অপেক্ষা করে লাভ নেই, তাই তখন key পরীক্ষা করতে পাঠায়।
9. **Key পরীক্ষা (AI ও পরিবর্তন পাতায়):** প্রতিটা service ও model-কে ছোট একটা প্রশ্ন, আর যারা শোনে তাদের তিন সেকেন্ডের একটা recording পাঠায়। কিছু না চললে কারণ আর করণীয় দুই ভাষায়: key ভুল, জায়গা থেকে চলে না, সীমা শেষ, model নেই, privacy setting, টাকা চাইছে, উত্তর আসেনি।

### 14.4 Database

| Table | মূল column |
|---|---|
| `users` | id, email, settings |
| `modules` | no, title_en, title_bn, exit_en, exit_bn |
| `lessons` | id, day_no, kind, week, module_no, level, title_en, title_bn, tasks (plan-এর ৯০ দিন) |
| `study_lessons` | id (`g-01`, `d01-main`, `m0-01`), kind (`intro`, `grammar`, `skill`, Band 7 থেকে 8-এর `advanced`, chat-এ বানানো `own`), position, day_no, slot, exam (শুধু এক version-এর হলে), title_en, title_bn, minutes, body (নিয়ম, উদাহরণ, প্রশ্ন, উত্তর, নমুনা), edited, user_id, archived_at |
| `practice_results` | id, user_id, kind (`lesson`, `dictation`, `numbers`, `speed`, `collocations`, `slips`, `paraphrase`, `bangla`, `sounds`, `shadowing`, `chart`, `tone`, `typing`, `challenge`, `talk`, আর Phase 8-এর `grammar_check`, `verbs`, `families`, `prove`, `find`, `five`, `same`, `unpack`, `small`, `traps`, `ear`, `laps`, `minute`, `quick`, `describe`), key, score, total, speed, done_on |
| `plan_days` | id, user_id, lesson_id, day_no, date, tasks_done, completed_at |
| `tests` | id, kind (`full`, `weekly`, `short`, `placement`, `drill`, একক task-এর `bank`), position, title_en, title_bn, writing, writing_general, speaking (prompt-এর id), user_id, archived_at |
| `prompts` | id, skill, part, position, form, topic, title_en, title_bn, body (প্রশ্ন, chart, নমুনা উত্তর), audio |
| `test_sections` | id, test_id, position, exam (শুধু এক version-এর হলে), skill, part_no, title, passage (দুই ভাষা), audio, audio_seconds, speakers, script, starts |
| `question_groups` | id, section_id, position, type, instruction, word_limit, title, layout, options |
| `questions` | id, group_id, number, prompt, options, accepted, extra_accepted, evidence, explain (দুই ভাষা) |
| `mock_runs` | id, user_id, test_id, started_at, advice (AI-এর পরামর্শ, দুই ভাষা), advice_for (কোন ফল থেকে বানানো) |
| `attempts` | id, user_id, test_id, paper, mode, exam, parts, prompts, started_at, deadline_at, submitted_at, responses, revision, part_seconds, raw, max, band, run_id (কোন mock-এর), screen (`phone`, `tablet`, `computer`) |
| `answers` | id, attempt_id, question_id, value, correct, reason (`blank`, `spelling`, `plural`, `too_long`, `wrong`), second ও second_right (দ্বিতীয় চেষ্টা), cause (নিজের বলা কারণ) |
| `submissions` | id, user_id, skill, lesson_id, attempt_id, prompt_id, version_of, text, word_count, state, problem, state_at |
| `recordings` | id, user_id, attempt_id, lesson_id, no, part, question, mime, seconds, pauses, size, data (sound), transcript |
| `ai_scores` | id, submission_id, provider, model, rules, criteria, average, offset, feedback (দুই ভাষা), fluency |
| `calibration_essays` | id, user_id, part, question, text, known, given, model, rules |
| `ai_calls` | id, at, purpose, provider, model, status, ms, tokens_in, tokens_out (কোনো লেখা থাকে না) |
| `band_tables` | id, paper, raw_min, raw_max, band |
| `words` | id, user_id (নিজের শব্দ হলে), en, pos, bn, meaning, example, example_bn, goes_with, ipa, day_no বা set_id (plan-এর দিন, বা deck-এর set), audio, clip, source |
| `word_reviews` | id, user_id, word_id, step, due_on, right, wrong, sentence |
| `mistakes` | id, user_id, question_id, exercise_key (lesson-এর প্রশ্ন হলে), skill, last_value, reason, note, right_answer, step, due_on, times_wrong, fixed_at |
| `book_scores` | id, user_id, book, test_no, skill, raw, band, taken_on |
| `chat_messages` | id, user_id, role, content, actions |
| `change_log` | id, user_id, action, label, before, after, undone_at |
| `talks` | id, user_id, prompt_id, theme, part, wanted, answered, turns (প্রশ্ন, উত্তরের লেখা, সেকেন্ড, থামা), feedback, finished_at |
| `push_devices` | id, user_id, endpoint, p256dh, auth, name, lang |
| `notices` | id, user_id, kind (`day`, `week`), day, hour, sent_at |
| `app_keys` | name, value (reminder সই করার key-জোড়া, app নিজে একবার বানায়) |
| `login_attempts` | id, ip_hash, at, ok |

### 14.5 Content-এর format

Test লেখা হয় `content/` folder-এ TypeScript file হিসেবে, তাই ভুল field থাকলে `npm run typecheck` ধরে। `npm run db:seed` সেগুলো database-এ তোলে। একটা প্রশ্ন দেখতে এমন:

```ts
{
  number: 2,
  prompt: "Woodland already knew Morse code before he went to Miami Beach.",
  accepted: ["TRUE"],
  evidence: "the only one he knew was Morse code, which he had learned as a boy in the Scouts",
  explain: t(
    "He learned it as a boy, so he knew it long before 1949.",
    "ছোটবেলায় শিখেছিলেন, অর্থাৎ ১৯৪৯-এর অনেক আগেই জানতেন।",
  ),
}
```

- শূন্যস্থান লেখা হয় `{7}` দিয়ে, সংখ্যাটা প্রশ্নের নম্বর।
- `(the) station` মানে `the` লিখলেও ঠিক, না লিখলেও ঠিক।
- যে test একবার দেওয়া হয়েছে তার প্রশ্ন বদলাতে হলে নতুন `id` দিতে হবে, নইলে পুরোনো ফলের সাথে মিলবে না।
- Phase 5-এর test-গুলো লেখা আরও ছোট নিয়মে, `content/tests/write.ts` দিয়ে: এক লাইনে একটা প্রশ্ন, উত্তর, প্রমাণ আর দুই ভাষার ব্যাখ্যা। নিয়মটা ওই file-এর শুরুতে।

`npm run content:check` যা যা দেখে: প্রতি paper-এ ৪০ প্রশ্ন, নম্বরের ধারাবাহিকতা, Reading-এর শব্দসংখ্যা, প্রমাণ বাক্য লেখায় ঠিক একবার আছে কিনা, `accepted` খালি কিনা ও word limit মানে কিনা, দেওয়া উত্তর আমাদের নিজের marking-এ পাস করে কিনা, `en` ও `bn` দুটোই আছে কিনা, recording আছে কিনা ও script বদলানোর পর নতুন করে বানানো হয়েছে কিনা। অংশ 5.7-এর নকশার বাইরে গেলে সতর্ক করে।

Lesson আর শব্দও `content/`-এ লেখা, ছোট একটা নিয়মে, যাতে এক লাইনে একটা প্রশ্ন বা শব্দ হয়:

```
She ___ tea every day. | drinks / drink / drinking | "She" takes -s. | She-র সাথে -s।
* He don't like tea. | =He doesn't like tea | He takes does. | He-র সাথে does।
family|n|পরিবার|parents, children and relatives|My family lives in a small town.|আমার পরিবার ছোট একটা শহরে থাকে।|a big family
```

`/` দিয়ে option (প্রথমটা ঠিক), `=` দিয়ে লেখা উত্তর, `*` মানে ভুল sentence ঠিক করা। `content:check` দেখে: প্রতিটা lesson-এ ১০টা প্রশ্ন, দুই ভাষা, একটাই ঠিক option, ভুল sentence সত্যিই ভুল ধরা পড়ে কিনা, প্রতি দিনে ২০টা শব্দ, কোনো শব্দ দুবার নেই, উদাহরণে শব্দটা আছে, IPA আর recording আছে।

**Audio:** script থেকে `npm run audio:make` Kokoro দিয়ে MP3 বানায় (mono, 48 kbps) আর প্রতিটা লাইন কখন শুরু তা `content/audio/timings.json`-এ রাখে। তাই ভুল উত্তরের ঠিক জায়গা থেকে audio বাজানো যায়।

### 14.6 Security
- `ADMIN_EMAIL`, `ADMIN_PASSWORD_HASH`, `SESSION_SECRET` environment variable-এ। আসল password কোথাও save হবে না।
- Cookie: HttpOnly, Secure, SameSite=Lax, ৩০ দিন।
- প্রতিটা page, server action ও API route আলাদাভাবে session দেখবে।
- চলমান test-এর page-এ উত্তর, ব্যাখ্যা বা transcript পাঠানো হয় না। জমা দেওয়ার পরই আসে।
- ১৫ মিনিটে ৫ বার ভুল password হলে ১৫ মিনিট বন্ধ।
- API key শুধু server-এ। `.env.local` git-এ যাবে না।
- Login ছাড়া খোলে শুধু login page, `sw.js` আর `/api/reminders/run`। শেষটা কোনো তথ্য দেয় না, শুধু যে reminder-এর সময় হয়েছে সেটা একবার পাঠায়। `CRON_SECRET` বসালে Vercel ছাড়া কেউ ডাকতে পারে না।
- Reminder-এর ঠিকানা শুধু `https` হলে নেওয়া হয়।
- `robots` noindex।

### 14.7 মান
- Lesson page phone-এ 2.5 সেকেন্ডের মধ্যে দেখা যাবে (4G)।
- Listening/Reading score 2 সেকেন্ডের মধ্যে। Writing/Speaking-এর লক্ষ্য 60 সেকেন্ড।
- Keyboard দিয়ে পুরো mock দেওয়া যাবে, focus দেখা যাবে, contrast WCAG AA।
- Chrome, Edge, Safari, Firefox-এর বর্তমান version, 360px থেকে বড় পর্দা। Full Mock-এর জন্য laptop ভালো।

### 14.8 Backup
- **Settings → Save a backup:** এক click-এ সব কিছু এক JSON file-এ: plan, উত্তর, score, essay, ভুল, শব্দের review, chat, setting, নিজের বানানো lesson, test ও শব্দ, আর app-এর content-এ করা বদল।
- থাকে না: Speaking-এর sound (file অনেক বড় হয়ে যেত; কী বলেছিলেন সেই লেখা আর score থাকে), AI ব্যবহারের হিসাব, login-এর তথ্য, আর reminder-এর device (নতুন database-এ আবার চালু করতে হয়)।
- **ফেরানো:** আগে দেখায় file-এ কী আছে। বদলানোর আগে এখনকার অবস্থার একটা copy নামায়। তারপর সব এক সাথে বসে: মাঝে কোনো ভুল হলে কিছুই বদলায় না। নতুন, খালি database-এও ফেরানো যায়, তাই Neon project বদলানো সম্ভব।
- File compress করে পাঠানো হয়, কারণ Vercel-এ request 4.5 MB-র বেশি হতে পারে না।
- শেষ backup-এর ৩০ দিন পর Today পাতায় মনে করায়।


---

## 15. কত content লাগবে

| Content | শুরুতে (Phase 2-4) | পূর্ণ |
|---|---|---|
| Module 0 lesson | 10 | 10 |
| প্রশ্নের ধরনের কৌশল lesson | 16 | 16 |
| Grammar lesson | 72 | 96 |
| Skill lesson | 68 | 144 |
| শব্দ | 1,440 | 3,769 |
| Placement test | 1 | 2 |
| Full Mock, Academic | 4 | 12 |
| GT Reading ও Writing set | 4 | 4 |
| Weekly Test | 9 | 18 |
| Listening practice set | 24 | 60 |
| Reading practice set | 24 | 60 |
| Writing prompt | 48 | 120 |
| Cue card (P3 সহ) | 36 | 100 |

**এখন আছে:**

| Content | আছে | শুরুর লক্ষ্যের হিসাবে |
|---|---|---|
| Module 0, Grammar, শব্দ | ১০টা lesson আর quiz, ৯৬টা, ৩,০৬০টা | পূরণ, শব্দ লক্ষ্যের দ্বিগুণের বেশি |
| Skill lesson | ৭৭টা: সপ্তাহ ১-এর চার skill, সপ্তাহ ২ থেকে ১০-এর প্রতিটা Writing ও Speaking, GT চিঠির ৯টা | পূরণ। সপ্তাহ ১১-১২ মূলত ঘড়ি ধরে লেখা আর বলা, app-এর প্রশ্ন দিয়েই হয় |
| Writing prompt | ৮১টা (Academic T1 ২৬, GT চিঠি ২৪, T2 ৩১) | পূরণ |
| Speaking | ৪০টা cue card (P3 সহ), ৩৮টা P1 topic | পূরণ |
| Full Mock | ৮টা, চার part। ১ থেকে ৪ Academic ও General Training, ৫ থেকে ৮-এর Reading শুধু Academic | পূরণ, লক্ষ্যের দ্বিগুণ |
| Band 7 থেকে 8-এর lesson | ১২টা | পরে যোগ করা |
| Weekly Test | ৯টা, চার skill | পূরণ |
| ছোট mock | Express ১টা, Mini ১টা | |
| Practice set | ৪২টা drill (১৮টা Listening, ২৪টা Reading), Dictation ও Numbers ১৪টা, Speed Reading ১২টা, collocation ১৪৪টা, Paraphrase ৪টা, বাংলা থেকে English ৩টা, ধ্বনির জোড়া ১৪টা, কোনটা টিকল ৪টা, প্রমাণ দিন ৮টা, Shadowing ৬টা, Typing ৬টা, চিঠির practice ৩টা, Idea Bank ১২টা topic | পূরণ: Listening ও Reading মিলিয়ে ৪৮টা set-এর লক্ষ্যে ৫৪টা। চাইলে chat থেকে নিজেও বানানো যায় |
| Placement test | ১টা | পূরণ |

সব মিলিয়ে ৬২টা test ও drill, ১,৪০০টা প্রশ্ন। এর ১৬০টা General Training-এর। বাকি ১,২৪০টা Academic বা দুই version-এরই।

Phase 8-এর ১,৬২০টা শব্দ, ২৪টা grammar lesson আর exercise-গুলোও AI-এর লেখা। Program মিলিয়েছে: শব্দ দুবার নেই, উদাহরণে শব্দটা আছে, প্রতিটা প্রশ্নের উত্তর option-এ আছে, প্রমাণের sentence লেখায় আছে। **কোনটা টিকল?**-র চারটা recording speech-to-text দিয়ে শুনে লেখার সাথে মেলানো হয়েছে। নতুন শব্দগুলোর audio আলাদা করে শোনা হয়নি।

Weekly Test 1 ইচ্ছে করেই আসল পরীক্ষার চেয়ে সহজ আর ছোট (Listening ২০, Reading ১৩ প্রশ্ন), কারণ সেটা প্রথম সপ্তাহের পড়া দেখে।

**তৈরির নিয়ম**
1. AI দিয়ে নতুন খসড়া, অথবা public domain উৎস থেকে। VOA Learning English-এর text ও MP3 public domain, credit দিতে হয়; AP, Reuters ও AFP-র অংশ বাদ [30]।
2. `content:check` চালানো।
3. উত্তর না দেখে আবার সমাধান। January 2027-এ সব Full (Academic ও General Training), Weekly, ছোট ও Placement Test-এর ৮০১টা প্রশ্নে এটা AI দিয়ে করা হয়েছে: ৭৯৬টা মিলেছে, ৫টায় আরেকটা উত্তরও ঠিক মনে হতে পারত। ওই ৫টা, আর পড়ার সময় চোখে পড়া আরও ২টা প্রশ্ন ও ২টা বাক্য, ঠিক করা হয়েছে। Drill-এ এই ধাপ হয়নি। Full Test 5 থেকে 8-এর ৩২০টা প্রশ্নেও একই কাজ হয়েছে: ৩১৯টা মিলেছে, ১টা অস্পষ্ট ছিল। সেটা আর চোখে পড়া আরও ৪টা প্রশ্ন ও ২টা বাক্য ঠিক করা হয়েছে। এগুলোর ১৬টা recording একটা আলাদা speech-to-text দিয়ে শুনে লেখার সাথে মেলানো হয়েছে।
4. মানুষ প্রতিটা উত্তর নিজে সমাধান করে মেলাবে। ৩ নম্বর ধাপ এর বদলি নয়, কারণ যে AI লিখেছে সে-ই মিলিয়েছে। **এখন পর্যন্ত কোনো content-এ মানুষের এই ধাপ হয়নি** (test, lesson, শব্দ), তাই Tests ও Lessons page-এ সেটা লেখা আছে। Check sheet দিয়ে করা যায় (অংশ 11)।
5. বাংলা অনুবাদ review।
6. Publish।

**Audio:** Kokoro-র licence Apache 2.0, American ও British voice আছে [31]। আসল test-এ Australian ও New Zealand accent-ও থাকে [5], যার জন্য পরিষ্কার licence-এর free voice পাওয়া যায়নি। তাই এই accent-এর practice অফিসিয়াল page-এর link দিয়ে হবে।

---

## 16. Build-এর ধাপ

| Phase | কী হবে | শেষ হয়েছে বুঝব যখন |
|---|---|---|
| 1. ভিত্তি (তৈরি) | Project, login, database, design system, Today page, Vercel deploy | Live link-এ login হয়, ভুল password আটকায় |
| 2. Test engine (তৈরি) | সব প্রশ্নের ধরন, mock-এর পর্দা, Listening/Reading score, Placement, Error Log | একটা পূর্ণ Listening ও Reading test দিয়ে সাথে সাথে সঠিক band পাওয়া যায় |
| 3. শেখার অংশ (তৈরি) | Module 0, 72 grammar lesson, ১,৪৪০ শব্দ ও review, সপ্তাহ ১-এর skill lesson, Weekly Test 1, ছোট practice | Module 0 থেকে Day 7 একটানা করা যায় |
| 4. AI (তৈরি) | Writing ও Speaking score, calibration, chat box, সপ্তাহ ২ থেকে ১০-এর Writing ও Speaking lesson, Weekly Test 2, 3, 5, 6, 7, Full Mock 1-এর চার part, ১১টা নতুন section | চার part-এর Full Mock-এর overall band আসে, chat-এর বদল Undo করা যায় |
| 5. পূর্ণতা (তৈরি) | বাকি ৫টা section, Content Manager, GT mode, Express ও Mini mock, home screen install, backup, সপ্তাহ ৯-১১-এর Listening ও Reading, Full Mock 2, 3, 4 | তখনকার ৩০টা section চালু, backup থেকে data ফেরে, চারটা Full Mock দেওয়া যায় |
| 6. মজবুত করা (তৈরি) | ২৪টা নতুন Listening ও Reading drill, AI key পরীক্ষা, শিক্ষকের যাচাইয়ের sheet, test-গুলো নতুন করে মেলানো | প্রতিটা প্রশ্নের ধরনে অন্তত দুটো drill, ভুল key-র কারণ app নিজে বলে, যেকোনো test কাগজে যাচাই করানো যায় |
| 7. চর্চা ধরে রাখা (তৈরি) | Examiner-এর সাথে কথা, reminder, সাপ্তাহিক রিপোর্ট, Band 7 থেকে 8-এর ১২টা lesson, Full Test 5, 6, 7, 8 | AI উত্তর থেকে পরের প্রশ্ন করে, phone-এ সময়মতো message আসে, রিপোর্ট বলে দেয় এবার কী করবেন, আটটা Full Mock দেওয়া যায় |
| 8. Band 8-এর জন্য (তৈরি) | Reading, Listening ও Grammar-এর নিজের পাতা, Speaking-এর নিয়ম ও exercise, Mock Test পাতা ও এক পাতার report, ১,৬২০টা নতুন শব্দ, ২৪টা grammar lesson, নতুন theme, phone-এর menu | চার skill-এর প্রতিটায় "এখন কোথায়, কী করব" দেখা যায়, পুরো mock এক টানে দিয়ে সাথে সাথে score আর তিনটা পরামর্শ আসে, সব পাতা 320 pixel-এ ঠিক থাকে |

Vercel-এর সাথে repo জোড়া, তাই `main`-এ merge হলেই database আপডেট হয়ে নতুন version live হয়। কোনো command চালাতে হয় না।

**এরপর যা করা ভালো, এই ক্রমে:**
1. একটা Speaking interview score করানো আর একবার **Examiner-এর সাথে কথা** বলা (আসল key দিয়ে এ দুটো এখনও চালিয়ে দেখা হয়নি), তারপর Calibration।
2. Check sheet দিয়ে একজন শিক্ষক বা ভালো English জানা কারও কাছে অন্তত প্রথম কয়েকটা Weekly Test আর Full Test 1 মিলিয়ে নেওয়া।
3. পড়া শুরু করা। কোথায় আটকাচ্ছেন সেটাই বলে দেবে এরপর কী বানানো দরকার।

---

## 17. ঝুঁকি

| ঝুঁকি | ব্যবস্থা |
|---|---|
| Gemini-র free limit কমে বা বন্ধ হয় | Model-এর নাম env-এ, দুটো fallback, লেখা save থাকে, পরে আবার score চাওয়া যায় |
| AI ভুল band দেয় | Range, calibration, AI estimate label |
| AI-এর লেখা প্রশ্নে ভুল উত্তর | `content:check`, app-এ পরিষ্কার লেখা যে শিক্ষক এখনও দেখেননি, "আমার উত্তরও ঠিক" বোতাম, তারপর মানুষের review |
| Content বানাতে বেশি কাজ | Phase ধরে, আগে 4 mock। এখন ছোট নিয়মে লেখা যায় (`write.ts`) |
| Copyright | শুধু নতুন বা licence-পরিষ্কার content, Credits page |
| Reminder আসে না বা দেরি করে | পরীক্ষার বোতাম, পরের ঘণ্টায় আবার চেষ্টা, calendar file। Vercel Schedules beta থেকে বদলালে `vercel.json`-এ এক জায়গায় বদল |
| Data হারানো | মাসিক backup, মনে করিয়ে দেওয়া, আর ফেরানো পরীক্ষা করা |
| পরীক্ষার fee, নিয়ম বা কাগজপত্র বদলায় | Exam Day Guide-এ কবে দেখা হয়েছে তা লেখা, আর প্রতিটা অংশে অফিসিয়াল link |

---

## 18. যা এখনও ঠিক করতে হবে

| প্রশ্ন | ধরে নেওয়া উত্তর |
|---|---|
| Academic নাকি General Training? | Academic। Settings থেকে যেকোনো সময় বদলানো যায় |
| দিনে কত সময়? | ৩ ঘণ্টা |
| পরীক্ষার তারিখ | খালি, পরে Setting-এ |
| ভবিষ্যতে student account? | না, তবে database প্রস্তুত |

---

## 19. উৎস

1. IELTS copyright and trade mark statement: https://ielts.org/legal/ielts-copyright-and-trade-mark-statement
2. Cambridge, IELTS 21 Academic: https://shop.cambridge.org/english/product/2700255600
3. Kang et al. 2021: https://ielts.org/cdn/Research/investigation-of-relationships-between-learner-background-linguistic-progression-and-score-gain-kang-et-al-2021.pdf
4. General Training test: https://ielts.org/take-a-test/test-types/ielts-general-training-test
5. Listening format: https://ielts.org/take-a-test/test-types/ielts-academic-test/ielts-academic-format-listening
6. IDP Bangladesh, Listening on computer: https://ielts.idp.com/bangladesh/about/which-test-do-i-take/ielts-on-computer/listening-preparation
7. Academic Reading format: https://ielts.org/take-a-test/test-types/ielts-academic-test/ielts-academic-format-reading
8. British Council, Writing: https://takeielts.britishcouncil.org/tips-writing-test
9. IDP, Speaking: https://ielts.com.au/prepare/article-free-speaking-practice-questions
10. Speech recognition support: https://caniuse.com/speech-recognition
11. NGSL word lists: https://www.newgeneralservicelist.com/word-lists
12. Spaced practice meta-analysis: https://ir.lib.uwo.ca/etd/8600/
13. One Skill Retake: https://takeielts.britishcouncil.org/take-ielts/prepare/one-skill-retake
14. IDP, computer test features: https://ielts.idp.com/mauritius/about/news-and-articles/article-how-to-use-ielts-on-computer-features-to-your-advantage
15. IDP Oman, computer test: https://ielts.idp.com/oman/about/which-test-do-i-take/computer-delivered-ielts
16. British Council, computer test: https://takeielts.britishcouncil.org/blog/ielts-on-computer-changes-updates
17. IELTS scoring in detail: https://ielts.org/take-a-test/preparation-resources/understanding-your-score/ielts-scoring-in-detail
18. Magoosh score calculator: https://magoosh.com/ielts/ielts-score-calculator
19. IDP Thailand, Reading scores: https://ielts.idp.com/thailand/results/scores/reading
20. AI essay scoring synthesis: https://www.arxiv.org/pdf/2512.14561
21. AI essay scoring bias test: https://arxiv.org/html/2604.00259
22. Supabase pricing: https://supabase.com/pricing
23. Neon pricing: https://neon.com/pricing
24. Vercel Hobby: https://vercel.com/docs/plans/hobby
25. Vercel Blob: https://vercel.com/docs/vercel-blob/usage-and-pricing
26. Gemini pricing: https://aistudio.google.com/docs/pricing
27. Groq limits: https://console.groq.com/docs/rate-limits
28. OpenRouter FAQ: https://openrouter.ai/docs/faq
29. Vercel terms: https://vercel.com/legal/terms
30. VOA Learning English terms: https://learningenglish.voanews.com/p/6861.html
31. Kokoro-82M: https://huggingface.co/hexgrad/Kokoro-82M
32. IELTS Writing band descriptors: https://ielts.org/cdn/ielts-downloadable-assets/ielts-guidance-and-support/ielts-guides/ielts-writing-band-descriptors.pdf
33. IELTS Speaking band descriptors: https://ielts.org/cdn/ielts-downloadable-assets/ielts-guidance-and-support/ielts-guides/ielts-speaking-band-descriptors.pdf
34. Engnovate: https://engnovate.com/
35. IELTS Online Tests: https://ieltsonlinetests.com/
36. Magoosh IELTS: https://ielts.magoosh.com/
37. IELTS Liz, how to prepare: https://ieltsliz.com/how-to-prepare-for-ielts-essential-steps/
38. British Council, prepare: https://takeielts.britishcouncil.org/prepare
39. TestGlider study center: https://www.testglider.com/ielts/en/study-center
40. LingoLeap, TestGlider-এর সাথে তুলনা (প্রতিদ্বন্দ্বীর লেখা): https://lingoleap.ai/vs/testglider-ielts
41. Cambridge IELTS Academic 11-19, শুধু কাঠামোর বিশ্লেষণ (নিয়মের অংশ: Book 11, পৃষ্ঠা 8)
42. IDP, new to IELTS: https://ielts.idp.com/bangladesh/prepare/new-to-ielts
43. Gemini API, available regions: https://ai.google.dev/available_regions
44. General Training Writing format: https://ielts.org/take-a-test/test-types/ielts-general-training-test/ielts-general-training-format-writing
45. IDP Bangladesh, test day on computer: https://ielts.idp.com/bangladesh/about/news-and-articles/article-exam-day-guide-for-ielts-on-computer
46. IDP Bangladesh, exam fee: https://ielts.idp.com/bangladesh/about/ielts-exam-fee
47. British Council, test day advice: https://takeielts.britishcouncil.org/what-is-ielts/test-day-advice
48. IDP Bangladesh, results: https://www.idp.com/bangladesh/ielts/test-result/
49. Dhaka Tribune, One Skill Retake in Bangladesh: https://www.dhakatribune.com/bangladesh/326390/british-council-ielts-launches-one-skill-retake-in
50. WebKit, Web Push for Home Screen web apps (iOS 16.4): https://webkit.org/blog/13878/web-push-for-web-apps-on-ios-and-ipados/
51. Vercel Schedules, limits (December 2026-এর পাতা): https://vercel.com/docs/schedules/limits
52. IDP, Listening score table: https://ielts.idp.com/vietnam/results/scores/listening/en-gb

এই app IELTS, British Council, IDP বা Cambridge-এর সাথে যুক্ত নয় এবং তাদের অনুমোদিত নয়।
