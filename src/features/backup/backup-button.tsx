"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { type Lang, pick } from "@/lib/i18n";

import { saveBackup } from "./save";

export function BackupButton({ lang, today, plain = false }: { lang: Lang; today: string; plain?: boolean }) {
  const router = useRouter();
  const [state, setState] = useState<"ready" | "busy" | "saved" | "failed">("ready");

  async function save() {
    setState("busy");
    const saved = await saveBackup(today);
    setState(saved ? "saved" : "failed");
    if (saved) router.refresh();
  }

  return (
    <div>
      <button type="button" className={`button ${plain ? "button-plain" : "button-main"}`} disabled={state === "busy"} onClick={save}>
        {state === "busy"
          ? pick(lang, { en: "Getting it ready...", bn: "তৈরি হচ্ছে..." })
          : pick(lang, { en: "Save a backup", bn: "Backup নামান" })}
      </button>
      <p role="status" className={state === "failed" ? "mt-2 text-wrong" : "mt-2 text-soft empty:mt-0"}>
        {state === "saved" && pick(lang, { en: "Saved. Keep the file somewhere safe, such as Google Drive.", bn: "নেমেছে। File-টা নিরাপদ জায়গায় রাখুন, যেমন Google Drive।" })}
        {state === "failed" && pick(lang, { en: "The backup was not saved. Check the connection and try again.", bn: "Backup নামেনি। Internet দেখে আবার চেষ্টা করুন।" })}
      </p>
    </div>
  );
}
