"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";

import { type Lang, pick } from "@/lib/i18n";

import { parentOf, stepsBack } from "./back";
import { Mark } from "./weave";

const TRAIL = "dhap_trail";
const LONGEST = 50;

/** The pages of this visit, the one on the screen last. For browsers that do not tell it themselves. */
function readTrail(): string[] {
  try {
    return JSON.parse(sessionStorage.getItem(TRAIL) ?? "[]") as string[];
  } catch {
    return [];
  }
}
function keepTrail(trail: string[]) {
  try {
    sessionStorage.setItem(TRAIL, JSON.stringify(trail.slice(-LONGEST)));
  } catch {
    // Not allowed here: "Back" then goes one step up.
  }
}

/**
 * On the home screen of a phone the app has no bar of the browser, and so no way back. This is that way: to the page
 * the learner came from, at the place where they left it. With a mouse the browser has its own button.
 */
export function BackButton({ lang }: { lang: Lang }) {
  const path = usePathname();
  const router = useRouter();

  useEffect(() => {
    const trail = readTrail();
    const here = window.location.pathname + window.location.search;
    if (trail.at(-1) === here) return;
    // A swipe back takes the last page off again.
    keepTrail(trail.at(-2) === here ? trail.slice(0, -1) : [...trail, here]);
  }, [path]);

  if (path === "/") {
    return (
      <span className="flex items-center gap-2 font-wide text-xl md:hidden">
        <Mark className="size-5 text-brand" />
        {lang === "bn" ? "ধাপ ৯০" : "Dhap 90"}
      </span>
    );
  }

  function back() {
    if ("navigation" in window && window.navigation.currentEntry) {
      const opened = window.navigation.entries().slice(0, window.navigation.currentEntry.index + 1);
      const steps = stepsBack(opened.map((entry) => entry.url));
      // The browser brings back the page as it was, at the same height.
      if (steps) return window.history.go(-steps);
    } else {
      const trail = readTrail();
      const steps = stepsBack(trail);
      if (steps) {
        const kept = trail.slice(0, -steps);
        keepTrail(kept);
        return router.push(kept.at(-1)!);
      }
    }
    router.push(parentOf(path));
  }

  return (
    <button type="button" onClick={back} className="-ml-2 flex min-h-11 items-center gap-1 rounded-md pr-3 pl-1 font-semibold text-brand md:pointer-fine:hidden">
      <svg viewBox="0 0 24 24" aria-hidden="true" className="size-6 fill-none stroke-current stroke-[2.5]" strokeLinecap="round" strokeLinejoin="round">
        <path d="M15 5l-7 7 7 7" />
      </svg>
      {pick(lang, { en: "Back", bn: "ফিরুন" })}
    </button>
  );
}
