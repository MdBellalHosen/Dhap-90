import { LISTENING } from "@content/guide/skills";
import type { Metadata } from "next";
import Link from "next/link";

import { PrintButton } from "@/components/print-button";
import { Rules } from "@/features/guide/skill-parts";
import { requireUser } from "@/lib/auth/session";
import { pick } from "@/lib/i18n";
import { getLang } from "@/lib/prefs";

export const metadata: Metadata = { title: "Rules of Listening" };

export default async function ListeningRulesPage() {
  await requireUser();
  const lang = await getLang();
  return (
    <div className="max-w-3xl">
      <Link href="/listening" className="link print:hidden">
        Listening
      </Link>
      <h1 className="mt-2 text-3xl">{pick(lang, { en: "Rules of Listening", bn: "Listening-এর নিয়ম" })}</h1>
      <p className="mt-2 mb-7 max-w-prose">
        {pick(lang, {
          en: "Read them once, then choose one and use it in your next practice. One rule at a time becomes a habit.",
          bn: "একবার সব পড়ুন, তারপর একটা বেছে পরের practice-এ কাজে লাগান। একবারে একটা নিয়মই অভ্যাস হয়।",
        })}
      </p>
      <Rules lang={lang} guide={LISTENING} />
      <div className="mt-8 flex flex-wrap gap-3 print:hidden">
        <Link href="/listening" className="button button-main">
          {pick(lang, { en: "To the exercises", bn: "Exercise-এ যান" })}
        </Link>
        <PrintButton lang={lang} plain />
      </div>
    </div>
  );
}
