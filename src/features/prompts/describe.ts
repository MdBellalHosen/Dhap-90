import type { Chart, Place } from "./types";

/* A chart in words: for the AI, which does not see it, and for screen readers. */

const TONES: Record<Place["tone"], string> = {
  building: "building",
  water: "water",
  green: "green area",
  road: "road or path",
  open: "open land",
};

function where([left, top, width, height]: Place["at"]): string {
  const x = left + width / 2;
  const y = top + height / 2;
  const across = x < 34 ? "west" : x > 66 ? "east" : "";
  const down = y < 24 ? "north" : y > 46 ? "south" : "";
  return down + across || "centre";
}

export function describeChart(chart: Chart): string {
  switch (chart.kind) {
    case "bar":
    case "line": {
      const rows = chart.series.map(
        (series) => `${series.name}: ${chart.x.map((x, i) => `${x} ${series.values[i]}`).join(", ")}`,
      );
      return [`${chart.kind === "bar" ? "Bar chart" : "Line graph"}: ${chart.title} (${chart.unit}).`, ...rows].join("\n");
    }
    case "pie":
      return [
        `Pie chart: ${chart.title} (%).`,
        ...chart.pies.map((pie) => `${pie.name}: ${chart.labels.map((label, i) => `${label} ${pie.values[i]}`).join(", ")}`),
      ].join("\n");
    case "table":
      return [`Table: ${chart.title}.`, chart.head.join(" | "), ...chart.rows.map((row) => row.join(" | "))].join("\n");
    case "process":
      return [
        `Process: ${chart.title}${chart.cycle ? " (a cycle: the last stage leads back to the first)" : ""}.`,
        ...chart.steps.map((step, i) => `${i + 1}. ${step}`),
      ].join("\n");
    case "map":
      return [
        `Map: ${chart.title}.`,
        ...chart.plans.map(
          (plan) => `${plan.name}: ${plan.items.map((item) => `${item.label} (${TONES[item.tone]}, ${where(item.at)})`).join("; ")}`,
        ),
      ].join("\n");
  }
}
