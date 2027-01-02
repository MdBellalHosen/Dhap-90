import Link from "next/link";

import { percent } from "@/features/tests/labels";
import type { Accuracy } from "@/features/tests/queries";
import { type Lang, num, pick } from "@/lib/i18n";

import { STRATEGIES } from "./strategies";

/** The question types of one paper, those with the most marks first, and how well the learner does in each. */
export function TypeTable({ lang, skill, accuracy }: { lang: Lang; skill: "listening" | "reading"; accuracy: Accuracy[] }) {
  return (
    <table className="mt-3 w-full text-left max-[24rem]:text-[0.9375rem]">
      <thead>
        <tr className="border-b border-line align-bottom text-soft">
          <th scope="col" className="py-2 font-normal">
            {pick(lang, { en: "Type", bn: "ধরন" })}
          </th>
          <th scope="col" className="px-2 py-2 text-right font-normal">
            {pick(lang, { en: "Of the paper", bn: "Paper-এর কত" })}
          </th>
          <th scope="col" className="py-2 pl-2 text-right font-normal">
            {pick(lang, { en: "You", bn: "আপনি" })}
          </th>
        </tr>
      </thead>
      <tbody className="divide-y divide-line">
        {STRATEGIES.filter((strategy) => strategy.share[skill] !== undefined)
          .sort((a, b) => b.share[skill]! - a.share[skill]!)
          .map((strategy) => {
            const mine = accuracy.filter((row) => row.skill === skill && strategy.types.includes(row.type));
            const total = mine.reduce((sum, row) => sum + row.total, 0);
            const right = mine.reduce((sum, row) => sum + row.right, 0);
            const share = percent(right, total);
            return (
              <tr key={strategy.types[0]}>
                <th scope="row" className="py-1.5 font-normal">
                  <Link href={`/practice/${strategy.types[0]}`} className="link inline-flex min-h-10 items-center">
                    {pick(lang, strategy.name)}
                  </Link>
                </th>
                <td className="px-2 py-1.5 text-right tabular-nums">{num(lang, strategy.share[skill]!)}%</td>
                <td className={`py-1.5 pl-2 text-right font-semibold tabular-nums ${total > 0 && share < 70 ? "text-wrong" : ""}`}>
                  {total === 0 ? <span className="font-normal text-soft">{pick(lang, { en: "not tried", bn: "করা হয়নি" })}</span> : `${num(lang, share)}%`}
                </td>
              </tr>
            );
          })}
      </tbody>
    </table>
  );
}
