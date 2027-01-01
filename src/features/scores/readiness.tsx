import { type Readiness, readinessFor } from "@/features/tests/bands";
import { type Lang, num, pick, type Text } from "@/lib/i18n";

const ZONES: { key: Readiness; from: number; to: number; text: Text }[] = [
  { key: "not_yet", from: 0, to: 19, text: { en: "Not yet", bn: "এখনও নয়" } },
  { key: "maybe", from: 19, to: 28, text: { en: "Maybe", bn: "হতে পারে" } },
  { key: "likely", from: 28, to: 40, text: { en: "Likely", bn: "সম্ভবত" } },
];

const ADVICE: Record<Readiness, Text> = {
  not_yet: {
    en: "Keep working through the plan before you book the exam.",
    bn: "পরীক্ষা book করার আগে plan ধরে আরও এগিয়ে যান।",
  },
  maybe: {
    en: "A fair result is possible. More practice would make it safer.",
    bn: "মোটামুটি ফল হতে পারে। আরও practice করলে নিশ্চিন্ত হওয়া যায়।",
  },
  likely: {
    en: "You are likely to get a good result.",
    bn: "ভালো ফল হওয়ার সম্ভাবনা বেশি।",
  },
};

/** The average of the last three tests, against the three levels the practice books use. */
export function ReadinessMeter({ lang, name, marks }: { lang: Lang; name: string; marks: number[] }) {
  const average = marks.reduce((sum, mark) => sum + mark, 0) / marks.length;
  const level = readinessFor(average);
  const shown = Math.round(average * 10) / 10;
  return (
    <div>
      <h3 className="text-xl font-bold">{name}</h3>
      <div
        role="img"
        aria-label={`${name}: ${shown} / 40, ${pick(lang, ZONES.find((zone) => zone.key === level)!.text)}`}
        className="relative mt-9 mb-7"
      >
        <div className="flex gap-0.5">
          {ZONES.map((zone) => (
            <div key={zone.key} className="relative" style={{ width: `${((zone.to - zone.from) / 40) * 100}%` }}>
              <div
                className={`h-4 first:rounded-l last:rounded-r ${zone.key === level ? "bg-petrol" : "bg-line"}`}
              />
              <span className={`absolute top-5 left-0 text-sm ${zone.key === level ? "font-semibold" : "text-soft"}`}>
                {pick(lang, zone.text)}
              </span>
            </div>
          ))}
        </div>
        <span
          className="absolute -top-2 h-8 w-1 -translate-x-1/2 rounded-full bg-ink"
          style={{ left: `${(average / 40) * 100}%` }}
        >
          <span
            className="absolute -top-6 text-sm font-semibold whitespace-nowrap"
            style={average > 20 ? { right: 0 } : { left: 0 }}
          >
            {num(lang, shown)} / {num(lang, 40)}
          </span>
        </span>
      </div>
      <p>{pick(lang, ADVICE[level])}</p>
    </div>
  );
}
