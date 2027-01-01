# Dhap 90 (ধাপ ৯০)

৯০ দিনের IELTS প্রস্তুতির personal web app। IELTS কী তা না জানলেও শুরু করা যায়। শূন্য থেকে advanced, English ও বাংলা দুই ভাষায়, এক জন Admin-এর জন্য, free hosting-এ।

পূর্ণ পরিকল্পনা [PRD.md](./PRD.md)-তে।

## এখন কী চলে

| Phase | কাজ | অবস্থা |
|---|---|---|
| 1 | Login, database, ৯০ দিনের plan, Today, Plan ও Settings page | তৈরি |
| 2 | Test engine, Listening ও Reading score, placement test, Error Log | বাকি |
| 3 | Module 0, grammar lesson, vocabulary | বাকি |
| 4 | Writing ও Speaking-এর AI score, chat box | বাকি |
| 5 | বাকি section, General Training, backup | বাকি |

Phase 1-এ app আপনার দৈনিক রুটিন চালায়: আজ কী পড়বেন দেখায়, কাজে টিক দেওয়া যায়, দিন বাদ গেলে plan পিছিয়ে নেয়। Lesson আর test নিজে app-এর ভেতরে আসবে পরের phase-গুলোতে। ততদিন নিজের বই থেকে পড়তে হবে।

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
| পরে যোগ হবে | Vercel Blob (audio), Gemini ও Groq (AI score, chat), Kokoro TTS |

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

কোনো setting বাদ গেলে login page-ই বলে দেবে কোনটা। Menu-র নাম Vercel বা Neon বদলাতে পারে।

নতুন code merge করার পর `drizzle/` folder-এ নতুন file থাকলে `npm run db:migrate` আবার চালাতে হবে। `npm run db:seed` আবার চালালে plan নতুন হয়, আপনার progress মোছে না।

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
| `npm test` | Login, plan ও তারিখের নিয়মের test |
| `npm run typecheck` | TypeScript-এর ভুল ধরা |
| `npm run lint` | Code-এর নিয়ম দেখা |
| `npm run admin:hash` | Password-এর hash |
| `npm run db:migrate` | Database-এর গঠন আপডেট |
| `npm run db:seed` | ৯০ দিনের plan database-এ ঢোকানো |
| `npm run db:generate` | `schema.ts` বদলালে নতুন migration বানানো |

## Folder

```
Dhap-90/
  drizzle/            database migration
  scripts/            migrate, seed, admin-hash
  src/
    app/              page আর login
    components/       Band Rail, menu, form
    db/               schema ও connection
    features/
      plan/           ৯০ দিনের curriculum, schedule-এর নিয়ম
      settings/
    lib/              login, ভাষা, তারিখ
  tests/
```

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
| "The database did not answer" | `DATABASE_URL` দেখুন, `npm run db:migrate` চালান |
| "The lessons are not in the database yet" | `npm run db:seed` চালান |
| "Too many wrong tries" | ৫ বার ভুল হলে ১৫ মিনিট বন্ধ থাকে, অপেক্ষা করুন |
| প্রথম page খুলতে দেরি | Neon ঘুম থেকে জাগছে, আবার চেষ্টা করুন |

## Content ও copyright

- Cambridge IELTS বা অন্য কোনো বইয়ের PDF, passage, প্রশ্ন বা audio এই repo-তে যোগ করবেন না, repo private হলেও। `.gitignore`-এ `*.pdf` থাকবে।
- বই থেকে নেওয়া হয়েছে শুধু কাঠামোর হিসাব (PRD, অংশ 5)।
- সব test নতুন লেখা। বাইরের উৎসের নাম ও licence **Credits** page-এ থাকবে।
- নিজের বইয়ের test-এর score **Book Score Log**-এ রাখুন।

## Score নিয়ে

App-এর band অনুমান, অফিসিয়াল ফল নয়। Writing ও Speaking-এর band AI দেয়, তাই সেটা range হিসেবে দেখানো হয়।

এই app IELTS, British Council, IDP বা Cambridge-এর সাথে যুক্ত নয় এবং তাদের অনুমোদিত নয়।
