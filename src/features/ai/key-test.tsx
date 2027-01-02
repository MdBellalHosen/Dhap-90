"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";

import { Bi } from "@/components/bi";
import { type Lang, num, pick } from "@/lib/i18n";

import { testKeys } from "./actions";
import { SAYS, works } from "./findings";
import type { Probe } from "./probe";

const NAMES: Record<Probe["provider"], string> = { gemini: "Google Gemini", groq: "Groq", openrouter: "OpenRouter" };
const TASKS = {
  write: { en: "reading and answering", bn: "পড়া ও উত্তর দেওয়া" },
  listen: { en: "listening to a recording", bn: "recording শোনা" },
};

/** One service that says the same thing for several models is one line. */
function together(probes: Probe[]): [Probe, ...Probe[]][] {
  const groups = new Map<string, [Probe, ...Probe[]]>();
  for (const probe of probes) {
    const key = `${probe.provider} ${works(probe.finding) ? "ok" : probe.finding}`;
    const group = groups.get(key);
    if (group) group.push(probe);
    else groups.set(key, [probe]);
  }
  return [...groups.values()];
}

/** One press asks every service that has a key, and says in plain words what is wrong with it. */
export function KeyTest({ lang }: { lang: Lang }) {
  const router = useRouter();
  const [waiting, startTransition] = useTransition();
  const [probes, setProbes] = useState<Probe[] | null>(null);
  const [failed, setFailed] = useState(false);

  function run() {
    startTransition(async () => {
      setFailed(false);
      try {
        setProbes(await testKeys());
        router.refresh();
      } catch {
        setProbes(null);
        setFailed(true);
      }
    });
  }

  const good = probes?.filter((probe) => works(probe.finding)) ?? [];
  const can = (task: Probe["task"]) => good.some((probe) => probe.task === task);

  return (
    <div className="mt-5">
      <button type="button" className="button button-main" disabled={waiting} aria-busy={waiting} onClick={run}>
        {pick(lang, { en: "Test the keys", bn: "Key-গুলো পরীক্ষা করুন" })}
      </button>
      <p role="status" className="mt-3 max-w-prose font-semibold">
        {waiting && pick(lang, { en: "Asking every service. This can take half a minute.", bn: "সব service-কে জিজ্ঞেস করা হচ্ছে। আধা মিনিট লাগতে পারে।" })}
        {!waiting && failed && pick(lang, { en: "The test could not be finished. Try again.", bn: "পরীক্ষাটা শেষ করা যায়নি। আবার চেষ্টা করুন।" })}
        {!waiting &&
          probes &&
          pick(
            lang,
            can("write")
              ? can("listen")
                ? { en: "Writing scores, speaking scores and the chat can work.", bn: "Writing score, Speaking score আর chat, সবই চলতে পারবে।" }
                : {
                    en: "Writing scores and the chat can work. Speaking scores cannot, because no service could listen.",
                    bn: "Writing score আর chat চলতে পারবে। Speaking score পারবে না, কারণ কোনো service শুনতে পারেনি।",
                  }
              : { en: "No service can be used yet.", bn: "এখনও কোনো service ব্যবহার করা যাচ্ছে না।" },
          )}
      </p>
      {!waiting && probes && probes.length > 0 && (
        <ul className="mt-3 divide-y divide-line border-y border-line">
          {together(probes).map((group) => {
            const [{ provider, finding }] = group;
            const seconds = Math.max(0.1, Math.round(Math.max(...group.map((probe) => probe.ms)) / 100) / 10);
            const tasks = [...new Set(group.map((probe) => probe.task))].map((task) => pick(lang, TASKS[task]));
            return (
              <li key={`${provider} ${finding}`} className="py-3">
                <p>
                  <strong>{NAMES[provider]}</strong>{" "}
                  <span className="text-soft">
                    {[...new Set(group.map((probe) => probe.model))].join(", ")}: {tasks.join(pick(lang, { en: " and ", bn: " আর " }))}
                  </span>
                </p>
                <p className={works(finding) ? "text-petrol" : "max-w-prose text-brick"}>
                  {works(finding) ? (
                    pick(lang, { en: `${SAYS.ok.en}, ${seconds} seconds`, bn: `${SAYS.ok.bn}, ${num("bn", seconds)} সেকেন্ড` })
                  ) : (
                    <Bi lang={lang} text={SAYS[finding]} second="block text-[0.9em]" />
                  )}
                </p>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
