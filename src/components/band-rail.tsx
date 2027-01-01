import { band, type Lang, num, pick } from "@/lib/i18n";

const LOW = 4;
const HIGH = 9;
const TICKS = Array.from({ length: (HIGH - LOW) * 2 + 1 }, (_, i) => LOW + i / 2);

function position(value: number): string {
  return `${((value - LOW) / (HIGH - LOW)) * 100}%`;
}

/** The IELTS scale as a ruler, with the learner's target on it. */
export function BandRail({ lang, target }: { lang: Lang; target: number }) {
  const label = pick(lang, { en: `Target ${band(lang, target)}`, bn: `লক্ষ্য ${band(lang, target)}` });
  return (
    <div role="img" aria-label={label} className="px-3 pt-9 pb-7">
      <div className="relative h-5 border-b-2 border-ink">
        {TICKS.map((tick) => (
          <span
            key={tick}
            className={`absolute bottom-0 w-0.5 -translate-x-1/2 bg-ink ${Number.isInteger(tick) ? "h-5" : "h-2.5"}`}
            style={{ left: position(tick) }}
          >
            {Number.isInteger(tick) && (
              <span className="absolute top-6 left-1/2 -translate-x-1/2 text-sm text-soft">{num(lang, tick)}</span>
            )}
          </span>
        ))}
        <span
          className="rail-mark absolute bottom-0 h-8 w-1.5 -translate-x-1/2 rounded-t-full bg-marigold"
          style={{ left: position(target) }}
        >
          <span
            className="absolute -top-7 rounded bg-marigold px-1.5 text-sm font-semibold whitespace-nowrap text-on-marigold"
            style={target > 7 ? { right: "-0.5rem" } : { left: "-0.5rem" }}
          >
            {label}
          </span>
        </span>
      </div>
    </div>
  );
}
