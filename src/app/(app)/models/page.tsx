import type { Metadata } from "next";
import Link from "next/link";

import { Bi } from "@/components/bi";
import { getBank } from "@/features/prompts/queries";
import type { Prompt } from "@/features/prompts/types";
import { requireUser } from "@/lib/auth/session";
import { type Lang, num, pick, type Text } from "@/lib/i18n";
import { getLang } from "@/lib/prefs";

export const metadata: Metadata = { title: "Model answers" };

const modelsOf = (prompt: Prompt) => (prompt.body.kind === "topic" ? [] : prompt.body.models);

export default async function ModelsPage() {
  await requireUser();
  const [lang, writing, speaking] = await Promise.all([getLang(), getBank("writing"), getBank("speaking")]);
  const all = [...writing, ...speaking].filter((prompt) => modelsOf(prompt).length > 0);
  const beside = all.filter((prompt) => modelsOf(prompt).length > 1);
  return (
    <div className="grid max-w-3xl gap-10">
      <div>
        <h1 className="text-4xl font-bold">{pick(lang, { en: "Model answers", bn: "নমুনা উত্তর" })}</h1>
        <p className="mt-3 max-w-prose">
          <Bi
            lang={lang}
            text={{
              en: "Do not learn these by heart: examiners notice at once. Look for what the better answer does that the other one does not, and take one thing into your next essay.",
              bn: "এগুলো মুখস্থ করবেন না, examiner সাথে সাথে ধরে ফেলেন। ভালো উত্তরটা কী করছে যা অন্যটা করছে না সেটা খুঁজুন, আর পরের essay-তে একটা জিনিস কাজে লাগান।",
            }}
          />
        </p>
      </div>
      <List lang={lang} title={{ en: "Band 6, 7 and 8 beside each other", bn: "Band 6, 7 ও 8 পাশাপাশি" }} prompts={beside} />
      <List lang={lang} title={{ en: "One strong answer", bn: "একটা করে ভালো উত্তর" }} prompts={all.filter((prompt) => !beside.includes(prompt))} />
    </div>
  );
}

function List({ lang, title, prompts }: { lang: Lang; title: Text; prompts: Prompt[] }) {
  return (
    <section>
      <h2 className="text-2xl font-bold">{pick(lang, title)}</h2>
      <ul className="mt-3 divide-y divide-line border-y border-line">
        {prompts.map((prompt) => (
          <li key={prompt.id} className="py-2.5">
            <Link href={`/models/${prompt.id}`} className="link">
              {pick(lang, prompt.title)}
            </Link>
            <span className="block text-soft">
              {prompt.skill === "writing" ? `Writing Task ${num(lang, prompt.part)}` : "Speaking Part 2"}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
