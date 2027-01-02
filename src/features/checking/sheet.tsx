import { Fragment } from "react";

import { Figure } from "@/features/tests/figures";
import { splitGaps } from "@/features/tests/gaps";
import { SKILL_NAMES } from "@/features/tests/labels";
import { rangeOf } from "@/features/tests/player/range";
import type { FullGroup, FullSection } from "@/features/tests/queries";
import { rightAnswer } from "@/features/tests/result/items";
import type { Layout, Option } from "@/features/tests/types";

/* A test on paper: first everything a person needs to solve it, then the key on a page of its own. */

/** "Listening Part 2: A day at Kingsmoor Farm" */
export function partName(section: FullSection): string {
  const name = section.skill === "language" ? "" : SKILL_NAMES[section.skill];
  const which = section.exam === "general" ? `General Training ${name}, Section ${section.partNo}` : name && `${name} Part ${section.partNo}`;
  return [which, section.title].filter(Boolean).join(": ");
}

export function SheetSection({ section }: { section: FullSection }) {
  const script = section.script?.flatMap((item) => (item.kind === "line" ? [item] : []));
  const alone = new Set(script?.map((line) => line.speaker)).size === 1;
  return (
    <section lang="en" className="mt-10 print:mt-6">
      <h2 className="border-b-2 border-ink pb-1 text-2xl font-bold print:text-xl">{partName(section)}</h2>
      {section.passage && (
        <div className="mt-4 grid max-w-prose gap-3 print:max-w-none">
          {section.passage.map((paragraph) => (
            <p key={paragraph.en}>
              {paragraph.label && <strong>{paragraph.label} </strong>}
              {paragraph.en}
            </p>
          ))}
        </div>
      )}
      {script && alone && (
        <div className="mt-4 grid max-w-prose gap-2 print:max-w-none">
          {script.map((line, i) => (
            <p key={i}>{line.en}</p>
          ))}
        </div>
      )}
      {script && !alone && (
        <dl className="mt-4 grid max-w-prose grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 print:max-w-none">
          {script.map((line, i) => (
            <Fragment key={i}>
              <dt className="font-semibold">{section.speakers?.[line.speaker] ?? line.speaker}</dt>
              <dd>{line.en}</dd>
            </Fragment>
          ))}
        </dl>
      )}
      {section.groups.map((group) => (
        <SheetGroup key={group.id} group={group} />
      ))}
    </section>
  );
}

function SheetGroup({ group }: { group: FullGroup }) {
  return (
    <div className="mt-6">
      <h3 className="break-after-avoid font-bold">{rangeOf(group.questions.map((question) => question.number))}</h3>
      <p>{group.instruction.en}</p>
      {group.layout.kind === "list" && group.layout.figure && (
        <div className="mt-3 max-w-lg break-inside-avoid">
          <Figure id={group.layout.figure} />
        </div>
      )}
      {group.title && <p className="mt-3 font-semibold">{group.title}</p>}
      {group.options?.some((option) => option.text) && <Choices options={group.options} />}
      <Blank layout={group.layout} />
      <ol className="mt-3 grid gap-3">
        {group.questions
          .filter((question) => question.prompt)
          .map((question) => (
            <li key={question.id} className="grid break-inside-avoid grid-cols-[2rem_1fr] gap-x-2">
              <span className="font-bold">{question.number}</span>
              <div>
                <p>{question.prompt}</p>
                {question.options && <Choices options={question.options} />}
              </div>
            </li>
          ))}
      </ol>
    </div>
  );
}

function Choices({ options }: { options: Option[] }) {
  return (
    <ul className="mt-1">
      {options.map((option) => (
        <li key={option.key}>
          <span className="inline-block min-w-7 font-semibold">{option.key}</span>
          {option.text}
        </li>
      ))}
    </ul>
  );
}

function Gaps({ text }: { text: string }) {
  return splitGaps(text).map((part, i) =>
    typeof part === "string" ? (
      <Fragment key={i}>{part}</Fragment>
    ) : (
      <span key={i} className="whitespace-nowrap">
        <strong>{part}</strong> ____________
      </span>
    ),
  );
}

function Blank({ layout }: { layout: Layout }) {
  switch (layout.kind) {
    case "notes":
      return layout.sections.map((part, i) => (
        <div key={i} className="mt-3">
          {part.heading && <h4 className="font-semibold">{part.heading}</h4>}
          {part.lines.map((text) => (
            <p key={text} className="mt-1">
              <Gaps text={text} />
            </p>
          ))}
        </div>
      ));
    case "table":
      return (
        <div className="mt-3 overflow-x-auto" tabIndex={0} role="group" aria-label="Table to complete">
          <table className="text-left">
            {layout.head && (
              <thead>
                <tr className="border-b border-ink">
                  {layout.head.map((cell) => (
                    <th key={cell} scope="col" className="py-1 pr-6 align-top font-semibold">
                      {cell}
                    </th>
                  ))}
                </tr>
              </thead>
            )}
            <tbody className="divide-y divide-line">
              {layout.rows.map((row, i) => (
                <tr key={i}>
                  {row.map((cell, at) => (
                    <td key={at} className="py-1.5 pr-6 align-top">
                      <Gaps text={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "flow":
      return (
        <ol className="mt-3 list-decimal pl-6">
          {layout.steps.map((step) => (
            <li key={step} className="mt-1 pl-1">
              <Gaps text={step} />
            </li>
          ))}
        </ol>
      );
    case "text":
      return layout.paragraphs.map((text) => (
        <p key={text} className="mt-3 max-w-prose leading-loose print:max-w-none">
          <Gaps text={text} />
        </p>
      ));
    case "list":
      return null;
  }
}

/** The right answers with their proof. Starts on a new sheet of paper, so the questions can be solved first. */
export function SheetKey({ sections }: { sections: FullSection[] }) {
  return sections.map((section) => (
    <div key={section.id} lang="en" className="mt-6">
      <h3 className="break-after-avoid font-bold">{partName(section)}</h3>
      <div className="overflow-x-auto" tabIndex={0} role="group" aria-label={`Answers, ${partName(section)}`}>
        <table className="mt-2 w-full min-w-xl text-left print:min-w-0 print:text-[0.875rem]">
          <thead>
            <tr className="border-b border-ink">
              <th scope="col" className="py-1 pr-3 font-semibold">
                No.
              </th>
              <th scope="col" className="py-1 pr-4 font-semibold">
                Answer
              </th>
              <th scope="col" className="py-1 pr-4 font-semibold">
                Words that prove it
              </th>
              <th scope="col" className="py-1 font-semibold">
                Why
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {section.groups.flatMap((group) =>
              group.questions.map((question) => (
                <tr key={question.id} className="break-inside-avoid align-top">
                  <th scope="row" className="py-1.5 pr-3 font-bold">
                    {question.number}
                  </th>
                  <td className="w-1/4 py-1.5 pr-4 font-semibold">{rightAnswer(section, question.number)}</td>
                  <td className="w-1/3 py-1.5 pr-4">{question.evidence}</td>
                  <td className="py-1.5">{question.explain.en}</td>
                </tr>
              )),
            )}
          </tbody>
        </table>
      </div>
    </div>
  ));
}
