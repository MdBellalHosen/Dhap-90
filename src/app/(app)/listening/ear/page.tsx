import type { Metadata } from "next";
import Link from "next/link";

import { Ear } from "@/features/gym/ear";
import { getLostMoments } from "@/features/gym/queries";
import { requireUser } from "@/lib/auth/session";
import { pick } from "@/lib/i18n";
import { getLang } from "@/lib/prefs";

export const metadata: Metadata = { title: "Your lost moments" };

export default async function EarPage() {
  const user = await requireUser();
  const [lang, items] = await Promise.all([getLang(), getLostMoments(user.id)]);
  return (
    <div className="max-w-3xl">
      <Link href="/listening" className="link">
        Listening
      </Link>
      <h1 className="mt-2 text-3xl">{pick(lang, { en: "Your lost moments", bn: "আপনার হারানো মুহূর্ত" })}</h1>
      <p className="mt-2 mb-6 max-w-prose">
        {pick(lang, {
          en: "Here are the seconds of your own tests where a mark was lost. Hear them up to three times and write the missing words. Then you know if it was your ear or the meaning.",
          bn: "নিজের test-এর যে মুহূর্তগুলোয় নম্বর গেছে সেগুলো এখানে। তিনবার পর্যন্ত শুনে বাদ দেওয়া শব্দগুলো লিখুন। তখন বোঝা যাবে সমস্যা কানে, না অর্থে।",
        })}
      </p>
      {items.length > 0 ? (
        <Ear lang={lang} items={items} back={{ href: "/listening", text: { en: "Back to Listening", bn: "Listening-এ ফিরুন" } }} />
      ) : (
        <p>
          {pick(lang, { en: "Nothing here yet: you have no wrong answers from a Listening test.", bn: "এখনও কিছু নেই: Listening test-এ আপনার কোনো ভুল জমা হয়নি।" })}{" "}
          <Link href="/practice/notes" className="link">
            {pick(lang, { en: "Take a drill first", bn: "আগে একটা drill করুন" })}
          </Link>
        </p>
      )}
    </div>
  );
}
