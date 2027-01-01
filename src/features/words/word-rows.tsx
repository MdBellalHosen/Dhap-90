import { type Lang } from "@/lib/i18n";

import { WordHead } from "./question";
import type { QuizWord } from "./quiz";

/** Words under each other, with sound, meaning and example. */
export function WordRows({ lang, words, children }: { lang: Lang; words: QuizWord[]; children?: (word: QuizWord, i: number) => React.ReactNode }) {
  return (
    <ul className="divide-y divide-line border-y border-line">
      {words.map((word, i) => (
        <li key={word.id} className="grid gap-x-6 gap-y-2 py-4 sm:grid-cols-[15rem_1fr]">
          <WordHead lang={lang} word={word} />
          <div>
            <p lang="bn" className="text-xl font-semibold text-petrol">
              {word.bn}
            </p>
            {word.meaning && <p lang="en">{word.meaning}</p>}
            {word.example && (
              <p lang="en" className="text-soft">
                {word.example}
              </p>
            )}
            {children?.(word, i)}
          </div>
        </li>
      ))}
    </ul>
  );
}
