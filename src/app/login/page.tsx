import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { LanguageSwitch } from "@/components/language-switch";
import { Weave } from "@/components/weave";
import { getUser } from "@/lib/auth/session";
import { missingSettings } from "@/lib/env";
import { pick } from "@/lib/i18n";
import { getLang } from "@/lib/prefs";

import { LoginForm } from "./login-form";
import { SetUp } from "./set-up";

export const metadata: Metadata = { title: "Sign in" };

export default async function LoginPage() {
  // If the database is down, show the form. Signing in explains what is wrong.
  const user = await getUser().catch(() => null);
  if (user) redirect("/");
  const lang = await getLang();
  const missing = missingSettings();

  return (
    <main className="mx-auto flex min-h-dvh max-w-lg flex-col justify-center gap-7 px-4 py-8">
      <div className="cloth rounded-t-lg">
        <div className="p-5 sm:p-7">
          <h1 className="text-[clamp(2.5rem,2rem+3vw,3.5rem)] leading-tight">
            {lang === "bn" ? <span lang="bn">ধাপ ৯০</span> : "Dhap 90"}
          </h1>
          <p className="mt-1 mb-5 text-lg">
            {pick(lang, { en: "IELTS in 90 days of small steps, from zero.", bn: "শূন্য থেকে IELTS, ৯০ দিনে একটু একটু করে।" })}
          </p>
          <Weave days={Array.from({ length: 90 }, (_, i) => ({ dayNo: i + 1, done: false, test: (i + 1) % 7 === 0 || i === 89 }))} today={1} />
        </div>
        <div className="cloth-edge" aria-hidden="true" />
      </div>
      {missing.length > 0 ? <SetUp lang={lang} missing={missing} /> : <LoginForm lang={lang} />}
      <LanguageSwitch lang={lang} />
    </main>
  );
}
