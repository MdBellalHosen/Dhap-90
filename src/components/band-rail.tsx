import { band, type Lang, num, pick } from "@/lib/i18n";

const LOW = 4;
const HIGH = 9;
const TICKS = Array.from({ length: (HIGH - LOW) * 2 + 1 }, (_, i) => LOW + i / 2);

/** A band under 4 stands at the left end: its label still gives the number. */
function position(value: number): number {
  return ((Math.min(Math.max(value, LOW), HIGH) - LOW) / (HIGH - LOW)) * 100;
}

/** Keeps a label inside the ruler near either end. */
function labelSide(value: number): React.CSSProperties {
  return value > 7 ? { right: "-0.5rem" } : { left: "-0.5rem" };
}

/**
 * The IELTS scale as a ruler: the learner's target above it, and where they are now below it.
 * With `previous`, the lower mark moves from the last result to this one.
 */
export function BandRail({
  lang,
  target,
  now,
  previous,
}: {
  lang: Lang;
  target: number;
  now?: number | null;
  previous?: number | null;
}) {
  const targetLabel = pick(lang, { en: `Target ${band(lang, target)}`, bn: `লক্ষ্য ${band(lang, target)}` });
  const nowLabel = now ? pick(lang, { en: `Now ${band(lang, now)}`, bn: `এখন ${band(lang, now)}` }) : null;
  const label = [nowLabel, targetLabel].filter(Boolean).join(", ");
  const from = previous ? position(previous) : 0;

  return (
    <div role="img" aria-label={label} className={`px-3 pt-9 ${now ? "pb-15" : "pb-7"}`}>
      <div className="relative h-5 border-b-2 border-ink">
        {TICKS.map((tick) => (
          <span
            key={tick}
            className={`absolute bottom-0 w-0.5 -translate-x-1/2 bg-ink ${Number.isInteger(tick) ? "h-5" : "h-2.5"}`}
            style={{ left: `${position(tick)}%` }}
          >
            {Number.isInteger(tick) && (
              <span className="absolute top-7 left-1/2 -translate-x-1/2 text-sm text-soft">{num(lang, tick)}</span>
            )}
          </span>
        ))}
        <span
          className="rail-mark absolute bottom-0 h-8 w-1.5 -translate-x-1/2 rounded-t-full bg-marigold"
          style={{ left: `${position(target)}%` }}
        >
          <span
            className="absolute -top-7 rounded bg-marigold px-1.5 text-sm font-semibold whitespace-nowrap text-on-marigold"
            style={labelSide(target)}
          >
            {targetLabel}
          </span>
        </span>
        {now && (
          <>
            <span
              className="rail-fill absolute top-full left-0 mt-0.5 h-1.5 bg-petrol"
              style={{ width: `${position(now)}%`, "--from": `${from}%` } as React.CSSProperties}
            />
            <span
              className="rail-now absolute top-full size-3 -translate-x-1/2"
              style={{ left: `${position(now)}%`, "--from": `${from}%` } as React.CSSProperties}
            >
              {/* A tag with its point up, below the numbers of the scale */}
              <span className="absolute top-7 left-1/2 size-3 -translate-x-1/2 rotate-45 bg-petrol" />
              <span
                className="absolute top-8 rounded bg-petrol px-1.5 text-sm font-semibold whitespace-nowrap text-on-petrol"
                style={labelSide(now)}
              >
                {nowLabel}
              </span>
            </span>
          </>
        )}
      </div>
    </div>
  );
}
