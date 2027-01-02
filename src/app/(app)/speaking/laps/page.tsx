import type { Metadata } from "next";
import Link from "next/link";

import { SetList } from "@/features/labs/list";
import { getBank } from "@/features/prompts/queries";
import { TOPICS } from "@/features/prompts/types";
import { getResults } from "@/features/results/queries";
import { requireUser } from "@/lib/auth/session";
import { pick } from "@/lib/i18n";
import { getLang } from "@/lib/prefs";

export const metadata: Metadata = { title: "Three laps" };

export default async function LapsPage() {
  const user = await requireUser();
  const [lang, bank, results] = await Promise.all([getLang(), getBank("speaking"), getResults(user.id, "laps")]);
  return (
    <div className="max-w-3xl">
      <Link href="/speaking" className="link">
        Speaking
      </Link>
      <h1 className="mt-2 text-3xl">{pick(lang, { en: "Three laps", bn: "তিন চক্কর" })}</h1>
      <p className="mt-2 max-w-prose">
        {pick(lang, {
          en: "Talk about one subject three times, each time with less time. Of everything you can do alone, this has the best proof behind it for speaking with fewer stops. The studies were small, and they used 4, 3 and 2 minutes.",
          bn: "একই বিষয়ে তিনবার বলুন, প্রতিবার কম সময়ে। একা একা করা যায় এমন সবকিছুর মধ্যে কম থেমে বলার জন্য এটার প্রমাণই সবচেয়ে ভালো। গবেষণাগুলো ছোট, আর তাতে ছিল ৪, ৩ আর ২ মিনিট।",
        })}
      </p>
      <SetList
        lang={lang}
        items={bank
          .filter((prompt) => prompt.body.kind === "card")
          .map((prompt) => ({
            href: `/speaking/laps/${prompt.id}`,
            title: prompt.title,
            about: pick(lang, TOPICS[prompt.topic]!),
            result: results.get(prompt.id),
          }))}
      />
    </div>
  );
}
