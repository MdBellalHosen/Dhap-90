import { Bi } from "@/components/bi";
import { band, type Lang, num, pick } from "@/lib/i18n";

import { wordsOf } from "../scoring/rules";
import type { Model } from "./types";

/** Answers of different levels beside each other, with what makes each one that level. */
export function ModelAnswers({ lang, models }: { lang: Lang; models: Model[] }) {
  return (
    <>
      <div className={`grid gap-x-8 gap-y-8 ${models.length > 1 ? "xl:grid-cols-[repeat(auto-fit,minmax(17rem,1fr))]" : ""}`}>
        {models.map((model) => (
          <article key={model.band} className="min-w-0">
            <h3 className="text-xl font-bold">
              {pick(lang, { en: `About band ${band(lang, model.band)}`, bn: `প্রায় band ${band(lang, model.band)}` })}
              <span className="ml-2 text-base font-normal text-soft">
                {pick(lang, {
                  en: `${wordsOf(model.text).length} words`,
                  bn: `${num("bn", wordsOf(model.text).length)} শব্দ`,
                })}
              </span>
            </h3>
            <p className="mt-1 mb-3">
              <Bi lang={lang} text={model.note} />
            </p>
            <p lang="en" className="reading max-w-prose whitespace-pre-wrap">
              {model.text}
            </p>
          </article>
        ))}
      </div>
      <p className="mt-5 max-w-prose text-soft">
        <Bi
          lang={lang}
          text={{
            en: "Written by AI to fit the public descriptors. No examiner has scored them, so the levels are an estimate.",
            bn: "অফিসিয়াল descriptor মিলিয়ে AI-এর লেখা। কোনো examiner এগুলোতে নম্বর দেননি, তাই level-টা আন্দাজ।",
          }}
        />
      </p>
    </>
  );
}
