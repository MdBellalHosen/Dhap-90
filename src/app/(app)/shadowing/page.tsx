import { SHADOWING } from "@content/labs/shadowing";
import type { Metadata } from "next";

import { Bi } from "@/components/bi";
import { SetList } from "@/features/labs/list";
import { getResults } from "@/features/results/queries";
import { requireUser } from "@/lib/auth/session";
import { num, pick } from "@/lib/i18n";
import { getLang } from "@/lib/prefs";

export const metadata: Metadata = { title: "Shadowing" };

export default async function ShadowingPage() {
  const user = await requireUser();
  const [lang, results] = await Promise.all([getLang(), getResults(user.id, "shadowing")]);
  return (
    <div className="max-w-3xl">
      <h1 className="text-4xl font-bold">Shadowing</h1>
      <p className="mt-3 max-w-prose">
        <Bi
          lang={lang}
          text={{
            en: "Speak together with a voice, like its shadow. It trains rhythm and fluency at once. Five minutes a day is enough. Your recording stays on this page.",
            bn: "একটা কণ্ঠের সাথে সাথে বলুন, তার ছায়ার মতো। এতে ছন্দ আর সাবলীলতা একসাথে গড়ে। দিনে পাঁচ মিনিটই যথেষ্ট। Recording এই page-এই থাকে।",
          }}
        />
      </p>
      <SetList
        lang={lang}
        items={SHADOWING.map((talk) => ({
          href: `/shadowing/${talk.id}`,
          title: talk.title,
          about: pick(lang, {
            en: `${talk.level}, ${talk.lines.length} sentences`,
            bn: `${talk.level}, ${num("bn", talk.lines.length)}টা sentence`,
          }),
          result: results.get(talk.id),
        }))}
      />
    </div>
  );
}
