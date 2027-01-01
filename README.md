# Dhap 90 (ধাপ ৯০)

৯০ দিনের IELTS প্রস্তুতির personal web app। IELTS কী তা না জানলেও শুরু করা যায়। শূন্য থেকে advanced, English ও বাংলা দুই ভাষায়, এক জন Admin-এর জন্য, free hosting-এ।

পূর্ণ পরিকল্পনা [PRD.md](./PRD.md)-তে।

## এখন কী চলে

| Phase | কাজ | অবস্থা |
|---|---|---|
| 1 | Login, database, ৯০ দিনের plan, Today, Plan ও Settings page | তৈরি |
| 2 | Test engine, Listening ও Reading score, placement test, Error Log, Progress, band tool | তৈরি |
| 3 | Module 0, ৭২টা grammar lesson, ১,৪৪০টা শব্দ, প্রথম সপ্তাহের lesson, ছোট practice | তৈরি |
| 4 | Writing ও Speaking-এর AI score, chat box | বাকি |
| 5 | বাকি section, General Training, backup | বাকি |

এখন app-এ যা করা যায়:

- **Today, Plan:** আজ কী পড়বেন, প্রতিটা কাজের lesson বা practice-এ সরাসরি link, দিন বাদ গেলে plan পিছিয়ে নেওয়া
- **Lessons:** IELTS কী তা নিয়ে ১০টা ছোট lesson আর একটা quiz, শূন্য থেকে advanced ৭২টা grammar lesson, আর প্রথম সপ্তাহের Listening, Reading, Writing ও Speaking। প্রতিটায় নিয়ম, উদাহরণ, সাধারণ ভুল, প্রশ্ন আর সাথে সাথে ব্যাখ্যা
- **Words:** দিনে ২০টা করে ১,৪৪০টা শব্দ, বাংলা অর্থ, উচ্চারণ আর audio সহ। ১, ৩, ৭, ১৪, ৩০ ও ৬০ দিন পর আবার আসে। নিজের শব্দ যোগ, CSV import ও export
- **Review:** আজ যেসব শব্দ, ভুল আর দুর্বল lesson আবার দেখা দরকার
- **Practice:** Dictation, বানান ও সংখ্যা, দ্রুত পড়া, collocation, বাংলাভাষীদের সাধারণ ভুল; আর ১৬ ধরনের প্রশ্নের কৌশল ও ১৮টা drill
- **Tests:** ৩০ প্রশ্নের Placement Test, সহজ Weekly Test 1, আর Full Test 1-এর Listening ও Reading। আসল পরীক্ষার মতো সময় চলে, audio একবার বাজে, জমা দিলেই score আর আনুমানিক band
- **Result:** প্রতিটা উত্তরের ব্যাখ্যা English ও বাংলায়, passage বা audio-র ঠিক জায়গাটা, কোন ধরনের প্রশ্নে দুর্বল, এরপর কী করবেন। যেকোনো শব্দ বেছে নিলে তার অর্থ
- **Mistakes:** lesson, drill ও test-এর প্রতিটা ভুল ২, ৭ ও ২১ দিন পর আবার আসে
- **Progress, Bands and target, Book scores:** band-এর হিসাব, লক্ষ্যের হিসাব, নিজের বইয়ের test-এর score

এখনও নেই:

- Writing ও Speaking-এর AI score, আর chat box (Phase 4)। প্রথম সপ্তাহের লেখা আর বলার কাজ নিজে তালিকা ও নমুনা উত্তরের সাথে মেলাতে হয়। বলা কথার recording শুধু আপনার device-এ থাকে।
- সপ্তাহ ২ থেকে Writing ও Speaking-এর lesson। Grammar, শব্দ, Listening আর Reading-এর কাজ app-এই আছে।
- Weekly Test 2 থেকে 9, আর Full Test 2 থেকে। Test শেষ হয়ে গেলে নিজের বই থেকে test দিয়ে score **Book scores**-এ রাখুন।

**Lesson, শব্দ আর প্রশ্ন AI দিয়ে লেখা।** Program দিয়ে মেলানো হয়েছে, কিন্তু কোনো শিক্ষক এখনও দেখেননি। কিছু ভুল মনে হলে সেটা হতে পারে। কণ্ঠগুলো computer-এর।

## সব phase শেষে যা থাকবে

- **৬টা module, Basic থেকে Advanced:** Module 0-তে IELTS-এর পরিচয়, Module 5-এ পরীক্ষার প্রস্তুতি
- **৯০ দিনের plan:** ৭২টা lesson, ১২টা সাপ্তাহিক test (এর ৩টা Full Mock), শেষে final mock
- **চার skill:** Listening, Reading, Writing, Speaking
- **১৬টা প্রশ্নের ধরনের কৌশল:** কীভাবে করবেন, কোথায় ফাঁদ
- **Mock Test:** চার part একসাথে বা আলাদা, সাথে 25 ও 50 মিনিটের ছোট mock। গঠন ঠিক হয়েছে Cambridge 11-19-এর ৩৬টা test মেপে
- **Score:** Listening ও Reading সাথে সাথে, Writing ও Speaking AI estimate হিসেবে
- **Grammar:** A1 থেকে C1/C2, ৭২টা topic
- **Vocabulary:** English-বাংলা, নিয়মিত review সহ
- **Chat Box:** lesson, শব্দ, plan, test ও setting বদলানো, Undo সহ
- **আরও ৩০টা section:** Error Log, Dictation, Shadowing, Bangla to English Writer, Readiness Meter, Book Score Log ইত্যাদি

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
| পরে যোগ হবে | Gemini ও Groq (AI score, chat), Vercel Blob (নিজের speaking recording) |

## যা লাগবে

- Node.js 22 বা নতুন
- Git
- Free account: [Vercel](https://vercel.com) ও [Neon](https://neon.com)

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

`.env.local` কখনও GitHub-এ দেবেন না। `.gitignore`-এ এটা বাদ দেওয়া আছে।

## Vercel-এ live করা

1. Neon-এ নতুন project খুলে connection string নিন।
2. নিজের PC-র `.env.local`-এ সেই `DATABASE_URL` বসিয়ে `npm run db:migrate` ও `npm run db:seed` চালান।
3. Vercel-এ **Add New → Project** থেকে এই repo import করুন।
4. **Environment Variables**-এ ওপরের পাঁচটা মান বসান।
5. Deploy করুন, তারপর live link-এ login করুন।
6. Vercel-এর **Settings → Functions**-এ function-এর region আর Neon project-এর region কাছাকাছি রাখুন (বাংলাদেশ থেকে দুটোই Singapore ভালো)। দূরে থাকলে page আর score আসতে দেরি হয়।

কোনো setting বাদ গেলে login page-ই বলে দেবে কোনটা। Menu-র নাম Vercel বা Neon বদলাতে পারে।

### নতুন phase merge করার আগে

App live থাকলে **আগে database আপডেট করুন, তারপর merge করুন।** Merge হলেই Vercel নতুন code চালু করে, আর তখন নতুন table না থাকলে app error দেখাবে। নিজের PC-তে, `.env.local`-এ Neon-এর `DATABASE_URL` রেখে:

```bash
git fetch
git checkout phase-3-lessons
npm install
npm run db:migrate
npm run db:seed
```

এরপর GitHub-এ branch-টা merge করুন। এতে পুরোনো version চলতে থাকে, আর command দুটো বারবার চালালেও ক্ষতি নেই: plan, lesson, শব্দ আর test নতুন হয়; আপনার progress, উত্তর, score, review আর নিজের শব্দ থেকে যায়।

### Email বা password বদলানো

1. `npm run admin:hash` আবার চালান।
2. Vercel-এ `ADMIN_EMAIL` বা `ADMIN_PASSWORD_HASH` বদলান।
3. Redeploy করুন।

সব device থেকে logout করাতে `SESSION_SECRET`-ও বদলান। Email বদলালে progress থেকে যায়।

### Phone-এর home screen-এ

- iPhone: Safari → Share → Add to Home Screen
- Android: Chrome → menu → Add to Home screen

## Commands

| Command | কাজ |
|---|---|
| `npm run dev` | নিজের PC-তে চালানো |
| `npm run build` | Production build |
| `npm test` | Login, plan, marking, band, শব্দ ও content-এর test |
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
    lessons/          Module 0, ৭২টা grammar lesson, প্রথম সপ্তাহের skill lesson
    words/            ১,৪৪০টা শব্দ, সপ্তাহ ধরে
    labs/             dictation, সংখ্যা, দ্রুত পড়া, collocation
    tests/, drills/   passage, script, প্রশ্ন, উত্তর, ব্যাখ্যা
    audio/            recording-এর সময় আর IPA
  drizzle/            database migration
  public/audio/       Listening আর শব্দের MP3
  scripts/            migrate, seed, admin-hash, content-check, audio
  src/
    app/              page আর login
    components/       Band Rail, menu, form
    db/               schema ও connection
    features/
      plan/           ৯০ দিনের curriculum, schedule-এর নিয়ম, কোন কাজ কোথায়
      lessons/        lesson-এর পাতা, প্রশ্ন, উত্তর মেলানো
      words/          শেখা, review, CSV, শব্দের অর্থ দেখা
      labs/           dictation, দ্রুত পড়া, collocation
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

## নতুন test যোগ করা

1. `content/drills/` বা `content/tests/`-এ আগের কোনো file দেখে নতুন test লিখুন, তারপর `content/index.ts`-এ যোগ করুন। Passage, প্রশ্ন ও audio নিজের হতে হবে।
2. Listening হলে `npm run audio:make`। এর জন্য Python, ffmpeg আর Kokoro-র দুটো file লাগে, কোথায় পাবেন তা `scripts/make_audio.py`-র শুরুতে লেখা।
3. `npm run content:check` আর `npm test`। Error থাকলে `db:seed` চলবে না।
4. `npm run db:seed`

যে test একবার দেওয়া হয়েছে তার প্রশ্ন বদলাবেন না, নতুন `id` দিয়ে নতুন test বানান।

## Free রাখার নিয়ম

1 January 2027-এ দেখা limit। এগুলো বদলাতে পারে।

| Service | Free limit |
|---|---|
| [Vercel Hobby](https://vercel.com/docs/plans/hobby) | মাসে 100 GB transfer, 1M function call |
| [Neon](https://neon.com/pricing) | Project প্রতি 1 GB, মাসে 100 CU-hour |

Vercel Hobby শুধু **ব্যক্তিগত বা অ-বাণিজ্যিক** ব্যবহারের জন্য।

## সমস্যা হলে

| সমস্যা | সমাধান |
|---|---|
| "The app is not set up yet" | যে নামগুলো দেখাচ্ছে সেগুলো Vercel-এ ঠিক করে redeploy |
| "The database did not answer" | `DATABASE_URL` দেখুন। নতুন code merge করার পর হলে `npm run db:migrate` আর `npm run db:seed` চালান |
| "The lessons are not in the database yet", "The tests are not in the database yet" | `npm run db:seed` চালান |
| Listening-এ "The browser paused the sound" | **Continue the recording** চাপুন। Page refresh করলে browser শব্দ আটকায় |
| পরীক্ষার মাঝে internet গেল | চালিয়ে যান। উত্তর device-এ থাকে, সংযোগ ফিরলে জমা হয় |
| ঠিক উত্তরকে ভুল ধরেছে | **My answer is also right** চাপুন (test-এ Result page-এ, lesson-এ প্রশ্নের নিচে) |
| Speaking-এ "The microphone is not available" | Browser-এর address bar থেকে এই site-কে microphone-এর অনুমতি দিন। অনুমতি ছাড়াও ঘড়ি ধরে বলা যায় |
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
