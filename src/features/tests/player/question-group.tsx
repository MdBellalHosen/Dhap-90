"use client";

import { Fragment } from "react";

import { Bi } from "@/components/bi";
import type { Lang } from "@/lib/i18n";

import { Figure } from "../figures";
import { splitGaps } from "../gaps";
import type { Responses } from "../marking";
import type { PlayerGroup } from "../queries";
import type { Layout, Option } from "../types";
import { rangeOf } from "./range";

type Props = {
  group: PlayerGroup;
  responses: Responses;
  onAnswer: (answers: Record<number, string>) => void;
  onFocus: (number: number) => void;
  /** Null hides the Bangla, as in the real exam. */
  lang: Lang | null;
  /** Questions that stay as they are: on a second try, the ones that were right. */
  locked?: ReadonlySet<number>;
};

const TRUTH = {
  tfng: [
    ["TRUE", "if the statement agrees with the information"],
    ["FALSE", "if the statement contradicts the information"],
    ["NOT GIVEN", "if there is no information on this"],
  ],
  ynng: [
    ["YES", "if the statement agrees with the views of the writer"],
    ["NO", "if the statement contradicts the views of the writer"],
    ["NOT GIVEN", "if it is impossible to say what the writer thinks about this"],
  ],
} as const;

const LETTERED = new Set(["matching", "map", "match_info", "headings", "features", "endings"]);

export function QuestionGroupView({ group, responses, onAnswer, onFocus, lang, locked }: Props) {
  const numbers = group.questions.map((question) => question.number);
  const headingId = `group-${group.id}`;
  const answer = (number: number, value: string) => onAnswer({ [number]: value });
  const controls = { group, responses, answer, onFocus, locked };
  const truth = group.type === "tfng" || group.type === "ynng" ? TRUTH[group.type] : null;
  const showTitle = group.title && group.type !== "mcq_multi";

  return (
    <section aria-labelledby={headingId} className="border-t border-line pt-6 first:border-0 first:pt-0">
      <h3 id={headingId} className="text-[1.15em] font-bold">
        {rangeOf(numbers)}
      </h3>
      <p className="mt-1">
        {lang ? <Bi lang={lang} text={group.instruction} /> : <span lang="en">{group.instruction.en}</span>}
      </p>

      {truth && (
        <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1">
          {truth.map(([word, meaning]) => (
            <Fragment key={word}>
              <dt className="font-semibold">{word}</dt>
              <dd>{meaning}</dd>
            </Fragment>
          ))}
        </dl>
      )}

      {group.layout.kind === "list" && group.layout.figure && (
        <div className="mt-4">
          <Figure id={group.layout.figure} />
        </div>
      )}

      {(LETTERED.has(group.type) || group.type === "summary_bank") &&
        group.options?.some((option) => option.text) && (
          <OptionBox options={group.options} wide={group.type === "summary_bank"} />
        )}

      {showTitle && <h4 className="mt-5 font-bold">{group.title}</h4>}

      <div className="mt-4">
        {group.layout.kind === "list" ? (
          <QuestionList {...controls} onAnswer={onAnswer} />
        ) : (
          <GapLayout {...controls} layout={group.layout} />
        )}
      </div>
    </section>
  );
}

function OptionBox({ options, wide }: { options: Option[]; wide: boolean }) {
  return (
    <ul
      className={`mt-4 rounded-lg border border-line bg-sheet px-4 py-3 ${wide ? "grid grid-cols-2 gap-x-6 gap-y-1 sm:grid-cols-4" : "grid gap-1"}`}
    >
      {options.map((option) => (
        <li key={option.key} className="flex gap-3">
          <span className="min-w-6 font-semibold">{option.key}</span>
          <span>{option.text}</span>
        </li>
      ))}
    </ul>
  );
}

type Controls = {
  group: PlayerGroup;
  responses: Responses;
  answer: (number: number, value: string) => void;
  onFocus: (number: number) => void;
  locked?: ReadonlySet<number>;
};

function Gap({ number, group, responses, answer, onFocus, locked }: Controls & { number: number }) {
  const shared = {
    id: `q-${number}`,
    value: responses[number] ?? "",
    onFocus: () => onFocus(number),
    disabled: locked?.has(number),
    "aria-label": `Question ${number}`,
  };
  return (
    <span className="gap">
      <span aria-hidden="true" className="gap-number">
        {number}
      </span>
      {group.type === "summary_bank" ? (
        <select {...shared} onChange={(event) => answer(number, event.target.value)}>
          <option value="">Choose</option>
          {group.options?.map((option) => (
            <option key={option.key} value={option.key}>
              {option.key} {option.text}
            </option>
          ))}
        </select>
      ) : (
        <input
          {...shared}
          type="text"
          onChange={(event) => answer(number, event.target.value)}
          maxLength={80}
          autoComplete="off"
          autoCapitalize="off"
          autoCorrect="off"
          spellCheck={false}
        />
      )}
    </span>
  );
}

function GapText({ text, ...controls }: Controls & { text: string }) {
  return splitGaps(text).map((part, i) =>
    typeof part === "string" ? (
      <Fragment key={i}>{part}</Fragment>
    ) : (
      <Gap key={i} number={part} {...controls} />
    ),
  );
}

function GapLayout({ layout, ...controls }: Controls & { layout: Layout }) {
  switch (layout.kind) {
    case "notes":
      return (
        <div className="grid gap-4 rounded-lg border border-line bg-sheet p-4 leading-[2.4] sm:p-5">
          {layout.sections.map((section, i) => (
            <div key={i}>
              {section.heading && <h5 className="font-semibold">{section.heading}</h5>}
              <ul className={section.heading ? "list-disc pl-5" : ""}>
                {section.lines.map((line) => (
                  <li key={line}>
                    <GapText text={line} {...controls} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      );
    case "table":
      return (
        <div className="overflow-x-auto rounded-lg border border-line bg-sheet">
          <table className="w-full text-left leading-[2]">
            {layout.head && (
              <thead>
                <tr className="border-b-2 border-line">
                  {layout.head.map((cell) => (
                    <th key={cell} scope="col" className="px-4 py-2 font-semibold">
                      {cell}
                    </th>
                  ))}
                </tr>
              </thead>
            )}
            <tbody className="divide-y divide-line">
              {layout.rows.map((row) => (
                <tr key={row[0]}>
                  {row.map((cell, i) =>
                    i === 0 ? (
                      <th key={i} scope="row" className="px-4 py-2 align-top font-semibold">
                        {cell}
                      </th>
                    ) : (
                      <td key={i} className="min-w-40 px-4 py-2 align-top">
                        <GapText text={cell} {...controls} />
                      </td>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "flow":
      return (
        <ol className="grid justify-items-start">
          {layout.steps.map((step, i) => (
            <li key={step} className="grid w-full max-w-xl justify-items-center">
              {i > 0 && (
                <svg
                  viewBox="0 0 16 22"
                  aria-hidden="true"
                  className="h-6 w-4 fill-none stroke-soft stroke-2"
                >
                  <path d="M8 1 V20 M2 14 L8 20 L14 14" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
              <div className="w-full rounded-lg border border-line bg-sheet px-4 py-2 leading-[2.2]">
                <GapText text={step} {...controls} />
              </div>
            </li>
          ))}
        </ol>
      );
    case "text":
      return (
        <div className="grid gap-4 rounded-lg border border-line bg-sheet p-4 leading-[2.4] sm:p-5">
          {layout.paragraphs.map((paragraph) => (
            <p key={paragraph}>
              <GapText text={paragraph} {...controls} />
            </p>
          ))}
        </div>
      );
    case "list":
      return null;
  }
}

const TRUTH_WORDS = { tfng: ["TRUE", "FALSE", "NOT GIVEN"], ynng: ["YES", "NO", "NOT GIVEN"] };

function QuestionList({ onAnswer, ...controls }: Controls & { onAnswer: Props["onAnswer"] }) {
  const { group, responses, answer, onFocus, locked } = controls;
  if (group.type === "mcq_multi")
    return <ChooseSeveral group={group} responses={responses} onAnswer={onAnswer} onFocus={onFocus} locked={locked} />;

  return (
    <ol className="grid gap-5">
      {group.questions.map((question) => {
        const { number } = question;
        const label = `q-${number}-text`;
        const choices: Option[] | null =
          group.type === "tfng" || group.type === "ynng"
            ? TRUTH_WORDS[group.type].map((word) => ({ key: word, text: "" }))
            : question.options;

        if (choices) {
          const inline = choices.every((choice) => !choice.text);
          return (
            <li key={number} className="flex gap-3">
              <span className="min-w-7 font-bold">{number}</span>
              <div role="radiogroup" aria-labelledby={label} id={`q-${number}`} className="grow">
                <p id={label}>{question.prompt}</p>
                <div className={`mt-2 ${inline ? "flex flex-wrap gap-2" : "grid gap-1"}`}>
                  {choices.map((choice) => (
                    <label key={choice.key} className="choice">
                      <input
                        type="radio"
                        name={`question-${number}`}
                        value={choice.key}
                        checked={responses[number] === choice.key}
                        disabled={locked?.has(number)}
                        onChange={() => answer(number, choice.key)}
                        onFocus={() => onFocus(number)}
                      />
                      <span className={choice.text ? "font-semibold" : ""}>{choice.key}</span>
                      {choice.text && <span>{choice.text}</span>}
                    </label>
                  ))}
                </div>
              </div>
            </li>
          );
        }

        if (LETTERED.has(group.type)) {
          // With only letters to choose from, keep the box close to the words.
          const narrow = group.type === "map";
          return (
            <li key={number} className={`flex flex-wrap items-center gap-x-3 gap-y-2 ${narrow ? "max-w-sm" : ""}`}>
              <span className="min-w-7 font-bold">{number}</span>
              <label htmlFor={`q-${number}`} className={`min-w-0 grow ${narrow ? "basis-24" : "basis-52"}`}>
                {question.prompt}
              </label>
              <select
                id={`q-${number}`}
                value={responses[number] ?? ""}
                disabled={locked?.has(number)}
                onChange={(event) => answer(number, event.target.value)}
                onFocus={() => onFocus(number)}
                className="field w-auto max-w-full shrink"
              >
                <option value="">Choose</option>
                {group.options?.map((option) => (
                  <option key={option.key} value={option.key}>
                    {option.text ? `${option.key}  ${option.text}` : option.key}
                  </option>
                ))}
              </select>
            </li>
          );
        }

        // Short answers and diagram labels
        return (
          <li key={number} className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <label htmlFor={`q-${number}`} className="min-w-0 grow basis-52">
              <span className="sr-only">Question {number}: </span>
              {question.prompt}
            </label>
            <Gap number={number} {...controls} />
          </li>
        );
      })}
    </ol>
  );
}

/** "Choose TWO letters": one list of boxes for two questions. */
function ChooseSeveral({ group, responses, onAnswer, onFocus, locked }: Omit<Props, "lang">) {
  const numbers = group.questions.map((question) => question.number);
  const chosen = numbers.map((number) => responses[number] ?? "").filter(Boolean);
  const full = chosen.length >= numbers.length;
  const closed = numbers.every((number) => locked?.has(number));

  function toggle(key: string) {
    const next = (chosen.includes(key) ? chosen.filter((other) => other !== key) : [...chosen, key]).sort();
    onAnswer(Object.fromEntries(numbers.map((number, i) => [number, next[i] ?? ""])));
  }

  return (
    <fieldset id={`q-${numbers[0]}`}>
      <legend>{group.title}</legend>
      {numbers.slice(1).map((number) => (
        <span key={number} id={`q-${number}`} />
      ))}
      <div className="mt-2 grid gap-1">
        {group.options?.map((option) => (
          <label key={option.key} className="choice">
            <input
              type="checkbox"
              checked={chosen.includes(option.key)}
              disabled={closed || (full && !chosen.includes(option.key))}
              onChange={() => toggle(option.key)}
              onFocus={() => onFocus(numbers[0]!)}
            />
            <span className="font-semibold">{option.key}</span>
            <span>{option.text}</span>
          </label>
        ))}
      </div>
      <p role="status" className="mt-2 text-soft">
        {chosen.length} of {numbers.length} chosen
      </p>
    </fieldset>
  );
}
