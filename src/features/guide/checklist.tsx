"use client";

import { useOptimistic, useTransition } from "react";

import { Bi } from "@/components/bi";
import type { Lang } from "@/lib/i18n";

import { setReady } from "./actions";
import type { GuideStep } from "./types";

export function Checklist({ lang, step, ready }: { lang: Lang; step: GuideStep; ready: string[] }) {
  const [, startTransition] = useTransition();
  const [done, setDone] = useOptimistic(ready, (current, change: { key: string; done: boolean }) =>
    change.done ? [...current, change.key] : current.filter((one) => one !== change.key),
  );

  return (
    <ul className="mt-3 divide-y divide-line border-y border-line">
      {step.items.map((item) => {
        const key = `${step.id}/${item.id}`;
        return (
          <li key={key}>
            <label className="flex min-h-12 cursor-pointer gap-3 py-2.5">
              <input
                type="checkbox"
                checked={done.includes(key)}
                className="mt-1 size-5 shrink-0 accent-petrol"
                onChange={(event) => {
                  const next = event.target.checked;
                  startTransition(async () => {
                    setDone({ key, done: next });
                    await setReady(key, next);
                  });
                }}
              />
              <span className={done.includes(key) ? "text-soft" : ""}>
                <Bi lang={lang} text={item.text} />
              </span>
            </label>
          </li>
        );
      })}
    </ul>
  );
}
