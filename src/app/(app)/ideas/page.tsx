import { IDEAS } from "@content/labs/ideas";
import type { Metadata } from "next";

import { Bi } from "@/components/bi";
import type { Idea } from "@/features/labs/types";
import { TOPICS } from "@/features/prompts/types";
import { requireUser } from "@/lib/auth/session";
import { type Lang, pick, type Text } from "@/lib/i18n";
import { getLang } from "@/lib/prefs";

export const metadata: Metadata = { title: "Idea Bank" };

export default async function IdeasPage() {
  await requireUser();
  const lang = await getLang();
  return (
    <div className="max-w-4xl">
      <h1 className="text-4xl font-bold">Idea Bank</h1>
      <p className="mt-3 max-w-prose">
        <Bi
          lang={lang}
          text={{
            en: "An idea needs three things: the point, the reason, and an example. Take one from here, change the example to one from your own life, and write it in your own words.",
            bn: "একটা ভাবনায় তিনটা জিনিস লাগে: মূল কথা, কারণ, আর উদাহরণ। এখান থেকে একটা নিন, উদাহরণটা নিজের জীবন থেকে দিন, আর নিজের ভাষায় লিখুন।",
          }}
        />
      </p>
      <nav aria-label={pick(lang, { en: "Topics", bn: "বিষয়" })} className="mt-5">
        <ul className="flex flex-wrap gap-x-5 gap-y-1">
          {IDEAS.map((one) => (
            <li key={one.topic}>
              <a href={`#${one.topic}`} className="link inline-flex min-h-9 items-center">
                {pick(lang, TOPICS[one.topic]!)}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <div className="mt-8 grid gap-14">
        {IDEAS.map((one) => (
          <section key={one.topic} id={one.topic} className="scroll-mt-4">
            <h2 className="text-2xl font-bold">{pick(lang, TOPICS[one.topic]!)}</h2>
            <p lang="en" className="mt-1 text-lg">
              {one.question}
            </p>
            <div className="mt-4 grid gap-x-10 gap-y-8 md:grid-cols-2">
              <Side lang={lang} name={{ en: "Yes", bn: "হ্যাঁ" }} ideas={one.yes} />
              <Side lang={lang} name={{ en: "No", bn: "না" }} ideas={one.no} />
            </div>
            <p className="mt-5">
              <span className="font-semibold">{pick(lang, { en: "Useful words: ", bn: "কাজের শব্দ: " })}</span>
              {one.words.map(([en, bn], i) => (
                <span key={en}>
                  {i > 0 && "; "}
                  <span lang="en">{en}</span>
                  {lang !== "en" && (
                    <span lang="bn" className="text-soft">
                      {" "}
                      ({bn})
                    </span>
                  )}
                </span>
              ))}
            </p>
          </section>
        ))}
      </div>
    </div>
  );
}

function Side({ lang, name, ideas }: { lang: Lang; name: Text; ideas: Idea[] }) {
  return (
    <div>
      <h3 className="border-b-2 border-ink pb-1 text-lg font-bold">{pick(lang, name)}</h3>
      <ul className="divide-y divide-line">
        {ideas.map((idea) => (
          <li key={idea.point.en} className="grid gap-2 py-4">
            <p className="text-lg font-semibold">
              <Bi lang={lang} text={idea.point} />
            </p>
            <p>
              <span className="text-soft">{pick(lang, { en: "Because ", bn: "কারণ: " })}</span>
              <Bi lang={lang} text={idea.because} />
            </p>
            <p>
              <span className="text-soft">{pick(lang, { en: "For example, ", bn: "যেমন: " })}</span>
              <Bi lang={lang} text={idea.example} />
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
