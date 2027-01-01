import type { FormState } from "@/features/plan/actions";
import { type Lang, pick } from "@/lib/i18n";

/** Kept mounted, so screen readers announce what appears in it. */
export function FormMessage({ lang, state }: { lang: Lang; state: FormState }) {
  return (
    <p
      role={state.error ? "alert" : "status"}
      className={state.error ? "font-semibold text-brick" : "font-semibold text-petrol"}
    >
      {state.error ? pick(lang, state.error) : state.saved ? pick(lang, { en: "Saved.", bn: "Save হয়েছে।" }) : ""}
    </p>
  );
}
