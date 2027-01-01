import { TYPING } from "@content/labs/typing";
import type { Metadata } from "next";

import { Bi } from "@/components/bi";
import { SetList } from "@/features/labs/list";
import { getResults } from "@/features/results/queries";
import { requireUser } from "@/lib/auth/session";
import { num, pick } from "@/lib/i18n";
import { getLang } from "@/lib/prefs";

export const metadata: Metadata = { title: "Typing Trainer" };

export default async function TypingPage() {
  const user = await requireUser();
  const [lang, results] = await Promise.all([getLang(), getResults(user.id, "typing")]);
  return (
    <div className="max-w-3xl">
      <h1 className="text-4xl font-bold">Typing Trainer</h1>
      <p className="mt-3 max-w-prose">
        <Bi
          lang={lang}
          text={{
            en: "In the computer test you type about 400 words in an hour, and no program corrects your spelling. 20 to 30 words a minute with few mistakes is enough. Use a real keyboard, and keep your eyes on the screen.",
            bn: "Computer test-এ এক ঘণ্টায় প্রায় ৪০০ শব্দ type করতে হয়, আর কোনো program বানান ঠিক করে দেয় না। অল্প ভুলে মিনিটে ২০ থেকে ৩০ শব্দ যথেষ্ট। আসল keyboard ব্যবহার করুন, চোখ রাখুন পর্দায়।",
          }}
        />
      </p>
      <SetList
        lang={lang}
        items={TYPING.map((one) => {
          const result = results.get(one.id);
          const words = Math.round(one.text.length / 5);
          return {
            href: `/typing/${one.id}`,
            title: one.title,
            about: pick(lang, { en: `${one.level}, ${words} words`, bn: `${one.level}, ${num("bn", words)} শব্দ` }),
            note: result?.speed
              ? pick(lang, {
                  en: `${result.speed} words a minute, ${result.last}% right`,
                  bn: `মিনিটে ${num("bn", result.speed)} শব্দ, ${num("bn", result.last)}% ঠিক`,
                })
              : undefined,
          };
        })}
      />
    </div>
  );
}
