# Dhap 90 (ধাপ ৯০)

৯০ দিনের IELTS প্রস্তুতির personal web app। IELTS কী তা না জানলেও শুরু করা যায়। শূন্য থেকে advanced, English ও বাংলা দুই ভাষায়, এক জন Admin-এর জন্য, free hosting-এ।

**Live: https://dhap-90.vercel.app** (শুধু Admin login করতে পারেন)

পূর্ণ পরিকল্পনা [PRD.md](./PRD.md)-তে।

## এখন কী চলে

| Phase | কাজ | অবস্থা |
|---|---|---|
| 1 | Login, database, ৯০ দিনের plan, Today, Plan ও Settings page | তৈরি |
| 2 | Test engine, Listening ও Reading score, placement test, Error Log, Progress, band tool | তৈরি |
| 3 | Module 0, ৭২টা grammar lesson, ১,৪৪০টা শব্দ, প্রথম সপ্তাহের lesson, ছোট practice | তৈরি |
| 4 | Writing ও Speaking-এর AI score, chat box, সপ্তাহ ২ থেকে ১০-এর Writing ও Speaking lesson, ১১টা নতুন section | তৈরি |
| 5 | General Training, backup, Content Manager, home screen, বাকি ৫টা section, Full Test 2, 3, 4, Weekly Test 9, 10, 11, ছোট mock | তৈরি |
| 6 | আরও ২৪টা Listening ও Reading drill, AI key পরীক্ষার বোতাম, শিক্ষকের যাচাইয়ের sheet, প্রশ্নগুলো নতুন করে মেলানো | তৈরি |
| 7 | AI-এর সাথে কথা বলে Speaking অনুশীলন, phone-এ reminder, সাপ্তাহিক রিপোর্ট, Band 7 থেকে 8-এর ১২টা lesson, Full Test 5, 6, 7, 8 | তৈরি |
| 8 | Reading, Listening, Grammar আর Mock Test-এর নিজের section, Speaking-এর exercise, শব্দ ৩,০৬০টা, নতুন theme, phone-এর জন্য নতুন menu | তৈরি |

এখন app-এ যা করা যায়:

- **Today, Plan:** আজ কী পড়বেন, প্রতিটা কাজের lesson বা practice-এ সরাসরি link, দিন বাদ গেলে plan পিছিয়ে নেওয়া
- **Lessons:** IELTS কী তা নিয়ে ১০টা ছোট lesson আর একটা quiz, শূন্য থেকে advanced ৭২টা grammar lesson (আরও ২৪টা Grammar section-এ), প্রথম সপ্তাহের চার skill, সপ্তাহ ১০ পর্যন্ত প্রতিটা Writing ও Speaking-এর lesson, আর General Training-এর চিঠির ৯টা lesson। এর বাইরে **Band 7 থেকে 8**-এর ১২টা lesson, প্রতি skill-এ তিনটা। প্রতিটায় নিয়ম, উদাহরণ, প্রশ্ন, সাথে সাথে ব্যাখ্যা, আর নিজে লেখা বা বলার কাজ
- **Words:** ৩,০৬০টা শব্দ, বাংলা অর্থ, উচ্চারণ আর audio সহ। ১,৪৪০টা plan-এ, দিনে ২০টা করে। আরও ১,৬২০টা বিষয় ধরে ২৭টা deck-এ। ১, ৩, ৭, ১৪, ৩০ ও ৬০ দিন পর আবার আসে। জানা শব্দ আগে যাচাই করে বাদ দেওয়া যায়। নিজের শব্দ যোগ, CSV import ও export
- **Word Radio:** হাত না লাগিয়ে শব্দ শোনা: শব্দ, একটু সময়, অর্থ, আবার শব্দ
- **Reading:** ১২টা নিয়ম, band ধরে কী করবেন, আর সাতটা exercise: প্রমাণ দিন, খুঁজে বের করুন, পাঁচবার পড়া, একই অর্থ, লম্বা sentence, দ্রুত পড়া, প্রশ্নের ধরন
- **Listening:** ১০টা নিয়ম, band ধরে কী করবেন, আর exercise: কোনটা টিকল (উত্তর বদলানোর ফাঁদ), ছোট শব্দ, আপনার হারানো মুহূর্ত (নিজের ভুলগুলোর ঠিক ওই সেকেন্ড), dictation
- **Grammar:** ৯৬টা lesson A1 থেকে C2 পর্যন্ত ছয় level-এ, ১০ মিনিটের level check, ১০টা বড় ভুল, irregular verb, word family, আর সব tense, preposition ও linker-এর table
- **Mock Test:** আসল পরীক্ষার মতো Listening, Reading, Writing একটানা, তারপর Speaking। প্রতিটার score সঙ্গে সঙ্গে। শেষে এক পাতার report: নম্বর কোথায় গেল, কোন ধরন দুর্বল, আর AI শিক্ষক বলে আগে কোন তিনটা জিনিস ঠিক করবেন, কোথায়, কতদিন। AI না চললেও তালিকাটা আসে, গুনে বানানো
- **দ্বিতীয় চেষ্টা:** উত্তর দেখার আগে হারানো প্রশ্নগুলো ঘড়ি ছাড়া আবার। তখন বোঝা যায় কোন নম্বর সময়ের জন্য গেছে, কোনটা শেখা বাকি
- **Review:** আজ যেসব শব্দ, ভুল আর দুর্বল lesson আবার দেখা দরকার
- **Practice:** Dictation, বানান ও সংখ্যা, দ্রুত পড়া, collocation, বাংলাভাষীদের সাধারণ ভুল; আর ১৬ ধরনের প্রশ্নের কৌশল ও ৪২টা drill, প্রতিটা ধরনের অন্তত দুটো
- **Writing:** ৮১টা প্রশ্ন (chart, table, map, process, চিঠি আর essay)। ঘড়ি ধরে লিখুন, জমা দিলে AI চারটা দিকে আলাদা band দেয়, ভুলগুলো লেখার ভেতরে দেখায়, English ও বাংলায় বোঝায়। তারপর নতুন করে লিখে দুই version পাশাপাশি
- **Speaking exercise:** ২০টা নিয়ম, আর তিন চক্কর (একই বিষয় তিনবার, প্রতিবার কম সময়ে), ঝটপট উত্তর, না থেমে এক মিনিট, শব্দটা না বলে বোঝানো। থামা, চুপ থাকা আর কণ্ঠ কত সময় ছিল app গুনে দেখায়। Recording কোথাও যায় না
- **Speaking:** computer-এর examiner প্রশ্ন শোনায়, আপনি উত্তর দেন, ঠিক আসল পরীক্ষার তিন part-এ। কী বলেছেন তার লেখা, চার দিকের band, কোথায় থেমেছেন, আর একই উত্তর আরও ভালোভাবে। ৪০টা cue card আর ৩৮টা Part 1 topic
- **Examiner-এর সাথে কথা:** একটা বিষয় বাছুন। AI প্রশ্ন করে, আপনার উত্তর শোনে, আর আপনি যা বললেন তা নিয়েই পরের প্রশ্ন করে। মাঝে ভুল ধরে না; শেষে সংশোধন, আরও ঠিকঠাক শব্দ, আর আপনার উত্তরই এক band ওপরে। Microphone না থাকলে লিখেও উত্তর দেওয়া যায়। Recording রাখা হয় না, এতে band-ও নেই
- **Tests:** ৩০ প্রশ্নের Placement Test, চার part-এর ৮টা Full Test (১ থেকে ৪ plan-এ আসে, ৫ থেকে ৮ বাড়তি), ৯টা Weekly Test, আর ব্যস্ত দিনের জন্য ২৫ ও ৫০ মিনিটের দুটো ছোট test। আসল পরীক্ষার মতো সময় চলে, audio একবার বাজে। Listening ও Reading-এর score জমা দিলেই, আর চার part শেষ হলে overall band
- **Chat:** যেকোনো পাতা থেকে বাংলা, English বা Banglish-এ বলুন: শব্দ যোগ, দিন বদল, নতুন lesson বা test বানানো, theme বা লক্ষ্য বদলানো। প্রতিটা বদল **Undo** করা যায়। প্রশ্নের পাশে **Explain this** চাপলে বুঝিয়ে দেয়
- **Academic বা General Training:** **Settings**-এ বেছে নিন, যেকোনো সময় বদলানো যায়। General Training-এ Full Test 1 থেকে 4-এর Reading, সব Full Test-এর Writing Task 1 (চিঠি), চিঠির lesson আর band-এর হিসাব সেই মতো হয়
- **আরও practice:** Paraphrase, Bangla to English Writer, Pronunciation (১৪ জোড়া ধ্বনি, চার কণ্ঠে), Shadowing, Chart Lab, Letter Lab, Idea Bank, Model Answers, Typing Trainer
- **Daily Challenge:** দিনে ৫টা প্রশ্ন, প্রায় ৫ মিনিট। গোনা হয় সপ্তাহে কত দিন, তাই এক দিন বাদ গেলে সব শূন্য হয় না
- **Exam day, Free resources:** Bangladesh-এ booking থেকে ফল পর্যন্ত কী করবেন, টিক দেওয়ার তালিকা সহ; আর অফিসিয়াল practice page-এর link
- **Content:** app-এ কী আছে, নিজে কী বানিয়েছেন, কী বদলেছেন। সরিয়ে রাখা, ফেরানো আর আগের মতো করা যায়। প্রতিটা test ও drill-এর একটা sheet, print বা PDF করে শিক্ষককে দেওয়ার জন্য
- **Backup:** সব কিছু এক file-এ নামানো আর ফেরানো
- **AI ও পরিবর্তন:** এক চাপে সব key পরীক্ষা, কোন AI কতটা ব্যবহার হয়েছে, chat-এ কী কী বদলেছে, আর জানা band-এর essay দিয়ে AI-কে মেপে দেখা (Calibration)
- **Result:** প্রতিটা উত্তরের ব্যাখ্যা English ও বাংলায়, passage বা audio-র ঠিক জায়গাটা, কোন ধরনের প্রশ্নে দুর্বল, এরপর কী করবেন। যেকোনো শব্দ বেছে নিলে তার অর্থ
- **Mistakes:** lesson, drill ও test-এর প্রতিটা ভুল ২, ৭ ও ২১ দিন পর আবার আসে
- **Progress, Bands and target, Book scores:** band-এর হিসাব, লক্ষ্যের হিসাব, নিজের বইয়ের test-এর score
- **সাপ্তাহিক রিপোর্ট:** শেষ সাত দিনে কী করেছেন, আগের সপ্তাহের সাথে তুলনা, কোন ধরনের প্রশ্নে নম্বর গেছে, আর এবার কী করবেন। আগের সপ্তাহগুলোও দেখা যায়, print বা PDF করা যায়
- **Reminder:** phone বা computer-এ দিনে এক বা দুবার, আপনার বাছা সময়ে। আজ কী বাকি সেটা লেখা থাকে, কাজ শেষ হলে আসে না

যা জেনে রাখা দরকার:

- Phone-এ সবকিছু চলে, 320 pixel চওড়া পর্দা পর্যন্ত মাপা। তবে আসল পরীক্ষা computer-এ, তাই শেষ দুটো mock laptop-এ দিন। Mock কোথায় দিয়েছেন report-এ লেখা থাকে।
- Band-এর হিসাব এখন IDP-র প্রকাশ করা সীমা মেনে চলে। এতে আগের কিছু ফল আধা band বদলাতে পারে।
- কণ্ঠগুলো British আর American। Australia ও New Zealand-এর কণ্ঠ শোনার জায়গা **Free resources**-এ আছে।
- Full Test 5 থেকে 8-এর Reading শুধু Academic। General Training বাছলে চিঠিটা পাবেন, Reading Academic-ই থাকবে।
- **Examiner-এর সাথে কথা**-য় প্রশ্ন শোনায় আপনার device-এর নিজের কণ্ঠ। কোনো device-এ English কণ্ঠ না থাকলে প্রশ্নটা লেখা দেখায়।

**AI-এর score এখনও মেপে দেখা হয়নি।** 2 January 2027-এ আসল key দিয়ে প্রথম চালানোর সময় `gemini-4-hydrogen` উত্তর দেয়নি আর `gemini-3.8-flash` ব্যস্ত ছিল। তাই app এখন চারটা model ব্যবহার করে, আর কেউ আটকালে সাথে সাথে অন্যটাকে জিজ্ঞেস করে। এই নিয়মটা পরীক্ষা হয়েছে একটা নকল AI server দিয়ে, যা আটকে থাকা, ব্যস্ত থাকা আর ভুল উত্তর অভিনয় করে। AI কত ভালো বিচার করে তা জানতে একটা essay score করান, তারপর **AI ও পরিবর্তন → Calibration**।

**Lesson, শব্দ আর প্রশ্ন AI দিয়ে লেখা।** Program দিয়ে মেলানো হয়েছে। সব Full, Weekly, ছোট ও Placement Test-এর ১,১২১টা প্রশ্ন AI উত্তর না দেখে আবার সমাধান করেছে: ১,১১৫টা মিলেছে, বাকি ৬টার কথা অস্পষ্ট ছিল, সেগুলো ঠিক করা হয়েছে। কিন্তু যে AI লিখেছে সে-ই মিলিয়েছে, **কোনো শিক্ষক এখনও দেখেননি**। কণ্ঠগুলো computer-এর।

### শিক্ষক দিয়ে মিলিয়ে নেওয়া

1. **Content → উত্তর মিলিয়ে দেখা** থেকে একটা test খুলুন, **Print করুন, বা PDF রাখুন** চাপুন।
2. Sheet-টা শিক্ষককে দিন। আগে লেখা আর প্রশ্ন, উত্তর শেষে আলাদা পাতায়, তাই app-এ তাঁর account লাগে না।
3. কোনো উত্তর ভুল হলে chat-এ বলে ঠিক করুন, তারপর sheet-এর নিচে তাঁর নাম লিখে **মেলানো হয়েছে** চাপুন। পরে প্রশ্ন বদলালে app নিজে থেকে জানায় যে আবার মেলাতে হবে।

## এক নজরে

- **৬টা module, Basic থেকে Advanced:** Module 0-তে IELTS-এর পরিচয়, Module 5-এ পরীক্ষার প্রস্তুতি
- **৯০ দিনের plan:** ৭২টা lesson, ১২টা সাপ্তাহিক test (এর ৩টা Full Mock), শেষে final mock
- **চার skill:** Listening, Reading, Writing, Speaking
- **১৬টা প্রশ্নের ধরনের কৌশল:** কীভাবে করবেন, কোথায় ফাঁদ
- **Mock Test:** ৮টা পূর্ণ test, চার part একসাথে বা আলাদা, সাথে 25 ও 50 মিনিটের ছোট mock। গঠন ঠিক হয়েছে Cambridge 11-19-এর ৩৬টা test মেপে
- **Score:** Listening ও Reading সাথে সাথে, Writing ও Speaking AI estimate হিসেবে
- **Grammar:** A1 থেকে C2, ৯৬টা lesson
- **Vocabulary:** ৩,০৬০টা শব্দ, English-বাংলা, নিয়মিত review সহ
- **Chat Box:** lesson, শব্দ, plan, test ও setting বদলানো, Undo সহ
- **আরও ৪৭টা section:** Error Log, Dictation, Shadowing, Bangla to English Writer, Readiness Meter, Book Score Log, Examiner-এর সাথে কথা, সাপ্তাহিক রিপোর্ট ইত্যাদি

## কোন পথে এগোবেন

| Module | কখন | কাজ |
|---|---|---|
| 0. IELTS চেনা | Day 1-এর আগে | পরীক্ষার পরিচয়, placement test |
| 1. ভিত্তি | সপ্তাহ 1-2 | ছোট শুদ্ধ sentence, সহজ শোনা |
| 2. সেতু | সপ্তাহ 3-4 | Essay-র গঠন, ২ মিনিট talk |
| 3. IELTS মূল অংশ | সপ্তাহ 5-8 | সব প্রশ্নের ধরন |
| 4. Advanced | সপ্তাহ 9-11 | গতি ও সূক্ষ্মতা |
| 5. পরীক্ষার প্রস্তুতি | সপ্তাহ 12, Day 85-90 | দুর্বলতা ঠিক করা, final mock |

৯০ দিনে Band 8 নিশ্চিত নয়। কোনো module-এ বেশি সময় লাগলে সেটা আবার করাই ভালো।

## Stack

| কাজ | ব্যবহার |
|---|---|
| App | Next.js 16, TypeScript, Tailwind CSS |
| Database | Neon Postgres, Drizzle ORM |
| Login | নিজস্ব: scrypt hash আর signed cookie |
| Hosting | Vercel Hobby |
| Listening ও শব্দের audio | Kokoro TTS দিয়ে একবার বানানো MP3, repo-র ভেতরে |
| উচ্চারণের চিহ্ন (IPA) | eSpeak NG দিয়ে একবার বানানো |
| AI score ও chat | চারটা free Gemini model, ব্যস্ত থাকলে Groq, তারপর OpenRouter |
| নিজের speaking recording | Neon database-এ, অন্য কোনো service লাগে না |
| Reminder | Browser-এর নিজের push service (Web Push), ঘণ্টা মাপে Vercel Schedules |

## যা লাগবে

- Node.js 22 বা নতুন
- Git
- Free account: [Vercel](https://vercel.com), [Neon](https://neon.com) আর AI-এর জন্য [Google AI Studio](https://aistudio.google.com)

## নিজের PC-তে চালানো

**1. Code নামান**

```bash
git clone https://github.com/MdBellalHosen/Dhap-90.git
cd Dhap-90
npm install
```

**2. Environment file বানান**

```bash
cp .env.example .env.local
```

Windows Command Prompt-এ `cp`-এর বদলে `copy`।

**3. Admin password-এর hash বানান**

```bash
npm run admin:hash
```

Password দুবার চাইবে (লেখার সময় দেখা যাবে না), তারপর `scrypt:` দিয়ে শুরু একটা লাইন দেবে। পুরো লাইনটা `.env.local`-এর `ADMIN_PASSWORD_HASH=`-এর পরে বসান। আসল password কোথাও লিখবেন না।

**4. Session secret বানান**

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

**5. `.env.local`-এর বাকিটা পূরণ করুন** (নিচের তালিকা)

**6. Database তৈরি করে app চালু করুন**

```bash
npm run db:migrate
npm run db:seed
npm run dev
```

Browser-এ http://localhost:3000 খুলুন।

## Environment variables

| নাম | কী |
|---|---|
| `ADMIN_EMAIL` | Login email |
| `ADMIN_PASSWORD_HASH` | `npm run admin:hash`-এর ফল |
| `SESSION_SECRET` | কমপক্ষে ৩২ অক্ষরের random লেখা |
| `DATABASE_URL` | Neon-এর **Connect** থেকে connection string |
| `APP_TIMEZONE` | `Asia/Dhaka`, নতুন দিন কখন শুরু হবে তা ঠিক করে |
| `GEMINI_API_KEY` | Writing ও Speaking-এর score আর chat-এর জন্য। না দিলে app চলে, শুধু AI বন্ধ থাকে |
| `GROQ_API_KEY` | ইচ্ছা হলে। Gemini ব্যস্ত থাকলে এটা কাজ করে |
| `OPENROUTER_API_KEY` | ইচ্ছা হলে। সবার শেষে জিজ্ঞেস করা হয় |
| `CRON_SECRET` | ইচ্ছা হলে। কমপক্ষে ১৬ অক্ষরের random লেখা। বসালে reminder-এর ঠিকানা শুধু Vercel ডাকতে পারে। না বসালেও ক্ষতি নেই: কেউ ডাকলে যে reminder-এর সময় হয়েছে সেটাই একবার যায় |
| `GEMINI_MODEL`, `GROQ_MODEL`, `OPENROUTER_MODEL` | ইচ্ছা হলে। কোনো model বন্ধ হয়ে গেলে নতুন নাম এখানে, comma দিয়ে একাধিক। যে ক্রমে লিখবেন সেই ক্রমে জিজ্ঞেস করা হবে |

`.env.local` কখনও GitHub-এ দেবেন না। `.gitignore`-এ এটা বাদ দেওয়া আছে।

### Free AI key নেওয়া

1. [Google AI Studio](https://aistudio.google.com)-তে Google account দিয়ে ঢুকে **Get API key** থেকে একটা key বানান। Card লাগে না। বয়স ১৮ বা বেশি হতে হয়।
2. Key-টা `.env.local`-এ `GEMINI_API_KEY=`-এর পরে, আর Vercel-এর **Environment Variables**-এ বসান। তারপর redeploy।
3. App-এ **AI ও পরিবর্তন** খুলে **Key-গুলো পরীক্ষা করুন** চাপুন। প্রতিটা service-কে ছোট একটা প্রশ্ন আর তিন সেকেন্ডের একটা recording পাঠায়, আর কিছু না চললে কেন চলছে না তা সহজ কথায় বলে।
4. ইচ্ছা হলে [Groq](https://console.groq.com) আর [OpenRouter](https://openrouter.ai) থেকেও একই ভাবে। Groq বাংলাদেশ থেকে চলে কিনা আমরা যাচাই করতে পারিনি।

**App কাকে আগে জিজ্ঞেস করে:** chat-এ সবচেয়ে দ্রুত model (`gemini-3.5-flash-lite`), score-এ সবচেয়ে ভালোটা (`gemini-4-hydrogen`)। একটা ব্যস্ত বললে সাথে সাথে পরেরটা, আর একটা চুপ থাকলে (chat-এ ৬ সেকেন্ড, Writing-এ ১৫ সেকেন্ড) পাশাপাশি আরেকটা। যে আগে ঠিক উত্তর দেয় সেটাই নেওয়া হয়। আটকে থাকা model এক ঘণ্টা সবার শেষে থাকে।

Key কাউকে দেখাবেন না, chat-এও লিখবেন না। **Free plan-এ Google আপনার লেখা আর কথা নিজের product ভালো করতে ব্যবহার করতে পারে**, তাই essay বা speaking-এ ব্যক্তিগত গোপন কথা রাখবেন না।

## Vercel-এ live করা

নিজের PC-তে কোনো command চালাতে হয় না।

1. **GitHub:** Vercel-এর GitHub app-কে এই repo দেখার অনুমতি দিন। GitHub → **Settings → Applications → Vercel → Configure → Repository access**।
2. **Vercel:** **Add New → Project** থেকে এই repo import করে **Deploy** চাপুন। App চালু হবে, আর login page দেখাবে কোন setting বাকি।
3. **Database:** Vercel-এ project-এর **Storage → Create Database → Neon**। Region **Singapore**, plan **Free**, তারপর এই project-এর সাথে জুড়ুন। `DATABASE_URL` Vercel নিজেই বসায়।
4. **Login:** live link খুলে নিজের email আর নতুন password দিন, **লাইনগুলো বানান** চাপুন, তারপর copy করুন। Vercel-এর **Settings → Environment Variables**-এ প্রথম **Key** ঘরে paste করে **Save**। Password app-এ জমা থাকে না, লাইনে থাকে শুধু তার hash।
5. **AI (এখন বা পরে):** একই জায়গায় `GEMINI_API_KEY` বসান।
6. **Redeploy:** **Deployments**-এ সবার ওপরেরটার **⋯ → Redeploy**। এই সময় table, plan, lesson, শব্দ আর test নিজে থেকে database-এ ঢোকে। এরপর live link-এ login করুন।

জেনে রাখুন:

- Setting বদলালে প্রতিবার redeploy লাগে।
- Function চলে Singapore-এ (`vercel.json`)। Database অন্য region-এ বানালে সেটাও বদলান, নইলে page আসতে দেরি হয়।
- GitHub থেকেই deploy করুন। Audio প্রায় 125 MB, তাই নিজের PC থেকে `vercel` command দিয়ে পাঠালে free plan-এর 100 MB সীমায় আটকাবে।
- Menu-র নাম Vercel বা Neon বদলাতে পারে।

### নতুন phase merge করার সময়

শুধু merge করুন। Vercel build-এর শুরুতে `scripts/prepare.ts` database আপডেট করে, তারপর নতুন version চালু হয়। কোথাও ভুল হলে build থেমে যায়, পুরোনো version চলতে থাকে। আপনার progress, উত্তর, score, recording, review, নিজের শব্দ আর chat-এ বদলানো সবকিছু থেকে যায়।

Branch-এর preview build database ছোঁয় না। তাই নতুন table লাগে এমন branch-এর preview-তে error দেখাতে পারে, merge করলে ঠিক হয়।

### Email বা password বদলানো

1. নিজের PC-তে `npm run admin:hash` চালান। PC-তে code না থাকলে: Vercel থেকে `ADMIN_PASSWORD_HASH` মুছে redeploy করুন, live link-এ আবার লাইন বানানোর পাতা আসবে।
2. Vercel-এ `ADMIN_EMAIL` বা `ADMIN_PASSWORD_HASH` বদলান।
3. Redeploy করুন।

সব device থেকে logout করাতে `SESSION_SECRET`-ও বদলান। Email বদলালে progress থেকে যায়।

### Phone-এর home screen-এ

- iPhone: Safari → Share → Add to Home Screen
- Android: Chrome → menu → Add to Home screen

এতে app-টা নিজের icon নিয়ে, browser-এর bar ছাড়া খোলে। Internet লাগে।

### Reminder চালু করা

1. **iPhone হলে আগে** app-টা home screen-এ রাখুন, আর সেখান থেকে খুলুন। iPhone শুধু home screen-এর app-কে notification দিতে দেয় (iOS 16.4 বা নতুন)। Android ও computer-এ এটা লাগে না।
2. **Settings → Reminder**-এ সময় বাছুন, **এই device-এ চালু করুন** চাপুন, browser অনুমতি চাইলে দিন। সাথে সাথে একটা পরীক্ষার message আসবে। প্রতিটা device-এ আলাদা করে চালু করতে হয়।
3. Vercel-এ কিছু বসাতে হয় না। `vercel.json`-এ লেখা আছে Dhaka-র সময় ভোর ৫টা থেকে রাত ১০টা পর্যন্ত ঘণ্টায় একবার দেখতে। Free plan-এ message ১৫ মিনিট পর্যন্ত দেরিতে আসতে পারে।
4. Notification না চললে একই জায়গা থেকে **calendar-এ বসান**: phone-এর calendar-এ প্রতিদিনের alarm।

বাংলাদেশের বাইরে থাকলে `APP_TIMEZONE`-এর সাথে `vercel.json`-এর `timezone`-ও বদলান।

## Backup ও ফেরানো

- **রাখা:** **Settings → Save a backup**। একটা JSON file নামবে: plan, উত্তর, score, essay, ভুল, শব্দ, chat, setting আর নিজের বানানো সবকিছু। মাসে একবার Today পাতা মনে করিয়ে দেয়। File-টা নিজের কাছে রাখুন। এই repo public, তাই এখানে কখনও নয় (`.gitignore`-এ বাদ দেওয়া আছে)।
- **ফেরানো:** একই জায়গায় **Bring back a backup**-এ file-টা দিন। File-এ কী আছে দেখাবে, এখনকার অবস্থার একটা copy আগে নামাবে, তারপর সব বদলাবে। মাঝে ভুল হলে কিছুই বদলায় না।
- **নতুন database-এ নিতে:** Vercel-এ `DATABASE_URL` বদলে redeploy করুন (table আর lesson নিজে থেকে ঢোকে), তারপর login করে backup ফেরান।
- **যা থাকে না:** Speaking-এর sound। কী বলেছিলেন সেই লেখা আর score থাকে।

## Commands

| Command | কাজ |
|---|---|
| `npm run dev` | নিজের PC-তে চালানো |
| `npm run build` | Production build |
| `npm run vercel-build` | Vercel নিজে চালায়: production হলে আগে database আপডেট, তারপর build |
| `npm test` | Login, plan, marking, band, AI-এর নিয়ম, backup, শব্দ ও content-এর test |
| `npm run typecheck` | TypeScript-এর ভুল ধরা |
| `npm run lint` | Code-এর নিয়ম দেখা |
| `npm run admin:hash` | Password-এর hash |
| `npm run db:migrate` | Database-এর গঠন আপডেট |
| `npm run db:seed` | ৯০ দিনের plan, lesson, শব্দ ও সব test database-এ ঢোকানো |
| `npm run db:generate` | `schema.ts` বদলালে নতুন migration বানানো |
| `npm run content:check` | সব lesson, শব্দ ও test-এর প্রশ্ন, উত্তর, প্রমাণ ও audio মিলিয়ে দেখা |
| `npm run ipa:make` | শব্দের উচ্চারণের চিহ্ন বানানো (শুধু শব্দ বদলালে লাগে) |
| `npm run audio:make` | Listening script আর শব্দ থেকে MP3 বানানো (শুধু লেখা বদলালে লাগে) |

## Folder

```
Dhap-90/
  content/
    lessons/          Module 0, ৯৬টা grammar lesson, ৭৭টা skill lesson, Band 7 থেকে 8-এর ১২টা
    words/            ৩,০৬০টা শব্দ: ১,৪৪০টা সপ্তাহ ধরে, ১,৬২০টা বিষয় ধরে (deck-*.ts)
    grammar/          irregular verb, word family, tense ও preposition-এর table
    labs/             dictation, দ্রুত পড়া, collocation, paraphrase, উচ্চারণ, shadowing, idea, চিঠি, typing,
                      প্রমাণ দিন, কোনটা টিকল, লম্বা sentence, শব্দটা না বলে বোঝানো
    prompts/          Writing-এর প্রশ্ন, চিঠি, cue card, নমুনা উত্তর
    guide/            পরীক্ষার দিনের guide, free resource-এর link, Reading, Listening ও Speaking-এর নিয়ম
    tests/, drills/   passage, script, প্রশ্ন, উত্তর, ব্যাখ্যা
    audio/            recording-এর সময় আর IPA
  drizzle/            database migration
  public/audio/       Listening, examiner আর শব্দের MP3
  public/sw.js        reminder দেখায়, আর কিছু করে না
  scripts/            prepare (Vercel build-এর শুরুতে), migrate, seed, admin-hash, content-check, audio
  src/
    app/              page আর login
    components/       Band Rail, menu, form
    db/               schema ও connection
    features/
      plan/           ৯০ দিনের curriculum, schedule-এর নিয়ম, কোন কাজ কোথায়
      lessons/        lesson-এর পাতা, প্রশ্ন, উত্তর মেলানো
      words/          শেখা, review, CSV, শব্দের অর্থ দেখা
      labs/           dictation, দ্রুত পড়া, collocation, paraphrase, উচ্চারণ, shadowing, typing
      challenge/      Daily Challenge
      guide/          পরীক্ষার দিনের তালিকা, skill-এর নিয়ম আর ধাপ
      gym/            Reading, Listening ও Speaking-এর নতুন exercise-গুলো
      grammar/        grammar-এর ছয় level, level check
      mock/           পুরো mock: paper-এর ক্রম, এক পাতার report, AI-এর পরামর্শ, দ্বিতীয় চেষ্টা
      backup/         backup বানানো ও ফেরানো
      content/        Content পাতা
      checking/       শিক্ষকের যাচাইয়ের sheet
      ai/             কোন AI-কে কখন জিজ্ঞেস করা হয়, ব্যর্থ হলে কী হয়, key পরীক্ষা
      scoring/        Writing ও Speaking-এর band-এর নিয়ম, feedback, calibration
      prompts/        প্রশ্ন, chart আঁকা, interview-এর ধাপ
      talk/           AI examiner-এর সাথে কথা: নির্দেশ, প্রতিটা উত্তর, শেষের feedback
      reminders/      কখন, কোন device-এ, কী লেখা যাবে; calendar file
      report/         সাপ্তাহিক রিপোর্ট আর পরামর্শের নিয়ম
      chat/           chat-এর action, Undo
      results/        practice-এর ফল
      tests/          marking, band, পরীক্ষার পর্দা (player/), ফল (result/)
      mistakes/       Error Log
      practice/       ১৬ ধরনের প্রশ্নের কৌশল
      scores/         Progress, band tool, বইয়ের score
      settings/
    lib/              login, ভাষা, তারিখ
  tests/
```

## Lesson বা শব্দ বদলানো

- **শব্দ:** `content/words/week-XX.ts`-এ এক লাইনে একটা শব্দ: `word|part of speech|বাংলা|English অর্থ|উদাহরণ|উদাহরণের বাংলা|একসাথে বসা শব্দ`। তারপর `npm run ipa:make`, `npm run audio:make`, `npm run content:check`, `npm run db:seed`।
- **Grammar lesson:** `content/lessons/grammar-XX.ts`। প্রশ্ন লেখার নিয়ম `content/lessons/format.ts`-এর শুরুতে।
- App-এর ভেতর থেকে নিজের শব্দ যোগ করতে এসব লাগে না: **Words** পাতাতেই করা যায়।

## Writing-এর প্রশ্ন বা cue card যোগ করা

`content/prompts/`-এ আগেরগুলো দেখে লিখুন। চিঠি হলে `letters.ts`-এ: পরিস্থিতি, তিনটা কথা, কীভাবে শুরু হবে, আর নমুনা উত্তর। Speaking হলে `npm run audio:make`, তারপর `npm run content:check` আর `npm run db:seed`। AI-কে দেওয়া নির্দেশ আছে `src/features/scoring/instructions.ts`-এ; সেটা বদলালে `RULES`-এর নামও বদলান আর Calibration আবার করুন।

## নতুন test যোগ করা

1. `content/tests/weekly-9.ts` দেখে নতুন test লিখুন: সেখানে এক লাইনে একটা প্রশ্ন, আর নিয়মগুলো `content/tests/write.ts`-এর শুরুতে। তারপর `content/index.ts`-এ যোগ করুন। Passage, প্রশ্ন ও audio নিজের হতে হবে।
2. Listening হলে `npm run audio:make`। এর জন্য Python, ffmpeg আর Kokoro-র দুটো file লাগে, কোথায় পাবেন তা `scripts/make_audio.py`-র শুরুতে লেখা।
3. `npm run content:check` আর `npm test`। Error থাকলে `db:seed` চলবে না।
4. `npm run db:seed`

যে test একবার দেওয়া হয়েছে তার প্রশ্ন বদলাবেন না, নতুন `id` দিয়ে নতুন test বানান।

## Free রাখার নিয়ম

1 January 2027-এ দেখা limit। এগুলো বদলাতে পারে।

| Service | Free limit |
|---|---|
| [Vercel Hobby](https://vercel.com/docs/plans/hobby) | মাসে 100 GB transfer, 1M function call |
| [Vercel Schedules](https://vercel.com/docs/schedules/limits) | মাসে 5,000 বার। App-এর লাগে প্রায় 560। এখন beta, নিয়ম বদলাতে পারে |
| [Neon](https://neon.com/pricing) | Project প্রতি 1 GB, মাসে 100 CU-hour |
| [Gemini](https://aistudio.google.com/docs/pricing) | `gemini-4-hydrogen`, `gemini-3.8-flash`, `gemini-3.6-flash` ও `gemini-3.5-flash-lite` free plan-এ আছে, প্রতিটার আলাদা সীমা। দিনে কতবার, সেটা নিজের AI Studio account-এ দেখা যায় |
| [Groq](https://console.groq.com/docs/rate-limits) | মিনিটে 10, দিনে 100 request |
| [OpenRouter](https://openrouter.ai/docs/faq) | মিনিটে 20, দিনে 50 request |

Vercel Hobby শুধু **ব্যক্তিগত বা অ-বাণিজ্যিক** ব্যবহারের জন্য। AI-এর free plan-এ card যোগ না করলে bill আসার সুযোগ নেই।

## সমস্যা হলে

| সমস্যা | সমাধান |
|---|---|
| Login page-এ "One last step: set up the app" | যে নামগুলো দেখাচ্ছে সেগুলো Vercel-এ বসিয়ে redeploy |
| "The database did not answer" | কয়েক সেকেন্ড পর আবার চেষ্টা করুন। না হলে `DATABASE_URL` দেখে redeploy। নিজের PC-তে হলে `npm run db:migrate` |
| "The lessons are not in the database yet", "The tests are not in the database yet" | Vercel-এ redeploy করুন। নিজের PC-তে হলে `npm run db:seed` |
| Vercel-এ build থেমে গেছে | Build log-এর শেষ লাইন দেখুন। Database ঘুমিয়ে থাকলে আবার **Redeploy** করলেই হয় |
| Listening-এ "The browser paused the sound" | **Continue the recording** চাপুন। Page refresh করলে browser শব্দ আটকায় |
| পরীক্ষার মাঝে internet গেল | চালিয়ে যান। উত্তর device-এ থাকে, সংযোগ ফিরলে জমা হয় |
| ঠিক উত্তরকে ভুল ধরেছে | **My answer is also right** চাপুন (test-এ Result page-এ, lesson-এ প্রশ্নের নিচে) |
| Speaking-এ "The microphone is not available" | Browser-এর address bar থেকে এই site-কে microphone-এর অনুমতি দিন। Lesson-এ অনুমতি ছাড়াও ঘড়ি ধরে বলা যায় |
| Reminder আসছে না | **Settings → Reminder**-এ **পরীক্ষা করে দেখুন** চাপুন। পরীক্ষা এলে কিন্তু ঠিক সময়ে না এলে Vercel-এ **Observability → Schedules**-এ `reminders` চালু আছে কিনা দেখুন। iPhone-এ home screen-এর icon থেকে খুলে চালু করতে হয়। Phone-এর battery saver-ও আটকাতে পারে |
| "Examiner-এর সাথে কথা"-য় প্রশ্ন শোনা যায় না | Phone-এর শব্দ বাড়ান, silent বন্ধ করুন। Device-এ English কণ্ঠ না থাকলে প্রশ্নটা পড়ে নিন |
| Chat বা score আসতে দেরি | **AI ও পরিবর্তন** পাতায় নিচের table-এ দেখুন কোন model ব্যস্ত বা চুপ। ইচ্ছা হলে একটা free `GROQ_API_KEY` যোগ করুন, তাতে Google ব্যস্ত থাকলেও কাজ চলে |
| Score আসেনি | লেখা বা recording save আছে। **AI ও পরিবর্তন** পাতায় **Key-গুলো পরীক্ষা করুন** চাপলে কারণ দেখাবে। তারপর আবার score চান |
| "The key was refused" | Key আবার copy করুন, আগে-পরে ফাঁকা জায়গা ছাড়া, Vercel-এ বসিয়ে redeploy |
| "There is no such model any more" | `GEMINI_MODEL`-এ AI Studio-তে দেখানো নতুন free model-এর নাম বসিয়ে redeploy |
| "The file could not be read to the end" (backup ফেরানোর সময়) | কিছুই বদলায়নি। File-টা পুরো নেমেছে কিনা দেখুন, আর file-টা app-এর নতুন version-এর হলে আগে redeploy করুন |
| Database-এর জায়গা ফুরাচ্ছে | **Speaking** পাতা থেকে পুরোনো sound মুছুন, লেখা আর score থেকে যাবে |
| "Too many wrong tries" | ৫ বার ভুল হলে ১৫ মিনিট বন্ধ থাকে, অপেক্ষা করুন |
| প্রথম page খুলতে দেরি | Neon ঘুম থেকে জাগছে, আবার চেষ্টা করুন |

## Content ও copyright

- Cambridge IELTS বা অন্য কোনো বইয়ের PDF, passage, প্রশ্ন বা audio এই repo-তে যোগ করবেন না, repo private হলেও। `.gitignore`-এ `*.pdf` থাকবে।
- বই থেকে নেওয়া হয়েছে শুধু কাঠামোর হিসাব (PRD, অংশ 5)।
- `public/audio/`-র MP3 আমাদের নিজের script থেকে [Kokoro](https://huggingface.co/hexgrad/Kokoro-82M) (Apache 2.0) দিয়ে বানানো।
- IPA বানানো [eSpeak NG](https://github.com/espeak-ng/espeak-ng) দিয়ে, আর [misaki](https://github.com/hexgrad/misaki)-র British তালিকার সাথে মিলিয়ে দেখা।
- সব lesson, শব্দের অর্থ, উদাহরণ ও test নতুন লেখা। বাইরের উৎস থেকে কিছু নিলে তার নাম ও licence **Credits** page-এ থাকবে।
- নিজের বইয়ের test-এর score **Book Score Log**-এ রাখুন।

## Score নিয়ে

App-এর band অনুমান, অফিসিয়াল ফল নয়। Writing ও Speaking-এর band AI দেয়, তাই সেটা range হিসেবে দেখানো হয়।

এই app IELTS, British Council, IDP বা Cambridge-এর সাথে যুক্ত নয় এবং তাদের অনুমোদিত নয়।
