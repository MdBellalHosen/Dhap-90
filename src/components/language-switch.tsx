import { setLang } from "@/features/settings/actions";
import { type Lang, pick } from "@/lib/i18n";

import { Segmented } from "./segmented";

export function LanguageSwitch({ lang }: { lang: Lang }) {
  return (
    <Segmented
      label={pick(lang, { en: "Language", bn: "ভাষা" })}
      name="lang"
      value={lang}
      action={setLang}
      options={[
        { value: "en", label: "English", short: "EN", lang: "en" },
        { value: "bn", label: "বাংলা", lang: "bn" },
        { value: "both", label: pick(lang, { en: "Both", bn: "দুটোই" }) },
      ]}
    />
  );
}
