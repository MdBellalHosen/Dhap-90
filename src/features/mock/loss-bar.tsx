import { type Lang, num, pick, type Text } from "@/lib/i18n";

import type { Losses } from "./report";

const KINDS: { key: keyof Omit<Losses, "total">; name: Text; colour: string }[] = [
  { key: "careless", name: { en: "Right word, lost on spelling, s or length", bn: "শব্দ ঠিক, গেছে বানান, s বা বাড়তি শব্দে" }, colour: "var(--chart-1)" },
  { key: "knew", name: { en: "Right on the second try: you know this", bn: "দ্বিতীয়বারে ঠিক: এটা আপনি পারেন" }, colour: "var(--chart-2)" },
  { key: "blank", name: { en: "Left empty", bn: "ফাঁকা ছিল" }, colour: "var(--chart-3)" },
  { key: "rest", name: { en: "Wrong: this has to be learnt", bn: "ভুল: এগুলো শিখতে হবে" }, colour: "var(--chart-4)" },
];

/** Every lost mark as one piece of a bar. The list under it holds the same numbers. */
export function LossBar({ lang, losses, tried }: { lang: Lang; losses: Losses; /** A second try was made. */ tried: boolean }) {
  const shown = KINDS.filter((kind) => losses[kind.key] > 0);
  return (
    <div>
      <div aria-hidden="true" className="flex h-5 gap-0.5">
        {shown.map((kind) => (
          <span key={kind.key} className="first:rounded-l-sm last:rounded-r-sm" style={{ flexGrow: losses[kind.key], background: kind.colour }} />
        ))}
      </div>
      <ul className="mt-2 grid gap-1">
        {shown.map((kind) => (
          <li key={kind.key} className="flex items-baseline gap-2.5">
            <span aria-hidden="true" className="size-3 shrink-0 rounded-xs" style={{ background: kind.colour }} />
            <span className="grow">{pick(lang, kind.key === "rest" && !tried ? { en: "Wrong", bn: "ভুল" } : kind.name)}</span>
            <span className="font-semibold tabular-nums">{num(lang, losses[kind.key])}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
