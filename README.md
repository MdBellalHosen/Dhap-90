# Dhap 90 (ধাপ ৯০)

৯০ দিনের IELTS প্রস্তুতির personal web app। IELTS কী তা না জানলেও শুরু করা যায়। শূন্য থেকে advanced, English ও বাংলা দুই ভাষায়, এক জন Admin-এর জন্য, free hosting-এ।

> **অবস্থা: পরিকল্পনা।** Code এখনও লেখা হয়নি। নিচের setup ধাপগুলো Phase 1 শেষ হলে কাজ করবে। পূর্ণ পরিকল্পনা [PRD.md](./PRD.md)-তে।

## কী কী থাকবে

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
| File | Vercel Blob |
| AI | Gemini, fallback Groq ও OpenRouter |
| Listening audio | Kokoro TTS (নিজের PC-তে) |
| Hosting | Vercel Hobby |

## যা লাগবে

- Node.js 24 বা 26
- Git ও GitHub account
- Free account: [Vercel](https://vercel.com), [Neon](https://neon.com), [Google AI Studio](https://aistudio.google.com), [Groq](https://console.groq.com)
- Python 3, শুধু নতুন listening audio বানাতে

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

Password চাইবে, তারপর `scrypt:...` দিয়ে শুরু একটা লাইন দেবে। সেটা `ADMIN_PASSWORD_HASH`-এ বসান। আসল password কোথাও লিখবেন না।

**4. Session secret বানান**

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

**5. `.env.local` পূরণ করুন** (নিচের তালিকা)

**6. Database তৈরি ও চালু করুন**

```bash
npm run db:migrate
npm run db:seed
npm run dev
```

Browser-এ http://localhost:3000 খুলুন।

## Environment variables

| নাম | কী | দরকার |
|---|---|---|
| `ADMIN_EMAIL` | Login email | হ্যাঁ |
| `ADMIN_PASSWORD_HASH` | `admin:hash`-এর ফল | হ্যাঁ |
| `SESSION_SECRET` | ৬৪ অক্ষরের random লেখা | হ্যাঁ |
| `DATABASE_URL` | Neon-এর connection string | হ্যাঁ |
| `BLOB_READ_WRITE_TOKEN` | Vercel Blob token | হ্যাঁ |
| `GEMINI_API_KEY` | Google AI Studio key | হ্যাঁ |
| `GEMINI_MODEL` | `gemini-3.8-flash` | হ্যাঁ |
| `GROQ_API_KEY` | Fallback | ভালো হয় |
| `GROQ_MODEL` | `openai/gpt-oss-120b` | ভালো হয় |
| `GROQ_STT_MODEL` | `whisper-large-v3-turbo` | ভালো হয় |
| `OPENROUTER_API_KEY` | শেষ fallback | না |
| `APP_TIMEZONE` | `Asia/Dhaka` | হ্যাঁ |

`.env.local` কখনও GitHub-এ দেবেন না। `.gitignore`-এ এটা বাদ থাকবে।

## Vercel-এ live করা

1. Code GitHub-এ push করুন। Repo private রাখা ভালো।
2. Neon-এ নতুন project খুলে connection string নিন।
3. Vercel-এ **Add New → Project** থেকে repo import করুন।
4. Project-এর **Storage** থেকে Blob store যোগ করুন।
5. **Settings → Environment Variables**-এ ওপরের সব মান বসান।
6. Deploy করুন।
7. নিজের PC থেকে production `DATABASE_URL` দিয়ে একবার `npm run db:migrate` ও `npm run db:seed` চালান।
8. Live link-এ login করে দেখুন।

Menu-র নাম Vercel বদলাতে পারে।

### Email বা password বদলানো

1. `npm run admin:hash` আবার চালান।
2. Vercel-এ `ADMIN_EMAIL` ও `ADMIN_PASSWORD_HASH` বদলান।
3. Redeploy করুন।

সব device থেকে logout করাতে `SESSION_SECRET`-ও বদলান।

### iPhone বা Android-এর home screen-এ

- iPhone: Safari → Share → Add to Home Screen
- Android: Chrome → menu → Add to Home screen

## Commands

| Command | কাজ |
|---|---|
| `npm run dev` | নিজের PC-তে চালানো |
| `npm run build` | Production build |
| `npm run test` | Scoring ও উত্তর মেলানোর test |
| `npm run test:e2e` | পুরো mock-এর test |
| `npm run db:migrate` | Database-এর গঠন আপডেট |
| `npm run db:seed` | Lesson, শব্দ ও test ঢোকানো |
| `npm run content:check` | Content-এর ভুল ধরা |
| `npm run audio:make` | Script থেকে listening audio |
| `npm run admin:hash` | Password-এর hash |
| `npm run backup` | সব data JSON file-এ |

## Folder

```
Dhap-90/
  PRD.md
  README.md
  .env.example
  src/
    app/            pages ও API routes
    components/     Band Rail, test player, editor
    features/       listening, reading, writing, speaking,
                    grammar, vocabulary, mock, plan, chat
    lib/
      ai/           provider, prompt, fallback
      auth/         login, session
      scoring/      band table, উত্তর মেলানো
    db/             schema, migrations
  content/
    modules/  lessons/  strategies/  words/
    tests/  audio-scripts/
  scripts/          seed, check, audio, hash, backup
  tests/
```

## Free রাখার নিয়ম

1 January 2027-এ দেখা limit। এগুলো বদলাতে পারে।

| Service | Free limit |
|---|---|
| [Vercel Hobby](https://vercel.com/docs/plans/hobby) | মাসে 100 GB transfer, 1M function call |
| [Vercel Blob](https://vercel.com/docs/vercel-blob/usage-and-pricing) | 1 GB |
| [Neon](https://neon.com/pricing) | Project প্রতি 1 GB, মাসে 100 CU-hour |
| [Gemini](https://aistudio.google.com/rate-limit) | নিজের account-এ দেখুন, সংখ্যা প্রকাশিত নয় |
| [Groq](https://console.groq.com/docs/rate-limits) | দিনে 100 request |

- Vercel Hobby শুধু **ব্যক্তিগত বা অ-বাণিজ্যিক** ব্যবহারের জন্য।
- Gemini free-তে পাঠানো লেখা Google নিজের product উন্নত করতে ব্যবহার করে। গোপন তথ্য দেবেন না।
- Google Cloud বা Groq-এ billing চালু না করলে AI-এর জন্য bill আসার কথা নয়।

## সমস্যা হলে

| সমস্যা | সমাধান |
|---|---|
| Login হচ্ছে না | Hash পুরোটা বসেছে কিনা দেখুন, তারপর redeploy |
| "AI limit শেষ" | উত্তর save আছে। পরে **Score again** চাপুন |
| প্রথম page খুলতে দেরি | Neon ঘুম থেকে জাগছে, আবার চেষ্টা করুন |
| Mic কাজ করছে না | Browser-এ microphone permission দিন। HTTPS বা localhost লাগবে |
| Audio বাজছে না | `BLOB_READ_WRITE_TOKEN` আর Blob-এর limit দেখুন |

## Content ও copyright

- Cambridge IELTS বা অন্য কোনো বইয়ের PDF, passage, প্রশ্ন বা audio এই repo-তে যোগ করবেন না, repo private হলেও। `.gitignore`-এ `*.pdf` থাকবে।
- বই থেকে নেওয়া হয়েছে শুধু কাঠামোর হিসাব (PRD, অংশ 5)।
- সব test নতুন লেখা। বাইরের উৎসের নাম ও licence **Credits** page-এ থাকবে।
- নিজের বইয়ের test-এর score **Book Score Log**-এ রাখুন।

## Score নিয়ে

App-এর band অনুমান, অফিসিয়াল ফল নয়। Writing ও Speaking-এর band AI দেয়, তাই সেটা range হিসেবে দেখানো হয়।

এই app IELTS, British Council, IDP বা Cambridge-এর সাথে যুক্ত নয় এবং তাদের অনুমোদিত নয়।
