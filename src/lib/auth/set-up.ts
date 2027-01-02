import { randomBytes } from "node:crypto";

import type { Text } from "@/lib/i18n";

import { hashPassword } from "./password";

export const SHORTEST_PASSWORD = 10;

type Wanted = { email: string; password: string; again: string };

/** What is wrong with the chosen email or password, or null. */
export function setUpProblem({ email, password, again }: Wanted): Text | null {
  // The lines are pasted as a .env file, where a quote or a # would cut the address short.
  if (!/^[^\s@=#"'`$\\]+@[^\s@=#"'`$\\]+$/.test(email)) {
    return { en: "Write a whole email address.", bn: "পুরো email ঠিকানা লিখুন।" };
  }
  if (password.length < SHORTEST_PASSWORD) {
    return {
      en: `The password needs at least ${SHORTEST_PASSWORD} characters.`,
      bn: "Password অন্তত ১০ অক্ষরের হতে হবে।",
    };
  }
  if (password !== again) return { en: "The two passwords are not the same.", bn: "দুই ঘরের password এক নয়।" };
  return null;
}

/** The settings to paste into Vercel, as the lines of a .env file. The password itself is not in them. */
export async function settingLines(email: string, password: string): Promise<string> {
  return [
    `ADMIN_EMAIL=${email}`,
    `ADMIN_PASSWORD_HASH=${await hashPassword(password)}`,
    `SESSION_SECRET=${randomBytes(32).toString("hex")}`,
    "APP_TIMEZONE=Asia/Dhaka",
  ].join("\n");
}
