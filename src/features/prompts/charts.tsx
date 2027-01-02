import { Fragment } from "react";

import { describeChart } from "./describe";
import type { Chart, Place } from "./types";

/* The pictures of Writing Task 1, drawn from their numbers. English only, as in the exam. */

const COLORS = ["var(--chart-1)", "var(--chart-2)", "var(--chart-3)", "var(--chart-4)", "var(--chart-5)"];

export function ChartView({ chart }: { chart: Chart }) {
  return (
    <figure lang="en" className="min-w-0">
      <figcaption className="mb-2 text-center font-semibold text-balance">{chart.title}</figcaption>
      {chart.kind === "pie" ? (
        <Pies chart={chart} />
      ) : chart.kind === "table" ? (
        <Table head={chart.head} rows={chart.rows} />
      ) : chart.kind === "process" ? (
        <Process chart={chart} />
      ) : chart.kind === "map" ? (
        <Maps chart={chart} />
      ) : (
        <>
          <Legend names={chart.series.map((series) => series.name)} line={chart.kind === "line"} />
          {/* Small text would not be readable on a phone, so the chart scrolls there instead. */}
          <div className="overflow-x-auto" tabIndex={0} role="group" aria-label={chart.title}>
            <Axes chart={chart} />
          </div>
          <Numbers head={["", ...chart.x]} rows={chart.series.map((series) => [series.name, ...series.values.map(String)])} />
        </>
      )}
    </figure>
  );
}

function Legend({ names, line }: { names: string[]; line: boolean }) {
  if (names.length < 2) return null;
  return (
    <ul className="mb-2 flex flex-wrap justify-center gap-x-5 gap-y-1 text-[0.9375rem]">
      {names.map((name, i) => (
        <li key={name} className="flex items-center gap-2">
          <svg viewBox="0 0 24 12" aria-hidden="true" className="h-3 w-6">
            {line ? (
              <>
                <line x1="0" x2="24" y1="6" y2="6" stroke={COLORS[i]} strokeWidth="2.5" />
                <Mark shape={i} x={12} y={6} size={4.5} />
              </>
            ) : (
              <rect x="6" width="12" height="12" rx="2" fill={COLORS[i]} />
            )}
          </svg>
          {name}
        </li>
      ))}
    </ul>
  );
}

/** Every line has its own shape as well, so colour is never the only difference. */
function Mark({ shape, x, y, size }: { shape: number; x: number; y: number; size: number }) {
  const common = { fill: COLORS[shape], stroke: "var(--sheet)", strokeWidth: 1.5 };
  switch (shape % 5) {
    case 0:
      return <circle cx={x} cy={y} r={size} {...common} />;
    case 1:
      return <rect x={x - size} y={y - size} width={size * 2} height={size * 2} {...common} />;
    case 2:
      return <path d={`M${x} ${y - size * 1.25}l${size * 1.2} ${size * 2.1}h${-size * 2.4}z`} {...common} />;
    case 3:
      return <path d={`M${x} ${y - size * 1.35}l${size * 1.35} ${size * 1.35}l${-size * 1.35} ${size * 1.35}l${-size * 1.35} ${-size * 1.35}z`} {...common} />;
    default:
      return <path d={`M${x} ${y + size * 1.25}l${size * 1.2} ${-size * 2.1}h${-size * 2.4}z`} {...common} />;
  }
}

const W = 640;
const H = 330;
const LEFT = 56;
const RIGHT = 16;
const TOP = 26;
const BOTTOM = 52;

/** Steps of 1, 2, 2.5 or 5 that give four to seven lines. */
export function ticksFor(highest: number): number[] {
  const rough = highest / 5;
  const power = 10 ** Math.floor(Math.log10(rough));
  const step = [1, 2, 2.5, 5, 10].map((n) => n * power).find((n) => highest / n <= 6)!;
  return Array.from({ length: Math.ceil(highest / step - 1e-9) + 1 }, (_, i) => Number((i * step).toPrecision(6)));
}

/** Breaks a long name under the axis into short lines. */
function linesOf(name: string, most: number): string[] {
  const lines: string[] = [];
  for (const word of name.split(" ")) {
    const last = lines.at(-1);
    if (last !== undefined && last.length + word.length + 1 <= most) lines[lines.length - 1] = `${last} ${word}`;
    else lines.push(word);
  }
  return lines;
}

function Axes({ chart }: { chart: Extract<Chart, { kind: "bar" | "line" }> }) {
  const ticks = ticksFor(Math.max(...chart.series.flatMap((series) => series.values)));
  const top = ticks.at(-1)!;
  const inner = W - LEFT - RIGHT;
  const y = (value: number) => TOP + (1 - value / top) * (H - TOP - BOTTOM);
  const room = inner / chart.x.length;
  const middle = (i: number) => LEFT + room * (i + 0.5);
  const count = chart.series.length;
  const bar = Math.min(34, (room * 0.76) / count);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={describeChart(chart)} className="mx-auto w-full max-w-2xl min-w-[32rem]">
      <text x={4} y={14} className="fill-soft text-[13px]">
        {chart.unit}
      </text>
      {ticks.map((tick) => (
        <g key={tick}>
          <line x1={LEFT} x2={W - RIGHT} y1={y(tick)} y2={y(tick)} className={tick === 0 ? "stroke-ink" : "stroke-line"} />
          <text x={LEFT - 8} y={y(tick) + 4} textAnchor="end" className="fill-ink text-[13px]">
            {tick.toLocaleString("en-GB")}
          </text>
        </g>
      ))}
      {chart.x.map((name, i) => (
        <text key={name} x={middle(i)} y={H - BOTTOM + 18} textAnchor="middle" className="fill-ink text-[13px]">
          {linesOf(name, Math.max(8, Math.floor(room / 7.5))).map((line, j) => (
            <tspan key={line} x={middle(i)} dy={j === 0 ? 0 : 15}>
              {line}
            </tspan>
          ))}
        </text>
      ))}
      {chart.series.map((series, s) =>
        chart.kind === "bar" ? (
          <g key={series.name} fill={COLORS[s]}>
            {series.values.map((value, i) => {
              const x = middle(i) - (bar * count) / 2 + bar * s + 1;
              const width = bar - 2;
              const height = Math.max(0, y(0) - y(value));
              const r = Math.min(3, height);
              return (
                <path
                  key={i}
                  d={`M${x} ${y(0)}v${-(height - r)}q0 ${-r} ${r} ${-r}h${width - 2 * r}q${r} 0 ${r} ${r}v${height - r}z`}
                />
              );
            })}
          </g>
        ) : (
          <g key={series.name}>
            <polyline
              points={series.values.map((value, i) => `${middle(i)},${y(value)}`).join(" ")}
              fill="none"
              stroke={COLORS[s]}
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            {series.values.map((value, i) => (
              <Mark key={i} shape={s} x={middle(i)} y={y(value)} size={4.5} />
            ))}
          </g>
        ),
      )}
    </svg>
  );
}

/** For anyone who cannot read the picture. In the exam there is no such table. */
function Numbers({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <details className="mt-2 text-center">
      <summary className="link inline-block text-[0.9375rem]">Show the numbers as a table</summary>
      <div className="mt-2">
        <Table head={head} rows={rows} />
      </div>
    </details>
  );
}

function Table({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <div className="overflow-x-auto" tabIndex={0} role="group" aria-label="Table">
      <table className="mx-auto text-left text-base">
        <thead>
          <tr className="border-b-2 border-ink">
            {head.map((cell, i) =>
              // An empty corner is not a heading.
              cell ? (
                <th key={i} scope="col" className={`px-3 py-1.5 align-bottom font-semibold ${i > 0 ? "text-right" : ""}`}>
                  {cell}
                </th>
              ) : (
                <td key={i} />
              ),
            )}
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {rows.map((row) => (
            <tr key={row[0]}>
              {row.map((cell, i) =>
                i === 0 ? (
                  <th key={i} scope="row" className="px-3 py-1.5 font-normal">
                    {cell}
                  </th>
                ) : (
                  <td key={i} className="px-3 py-1.5 text-right tabular-nums">
                    {cell}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Pies({ chart }: { chart: Extract<Chart, { kind: "pie" }> }) {
  return (
    <>
      <Legend names={chart.labels} line={false} />
      <div className="flex flex-wrap justify-center gap-x-8 gap-y-4">
        {chart.pies.map((pie) => (
          <div key={pie.name} className="w-56 text-center">
            {chart.pies.length > 1 && <p className="font-semibold">{pie.name}</p>}
            <Pie labels={chart.labels} pie={pie} />
          </div>
        ))}
      </div>
    </>
  );
}

function Pie({ labels, pie }: { labels: string[]; pie: { name: string; values: number[] } }) {
  const total = pie.values.reduce((sum, value) => sum + value, 0);
  const point = (share: number, r: number) => {
    const angle = share * 2 * Math.PI - Math.PI / 2;
    return [110 + r * Math.cos(angle), 110 + r * Math.sin(angle)] as const;
  };
  const ends = pie.values.map((_, i) => pie.values.slice(0, i + 1).reduce((sum, value) => sum + value, 0) / total);
  return (
    <svg viewBox="0 0 220 220" role="img" aria-label={`${pie.name}: ${labels.map((label, i) => `${label} ${pie.values[i]}%`).join(", ")}`}>
      {pie.values.map((value, i) => {
        const from = ends[i - 1] ?? 0;
        const to = ends[i]!;
        const [x1, y1] = point(from, 84);
        const [x2, y2] = point(to, 84);
        const [tx, ty] = point((from + to) / 2, 99);
        return (
          <Fragment key={labels[i]}>
            <path
              d={`M110 110L${x1} ${y1}A84 84 0 ${to - from > 0.5 ? 1 : 0} 1 ${x2} ${y2}Z`}
              fill={COLORS[i]}
              stroke="var(--sheet)"
              strokeWidth="2"
            />
            <text x={tx} y={ty + 5} textAnchor="middle" className="fill-ink text-[13px] font-semibold">
              {value}%
            </text>
          </Fragment>
        );
      })}
    </svg>
  );
}

function Process({ chart }: { chart: Extract<Chart, { kind: "process" }> }) {
  return (
    <ol className="mx-auto flex max-w-2xl flex-wrap justify-center gap-y-3">
      {chart.steps.map((step, i) => (
        <li key={step} className="flex items-center">
          <span className="w-36 rounded-lg border-2 border-ink bg-sheet px-2 py-3 text-center text-[0.9375rem] leading-snug">{step}</span>
          {(i < chart.steps.length - 1 || chart.cycle) && (
            <svg viewBox="0 0 36 16" aria-hidden="true" className="mx-1 h-4 w-9 shrink-0 fill-none stroke-ink stroke-2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M2 8h30M26 2.5l6 5.5-6 5.5" />
            </svg>
          )}
        </li>
      ))}
      {chart.cycle && (
        <li className="flex items-center">
          <span className="w-36 px-2 py-3 text-center text-[0.9375rem] leading-snug text-soft">and back to: {chart.steps[0]}</span>
        </li>
      )}
    </ol>
  );
}

const FILLS: Record<Place["tone"], string> = {
  building: "var(--sheet)",
  water: "var(--brand-wash)",
  green: "var(--grass)",
  road: "var(--line)",
  open: "transparent",
};

function Maps({ chart }: { chart: Extract<Chart, { kind: "map" }> }) {
  return (
    <div className="grid justify-center gap-5 xl:grid-cols-2">
      {chart.plans.map((plan) => (
        <div key={plan.name} className="w-full max-w-lg">
          <p className="mb-1 text-center font-semibold">{plan.name}</p>
          <svg viewBox="0 0 400 280" role="img" aria-label={describeChart({ ...chart, plans: [plan] })} className="w-full border-2 border-ink bg-ground">
            {plan.items.map((item, i) => {
              const [x, y, w, h] = item.at.map((n) => n * 4) as [number, number, number, number];
              const tall = h > w * 1.8;
              const lines = tall ? [item.label] : linesOf(item.label, Math.max(4, Math.floor(w / 7.2)));
              return (
                <g key={i}>
                  <rect
                    x={x}
                    y={y}
                    width={w}
                    height={h}
                    rx={item.tone === "water" ? 10 : 2}
                    fill={FILLS[item.tone]}
                    className={item.tone === "building" ? "stroke-ink" : item.tone === "open" ? "stroke-soft" : "stroke-none"}
                    strokeWidth="2"
                    strokeDasharray={item.tone === "open" ? "6 4" : undefined}
                  />
                  <text
                    x={x + w / 2}
                    y={y + h / 2 + 4.5 - (lines.length - 1) * 7}
                    textAnchor="middle"
                    transform={tall ? `rotate(-90 ${x + w / 2} ${y + h / 2})` : undefined}
                    className="fill-ink text-[13px]"
                  >
                    {lines.map((line, j) => (
                      <tspan key={j} x={x + w / 2} dy={j === 0 ? 0 : 14}>
                        {line}
                      </tspan>
                    ))}
                  </text>
                </g>
              );
            })}
            <g className="stroke-ink fill-none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M384 34V12M379 18l5-7 5 7" />
            </g>
            <text x="384" y="48" textAnchor="middle" className="fill-ink text-[13px] font-semibold">
              N
            </text>
          </svg>
        </div>
      ))}
    </div>
  );
}
