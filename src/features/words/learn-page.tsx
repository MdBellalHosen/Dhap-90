import Link from "next/link";

import type { Place } from "@/features/plan/places";
import { type Lang, num, pick, type Text } from "@/lib/i18n";

import { KnownCheck } from "./known-check";
import { Learn } from "./learn";
import { getOtherMeanings, type getSetWords } from "./queries";
import { WordRows } from "./word-rows";

/** Twenty words to learn: those of a plan day, or a set of a deck. */
export async function LearnPage({
  lang,
  title,
  about,
  words,
  seed,
  next,
  here,
  checking,
}: {
  lang: Lang;
  title: Text;
  about?: Text;
  words: Awaited<ReturnType<typeof getSetWords>>;
  seed: number;
  next: Place;
  /** The address of this page. */
  here: string;
  /** The learner asked to be tested before learning. */
  checking: boolean;
}) {
  const others = await getOtherMeanings(words.map((word) => word.id));
  const fresh = words.filter((word) => word.step === null);
  const check = checking && fresh.length > 0;

  return (
    <div>
      <Link href="/words" className="link">
        {pick(lang, { en: "All words", bn: "সব শব্দ" })}
      </Link>
      <h1 className="mt-2 text-3xl">{pick(lang, title)}</h1>
      {about && <p className="mt-1 text-soft">{pick(lang, about)}</p>}
      {fresh.length >= 5 && (
        <p className="mt-2">
          <Link href={check ? here : `${here}?check=1`} className="link py-1">
            {check
              ? pick(lang, { en: "Learn all of them without the check", bn: "যাচাই ছাড়াই সব শিখব" })
              : pick(lang, { en: "I may know many of these: test me first", bn: "অনেকগুলো হয়তো জানি: আগে যাচাই করুন" })}
          </Link>
        </p>
      )}
      {here.startsWith("/words/set/") && (
        <p>
          <Link href={`/words/radio?set=${here.split("/").at(-1)}`} className="link py-1">
            {pick(lang, { en: "Only listen: Word Radio", bn: "শুধু শুনব: Word Radio" })}
          </Link>
        </p>
      )}
      <div className="mt-5">
        {check ? (
          <KnownCheck lang={lang} words={fresh} others={others} seed={seed + 7} back={here} />
        ) : (
          <Learn key={fresh.length === words.length ? "all" : "rest"} lang={lang} words={words} others={others} seed={seed} next={next}>
            <div className="max-w-3xl">
              <p className="mb-4">
                {pick(lang, {
                  en: "You have learnt all of these. They come back in your review by themselves.",
                  bn: "এগুলো সব শেখা হয়েছে। Review-তে নিজে থেকেই আবার আসবে।",
                })}
              </p>
              <WordRows lang={lang} words={words} />
              <Link href={next.href} className="button button-main mt-6">
                {pick(lang, next.text)}
              </Link>
            </div>
          </Learn>
        )}
      </div>
      {fresh.length > 0 && !check && (
        <details className="mt-10 max-w-3xl border-t border-line pt-3">
          <summary className="link min-h-10">
            {pick(lang, { en: `See all ${words.length} words in a list`, bn: `${num("bn", words.length)}টা শব্দ একসাথে দেখুন` })}
          </summary>
          <div className="mt-3">
            <WordRows lang={lang} words={words} />
          </div>
        </details>
      )}
    </div>
  );
}
