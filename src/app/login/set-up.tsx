"use client";

import { useActionState, useState } from "react";

import { Bi } from "@/components/bi";
import { SubmitButton } from "@/components/submit-button";
import { type Lang, pick } from "@/lib/i18n";

import { makeSettings } from "./actions";

/** Shown instead of the sign-in form until the app has its settings. */
export function SetUp({ lang, missing }: { lang: Lang; missing: string[] }) {
  const [state, action] = useActionState(makeSettings, { email: "" });
  const [copied, setCopied] = useState(false);
  const account = missing.some((name) => name !== "DATABASE_URL");

  return (
    <section className="grid max-w-prose gap-8">
      <div>
        <h2 className="text-2xl font-bold">{pick(lang, { en: "One last step: set up the app", bn: "শেষ ধাপ: app-টা প্রস্তুত করুন" })}</h2>
        <p className="mt-2">
          <Bi
            lang={lang}
            text={{
              en: `The app runs, but these settings are still missing: ${missing.join(", ")}.`,
              bn: `App চলছে, কিন্তু এই setting-গুলো এখনও নেই: ${missing.join(", ")}।`,
            }}
          />
        </p>
      </div>

      {missing.includes("DATABASE_URL") && (
        <div>
          <h3 className="text-lg font-semibold">{pick(lang, { en: "The database", bn: "Database" })}</h3>
          <p className="mt-1">
            <Bi
              lang={lang}
              text={{
                en: "In Vercel, open your project, then Storage, and create a Neon database on the free plan. Connect it to this project. Vercel fills in DATABASE_URL by itself.",
                bn: "Vercel-এ নিজের project খুলে Storage-এ যান, free plan-এ একটা Neon database বানান, আর এই project-এর সাথে জুড়ুন। DATABASE_URL Vercel নিজেই বসিয়ে দেবে।",
              }}
            />
          </p>
        </div>
      )}

      {account && !state.lines && (
        <form action={action} className="grid max-w-md gap-4">
          <div>
            <h3 className="text-lg font-semibold">{pick(lang, { en: "Your sign-in", bn: "আপনার login" })}</h3>
            <p className="mt-1">
              <Bi
                lang={lang}
                text={{
                  en: "Choose the email and password you want to sign in with. They are not stored here. You get back a few lines to paste into Vercel.",
                  bn: "যে email আর password দিয়ে ঢুকবেন তা ঠিক করুন। এখানে কিছু জমা থাকে না। Vercel-এ বসানোর জন্য কয়েকটা লাইন পাবেন।",
                }}
              />
            </p>
          </div>
          <label>
            <span className="mb-1 block font-semibold">Email</span>
            <input type="email" name="email" autoComplete="username" defaultValue={state.email} required className="field" />
          </label>
          <label>
            <span className="mb-1 block font-semibold">
              {pick(lang, { en: "New password, at least 10 characters", bn: "নতুন password, অন্তত ১০ অক্ষর" })}
            </span>
            <input type="password" name="password" autoComplete="new-password" minLength={10} required className="field" />
          </label>
          <label>
            <span className="mb-1 block font-semibold">{pick(lang, { en: "The same password again", bn: "একই password আবার" })}</span>
            <input type="password" name="again" autoComplete="new-password" minLength={10} required className="field" />
          </label>
          <p role="alert" className="font-semibold text-wrong">
            {state.error ? pick(lang, state.error) : ""}
          </p>
          <SubmitButton className="button button-main justify-self-start">
            {pick(lang, { en: "Make the lines", bn: "লাইনগুলো বানান" })}
          </SubmitButton>
        </form>
      )}

      {state.lines && (
        <div className="min-w-0">
          <h3 className="text-lg font-semibold">{pick(lang, { en: "Paste this into Vercel", bn: "এটা Vercel-এ বসান" })}</h3>
          <p className="mt-1">
            <Bi
              lang={lang}
              text={{
                en: "Copy all the lines. In Vercel, open your project, then Environment Variables, and paste them into the first Key box: Vercel sorts them by itself. Save, and redeploy. Then open this page again and sign in.",
                bn: "সব লাইন copy করুন। Vercel-এ নিজের project খুলে Environment Variables-এ গিয়ে প্রথম Key ঘরে paste করুন: Vercel নিজেই আলাদা করে নেয়। Save করে redeploy করুন। তারপর এই পাতা আবার খুলে login করুন।",
              }}
            />
          </p>
          <pre tabIndex={0} className="mt-3 overflow-x-auto rounded-lg border border-line bg-sheet p-4 text-sm">{state.lines}</pre>
          <button
            type="button"
            className="button button-main mt-3"
            onClick={() => void navigator.clipboard.writeText(state.lines!).then(() => setCopied(true), () => setCopied(false))}
          >
            {copied ? pick(lang, { en: "Copied", bn: "Copy হয়েছে" }) : pick(lang, { en: "Copy the lines", bn: "লাইনগুলো copy করুন" })}
          </button>
        </div>
      )}
    </section>
  );
}
