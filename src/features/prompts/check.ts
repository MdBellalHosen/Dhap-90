import { wordsOf } from "@/features/scoring/rules";
import type { Problem } from "@/features/tests/check";
import type { Text } from "@/lib/i18n";

import { type Chart, type Prompt, TASK_RULES, TOPICS } from "./types";

const BANGLA = /[\u0980-\u09ff]/;

/** Finds mistakes in the writing and speaking tasks before a learner does. */
export function checkPrompt(prompt: Prompt): Problem[] {
  const problems: Problem[] = [];
  const report = (text: string, level: Problem["level"] = "error") => problems.push({ level, where: prompt.id, text });
  const both = (name: string, text: Text) => {
    if (!text.en.trim() || BANGLA.test(text.en)) report(`${name}: the English is missing or mixed`);
    if (!BANGLA.test(text.bn) && text.bn !== text.en) report(`${name}: no Bangla`);
  };

  both("Title", prompt.title);
  if (!TOPICS[prompt.topic]) report(`Unknown topic "${prompt.topic}"`);
  const { body } = prompt;

  if (body.kind === "writing") {
    both("Question", body.question);
    if (!prompt.form) report("No form");
    if (body.letter) {
      const { opening, points } = body.letter;
      if (!/^Dear .+,$/.test(opening)) report("The letter does not begin with Dear ...,");
      if (points.some((point) => !/^[a-z]/.test(point))) report("A point begins with a small letter: explain ...");
      if (!/Write a letter to .+ In your letter$/.test(body.question.en.replace(/\n/g, " "))) report("The question does not lead to the points");
      for (const model of body.models) if (!model.text.startsWith(opening)) report(`The band ${model.band} letter has another first line`);
    } else if (prompt.part === 1) {
      if (body.figures.length === 0) report("No picture");
      if (!body.overview) report("No overview");
    }
    if (body.overview) both("Overview", body.overview);
    for (const figure of body.figures) for (const text of checkChart(figure)) report(text);
    for (const model of body.models) {
      const count = wordsOf(model.text).length;
      const { words } = TASK_RULES[prompt.part];
      if (count < words) report(`The band ${model.band} model has ${count} words, ${words} are asked for`);
      if (count > words * 1.3) report(`The band ${model.band} model is long: ${count} words`, "warning");
    }
  } else {
    for (const question of body.questions) both("Question", question);
    if (body.kind === "topic" && body.questions.length !== 4) report("Part 1 topics have four questions");
    if (body.kind === "card") {
      both("Card", body.task);
      if (body.points.length !== 4 || !body.points[3]!.startsWith("and explain")) report("A card has three points and one to explain");
      if (body.questions.length < 4) report("Part 3 needs four questions or more");
      for (const model of body.models) {
        const count = wordsOf(model.text).length;
        if (count < 160 || count > 260) report(`The band ${model.band} talk has ${count} words, 160 to 260 fit in two minutes`);
      }
    }
  }
  if (body.kind !== "topic") for (const model of body.models) both(`Band ${model.band}`, model.note);
  return problems;
}

function checkChart(chart: Chart): string[] {
  const at = (text: string) => `${chart.title}: ${text}`;
  switch (chart.kind) {
    case "bar":
    case "line":
      return [
        ...chart.series.filter((one) => one.values.length !== chart.x.length).map((one) => at(`${one.name} has the wrong number of values`)),
        ...(chart.series.length > 5 ? [at("more than five colours")] : []),
      ];
    case "pie":
      return [
        ...chart.pies.filter((pie) => pie.values.length !== chart.labels.length).map((pie) => at(`${pie.name} has the wrong number of values`)),
        ...chart.pies.filter((pie) => pie.values.reduce((a, b) => a + b, 0) !== 100).map((pie) => at(`${pie.name} does not add up to 100`)),
        ...(chart.labels.length > 5 ? [at("more than five colours")] : []),
      ];
    case "table":
      return chart.rows.filter((row) => row.length !== chart.head.length).map((row) => at(`the row ${row[0]} is too long or too short`));
    case "process":
      return chart.steps.length < 5 ? [at("fewer than five stages")] : [];
    case "map":
      return chart.plans.flatMap((plan) =>
        plan.items.filter(({ at: [x, y, w, h] }) => x < 0 || y < 0 || x + w > 100 || y + h > 70).map((item) => at(`${item.label} is off the map`)),
      );
  }
}
