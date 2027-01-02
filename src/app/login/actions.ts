"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";

import type { FormState } from "@/features/plan/actions";
import { login, type LoginResult } from "@/lib/auth/login";
import { endSession, startSession } from "@/lib/auth/session";
import { setUpProblem, settingLines } from "@/lib/auth/set-up";
import { ConfigError, missingSettings } from "@/lib/env";
import type { Text } from "@/lib/i18n";

/** The form empties itself after every try, so the email is handed back to it. */
export type SignInState = FormState & { email: string };

export async function signIn(_previous: SignInState, form: FormData): Promise<SignInState> {
  const email = String(form.get("email") ?? "").slice(0, 200);
  const password = String(form.get("password") ?? "").slice(0, 200);
  const requestHeaders = await headers();
  const ip =
    requestHeaders.get("x-real-ip") ??
    requestHeaders.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    "unknown";

  let result: LoginResult;
  try {
    result = await login(email, password, ip);
  } catch (error) {
    if (error instanceof ConfigError) {
      const names = error.names.join(", ");
      return {
        email,
        error: {
          en: `The app is not set up yet. Check these settings, then redeploy: ${names}`,
          bn: `App এখনও প্রস্তুত নয়। এই setting-গুলো ঠিক করে আবার deploy করুন: ${names}`,
        },
      };
    }
    console.error("Sign-in failed:", error);
    return {
      email,
      error: {
        en: "The database did not answer. Try again in a few seconds. If it keeps happening, check DATABASE_URL in Vercel, then redeploy.",
        bn: "Database সাড়া দেয়নি। কয়েক সেকেন্ড পর আবার চেষ্টা করুন। বারবার হলে Vercel-এ DATABASE_URL দেখে redeploy করুন।",
      },
    };
  }

  if (!result.ok) {
    return {
      email,
      error:
        result.reason === "locked"
          ? {
              en: `Too many wrong tries. Sign-in opens again in ${result.minutes} min.`,
              bn: `অনেকবার ভুল হয়েছে। ${result.minutes} মিনিট পর আবার চেষ্টা করা যাবে।`,
            }
          : { en: "The email or password is wrong.", bn: "Email বা password ঠিক নয়।" },
    };
  }

  await startSession(result.uid, result.secret);
  redirect("/");
}

export async function signOut(): Promise<void> {
  await endSession();
  redirect("/login");
}

export type SetUpState = { email: string; lines?: string; error?: Text };

/**
 * Turns an email and a password into the settings for Vercel. Works only while the app has none of its own, and keeps
 * nothing: the password is not stored or logged, and only its hash goes back.
 */
export async function makeSettings(_previous: SetUpState, form: FormData): Promise<SetUpState> {
  const read = (name: string) => String(form.get(name) ?? "").slice(0, 200);
  const email = read("email").trim().toLowerCase();
  const password = read("password");
  if (!missingSettings().some((name) => name !== "DATABASE_URL")) {
    return { email, error: { en: "These settings are there already.", bn: "এই setting-গুলো আগেই বসানো আছে।" } };
  }
  const error = setUpProblem({ email, password, again: read("again") });
  if (error) return { email, error };
  return { email, lines: await settingLines(email, password) };
}
