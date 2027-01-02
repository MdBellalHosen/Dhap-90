import { formatDate } from "@/lib/dates";
import { band, type Lang, num, pick, singleLang } from "@/lib/i18n";

const WIDTH = 360;
const HEIGHT = 190;
const LEFT = 26;
const RIGHT = 16;
const TOP = 22;
const BOTTOM = 26;

/**
 * One skill over time, oldest on the left. Every test takes the same room,
 * whatever the gap in days: what matters is the direction, test by test.
 */
export function HistoryChart({
  lang,
  name,
  points,
  target,
}: {
  lang: Lang;
  name: string;
  points: { key: string; date: string; band: number }[];
  target: number;
}) {
  const values = points.map((point) => point.band);
  const low = Math.max(0, Math.floor(Math.min(...values, target)) - 1);
  const high = Math.min(9, Math.ceil(Math.max(...values, target)));
  const x = (i: number) =>
    points.length === 1 ? WIDTH / 2 : LEFT + 12 + (i * (WIDTH - LEFT - RIGHT - 24)) / (points.length - 1);
  const y = (value: number) => TOP + ((high - value) / (high - low)) * (HEIGHT - TOP - BOTTOM);
  const grid = Array.from({ length: high - low + 1 }, (_, i) => low + i);
  // The end where the line is further from the target has room for its name.
  const labelLeft = Math.abs(values[0]! - target) > Math.abs(values.at(-1)! - target);
  const label = `${name}: ${points.map((point) => band("en", point.band)).join(", ")}`;

  return (
    <figure>
      <figcaption className="text-xl font-bold">{name}</figcaption>
      <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} role="group" aria-label={label} className="mt-1 w-full max-w-md">
        {grid.map((value) => (
          <g key={value}>
            <line x1={LEFT} x2={WIDTH - RIGHT} y1={y(value)} y2={y(value)} className="stroke-line" strokeWidth="1" />
            <text x={LEFT - 8} y={y(value) + 4} textAnchor="end" className="fill-soft text-[12px]">
              {num(lang, value)}
            </text>
          </g>
        ))}
        <line x1={LEFT} x2={WIDTH - RIGHT} y1={y(target)} y2={y(target)} className="stroke-accent" strokeWidth="3" />
        <polyline
          points={points.map((point, i) => `${x(i)},${y(point.band)}`).join(" ")}
          className="fill-none stroke-brand"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <text
          x={labelLeft ? LEFT + 4 : WIDTH - RIGHT}
          y={y(target) - 6}
          textAnchor={labelLeft ? "start" : "end"}
          strokeWidth="5"
          className="fill-ink stroke-ground text-[12px] font-semibold"
          style={{ paintOrder: "stroke" }}
        >
          {pick(lang, { en: `Target ${band(lang, target)}`, bn: `লক্ষ্য ${band(lang, target)}` })}
        </text>
        {points.map((point, i) => {
          const last = i === points.length - 1;
          const below = Math.abs(y(point.band) - y(target)) < 22;
          return (
            <g key={point.key} tabIndex={0} role="img" aria-label={`${formatDate(point.date, singleLang(lang))}, band ${band(lang, point.band)}`} className="group outline-none">
              <circle cx={x(i)} cy={y(point.band)} r="16" className="fill-transparent" />
              <circle
                cx={x(i)}
                cy={y(point.band)}
                r="5"
                className="fill-brand stroke-ground group-hover:stroke-ink group-focus-visible:stroke-ink"
                strokeWidth="2"
              />
              <text
                x={x(i)}
                y={y(point.band) + (below ? 20 : -11)}
                textAnchor="middle"
                className={`fill-ink text-[13px] font-semibold ${last ? "" : "opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100"}`}
              >
                {band(lang, point.band)}
              </text>
              <text
                x={Math.min(Math.max(x(i), LEFT + 60), WIDTH - RIGHT - 60)}
                y={HEIGHT - 6}
                textAnchor="middle"
                className="fill-soft text-[12px] opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100"
              >
                {formatDate(point.date, singleLang(lang))}
              </text>
            </g>
          );
        })}
      </svg>
    </figure>
  );
}
