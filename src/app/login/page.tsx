import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { BandRail } from "@/components/band-rail";
import { Bi } from "@/components/bi";
import { LanguageSwitch } from "@/components/language-switch";
import { DEFAULT_SETTINGS } from "@/features/settings/types";
import { getUser } from "@/lib/auth/session";
import { missingSettings } from "@/lib/env";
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
    <main className="mx-auto flex min-h-dvh max-w-3xl flex-col justify-center gap-8 px-5 py-10">
      <div>
        <h1 className="text-5xl font-bold sm:text-6xl">
          {lang === "bn" ? <span lang="bn">ধাপ ৯০</span> : "Dhap 90"}
        </h1>
        <p className="mt-2 max-w-prose text-lg">
          <Bi
            lang={lang}
            text={{
              en: "IELTS in 90 days of small steps, from zero.",
              bn: "শূন্য থেকে IELTS, ৯০ দিনে একটু একটু করে।",
            }}
          />
        </p>
      </div>
      <BandRail lang={lang} target={DEFAULT_SETTINGS.targetBand} />
      {missing.length > 0 ? <SetUp lang={lang} missing={missing} /> : <LoginForm lang={lang} />}
      <LanguageSwitch lang={lang} />
    </main>
  );
}
