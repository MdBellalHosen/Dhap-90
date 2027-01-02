import { examOf, type UserSettings } from "@/features/settings/types";
import { type Lang, pick } from "@/lib/i18n";

import { RailPicker } from "./rail-picker";

export function SettingsFields({ lang, settings }: { lang: Lang; settings: UserSettings }) {
  const lengths = [
    {
      value: "full",
      name: pick(lang, { en: "Full days", bn: "পূর্ণ দিন" }),
      detail: pick(lang, { en: "about 3 hours", bn: "প্রায় ৩ ঘণ্টা" }),
    },
    {
      value: "short",
      name: pick(lang, { en: "Short days", bn: "ছোট দিন" }),
      detail: pick(lang, { en: "about 90 minutes", bn: "প্রায় ৯০ মিনিট" }),
    },
  ] as const;

  const exams = [
    {
      value: "academic",
      name: "Academic",
      detail: pick(lang, { en: "for university, and for some professions", bn: "বিশ্ববিদ্যালয় আর কিছু পেশার জন্য" }),
    },
    {
      value: "general",
      name: "General Training",
      detail: pick(lang, { en: "usually for work or migration", bn: "সাধারণত কাজ বা অভিবাসনের জন্য" }),
    },
  ] as const;

  return (
    <>
      <fieldset>
        <legend className="mb-1 font-semibold">{pick(lang, { en: "Which IELTS", bn: "কোন IELTS" })}</legend>
        <p className="mb-2 max-w-prose text-soft">
          {pick(lang, {
            en: "Ask the place you are applying to. Only Reading and Writing Task 1 differ, and you can change it here at any time.",
            bn: "যেখানে আবেদন করবেন তাদের কাছে জেনে নিন। শুধু Reading আর Writing Task 1 আলাদা, আর এখানে যেকোনো সময় বদলাতে পারবেন।",
          })}
        </p>
        <Choices name="exam" options={exams} value={examOf(settings)} />
      </fieldset>

      <fieldset>
        <legend className="mb-1 font-semibold">{pick(lang, { en: "Target band", bn: "লক্ষ্যের band" })}</legend>
        <RailPicker lang={lang} value={settings.targetBand} />
      </fieldset>

      <fieldset>
        <legend className="mb-2 font-semibold">
          {pick(lang, { en: "Time you can give each day", bn: "প্রতিদিন কত সময় দিতে পারবেন" })}
        </legend>
        <Choices name="dayLength" options={lengths} value={settings.dayLength} />
      </fieldset>

      <label className="block">
        <span className="mb-1 block font-semibold">
          {pick(lang, { en: "Exam date, if you have booked", bn: "পরীক্ষার তারিখ, book করে থাকলে" })}
        </span>
        <input type="date" name="examDate" defaultValue={settings.examDate ?? ""} className="field sm:max-w-60" />
      </label>
    </>
  );
}

function Choices({
  name,
  options,
  value,
}: {
  name: string;
  options: readonly { value: string; name: string; detail: string }[];
  value: string;
}) {
  return (
    <div className="grid gap-2 sm:grid-cols-2">
      {options.map((option) => (
        <label
          key={option.value}
          className="flex min-h-14 items-center gap-3 rounded-lg border border-line bg-sheet px-4 py-2 has-checked:border-petrol has-checked:bg-petrol-wash"
        >
          <input
            type="radio"
            name={name}
            value={option.value}
            defaultChecked={value === option.value}
            className="size-5 shrink-0 accent-petrol"
          />
          <span>
            <span className="font-semibold">{option.name}</span> <span className="text-soft">{option.detail}</span>
          </span>
        </label>
      ))}
    </div>
  );
}
