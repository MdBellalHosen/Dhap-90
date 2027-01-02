import { type Lang, pick } from "@/lib/i18n";

/** Shows that the microphone hears something. */
export function MicLevel({ value, lang }: { value: number; lang: Lang }) {
  return (
    <div
      role="img"
      aria-label={pick(lang, { en: "Microphone is on", bn: "Microphone চালু" })}
      className="flex h-8 items-center gap-1"
    >
      {[0.35, 0.6, 0.85, 1, 0.85, 0.6, 0.35].map((share, i) => (
        <span key={i} className="w-1.5 rounded-full bg-petrol" style={{ height: `${Math.max(12, Math.min(1, value * share * 1.6) * 100)}%` }} />
      ))}
    </div>
  );
}
