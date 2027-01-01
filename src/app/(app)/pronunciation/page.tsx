import { SOUNDS, STRESS } from "@content/labs/sounds";
import type { Metadata } from "next";

import { Bi } from "@/components/bi";
import { SetList } from "@/features/labs/list";
import { getResults } from "@/features/results/queries";
import { requireUser } from "@/lib/auth/session";
import { num, pick } from "@/lib/i18n";
import { getLang } from "@/lib/prefs";

export const metadata: Metadata = { title: "Pronunciation Lab" };

export default async function PronunciationPage() {
  const user = await requireUser();
  const [lang, results] = await Promise.all([getLang(), getResults(user.id, "sounds")]);
  return (
    <div className="max-w-3xl">
      <h1 className="text-4xl font-bold">Pronunciation Lab</h1>
      <p className="mt-3 max-w-prose">
        <Bi
          lang={lang}
          text={{
            en: "You do not need a British accent. You need every word to be clear. First learn to hear the difference, then to make it.",
            bn: "British উচ্চারণ লাগবে না। লাগবে প্রতিটা শব্দ পরিষ্কার হওয়া। আগে তফাতটা কানে ধরুন, তারপর মুখে আনুন।",
          }}
        />
      </p>
      <SetList
        lang={lang}
        items={[
          ...SOUNDS.map((set) => ({
            href: `/pronunciation/${set.id}`,
            title: set.title,
            about: set.pairs.slice(0, 3).map((pair) => pair.join(", ")).join("; "),
            result: results.get(set.id),
          })),
          {
            href: "/pronunciation/stress",
            title: { en: "The strong part of a word", bn: "শব্দের কোন অংশে জোর" },
            about: pick(lang, { en: `${STRESS.length} words`, bn: `${num("bn", STRESS.length)}টা শব্দ` }),
            result: results.get("stress"),
          },
        ]}
      />
      <p className="mt-6 max-w-prose text-soft">
        <Bi
          lang={lang}
          text={{
            en: "These pairs are the usual ones for Bangla speakers, not a diagnosis of you. After a Speaking test, the result names the words that were hard to understand in your own voice. The voice here is made by a computer.",
            bn: "এগুলো বাংলাভাষীদের সাধারণ জোড়া, আপনার নিজের পরীক্ষা নয়। Speaking test-এর ফলে দেখবেন আপনার কণ্ঠে কোন শব্দ বুঝতে কষ্ট হয়েছে। এখানকার কণ্ঠ computer-এর তৈরি।",
          }}
        />
      </p>
    </div>
  );
}
