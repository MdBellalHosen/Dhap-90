"use client";

export default function ErrorPage({ retry }: { retry: () => void }) {
  return (
    <main className="mx-auto max-w-prose px-5 py-16">
      <h1 className="text-3xl font-bold">This page did not load</h1>
      <p lang="bn" className="text-xl font-semibold">
        Page-টা খোলেনি
      </p>
      <p className="mt-3">
        The database may have been asleep. Try again. If it keeps happening, check DATABASE_URL in Vercel and that npm run
        db:migrate has been run.
      </p>
      <p lang="bn" className="text-soft">
        Database হয়তো ঘুমিয়ে ছিল। আবার চেষ্টা করুন। বারবার হলে Vercel-এ DATABASE_URL দেখুন, আর npm run db:migrate চালানো হয়েছে
        কিনা দেখুন।
      </p>
      <button type="button" onClick={() => retry()} className="button button-main mt-5">
        Try again
      </button>
    </main>
  );
}
