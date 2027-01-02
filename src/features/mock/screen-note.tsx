"use client";

import { useSyncExternalStore } from "react";

import { type Lang, pick } from "@/lib/i18n";

const PHONE = "(max-width: 767px)";
const watch = (change: () => void) => {
  const query = window.matchMedia(PHONE);
  query.addEventListener("change", change);
  return () => query.removeEventListener("change", change);
};

/** What a phone changes. Said before the test, not after it. */
export function ScreenNote({ lang }: { lang: Lang }) {
  const phone = useSyncExternalStore(
    watch,
    () => window.matchMedia(PHONE).matches,
    () => false,
  );
  if (!phone) return null;
  return (
    <p className="mt-5 max-w-prose border-l-4 border-accent pl-3">
      {pick(lang, {
        en: "You are on a phone. The real exam is on a computer, with a mouse and a keyboard, so Reading and Writing may take a little longer here. Turn off the word suggestions of your keyboard. Take your last two mocks on a laptop.",
        bn: "আপনি phone-এ আছেন। আসল পরীক্ষা হয় computer-এ, mouse আর keyboard দিয়ে, তাই Reading আর Writing-এ এখানে একটু বেশি সময় লাগতে পারে। Keyboard-এর শব্দ suggestion বন্ধ করুন। শেষ দুটো mock laptop-এ দিন।",
      })}
    </p>
  );
}
