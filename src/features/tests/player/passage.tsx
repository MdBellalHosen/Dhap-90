"use client";

import { useEffect, useRef, useState } from "react";

import { addHighlight, type Highlight, pieces } from "./progress";

type Props = {
  section: string;
  title: string;
  paragraphs: { label?: string; en: string }[];
  highlights: Highlight[];
  onChange: (highlights: Highlight[]) => void;
};

type Selected = { top: number; left: number; parts: Highlight[] };

/** Which letters of which paragraphs are selected. */
function readSelection(root: HTMLElement, section: string): Highlight[] {
  const selection = window.getSelection();
  if (!selection || selection.isCollapsed || selection.rangeCount === 0) return [];
  const range = selection.getRangeAt(0);
  return [...root.querySelectorAll<HTMLElement>("[data-paragraph]")].flatMap((element) => {
    if (!range.intersectsNode(element)) return [];
    const inside = document.createRange();
    inside.selectNodeContents(element);
    const before = inside.cloneRange();
    if (range.compareBoundaryPoints(Range.START_TO_START, inside) > 0) {
      inside.setStart(range.startContainer, range.startOffset);
    }
    if (range.compareBoundaryPoints(Range.END_TO_END, inside) < 0) {
      inside.setEnd(range.endContainer, range.endOffset);
    }
    before.setEnd(inside.startContainer, inside.startOffset);
    const start = before.toString().length;
    const text = inside.toString();
    if (!text.trim()) return [];
    return [
      { section, paragraph: Number(element.dataset.paragraph), start, end: start + text.length, note: "" },
    ];
  });
}

const same = (a: Highlight, b: Highlight) =>
  a.paragraph === b.paragraph && a.start === b.start && a.end === b.end;

export function Passage({ section, title, paragraphs, highlights, onChange }: Props) {
  const root = useRef<HTMLElement>(null);
  const [selected, setSelected] = useState<Selected | null>(null);
  const [open, setOpen] = useState<Highlight | null>(null);

  useEffect(() => {
    let timer = 0;
    function look() {
      window.clearTimeout(timer);
      // Wait until the finger or the mouse has stopped moving.
      timer = window.setTimeout(() => {
        const element = root.current;
        const parts = element ? readSelection(element, section) : [];
        if (!element || parts.length === 0) return setSelected(null);
        const box = window.getSelection()!.getRangeAt(0).getBoundingClientRect();
        const frame = element.getBoundingClientRect();
        setSelected({
          top: box.bottom - frame.top + 8,
          left: Math.min(Math.max(0, box.left - frame.left), Math.max(0, frame.width - 220)),
          parts,
        });
      }, 250);
    }
    document.addEventListener("selectionchange", look);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("selectionchange", look);
    };
  }, [section]);

  const mine = highlights.filter((highlight) => highlight.section === section);

  function add(withNote: boolean) {
    if (!selected) return;
    const next = selected.parts.reduce(addHighlight, highlights);
    onChange(next);
    window.getSelection()?.removeAllRanges();
    setSelected(null);
    if (withNote) {
      const first = selected.parts[0]!;
      setOpen(
        next.find(
          (one) =>
            one.section === section &&
            one.paragraph === first.paragraph &&
            one.start <= first.start &&
            one.end >= first.end,
        ) ?? null,
      );
    }
  }

  return (
    <article ref={root} lang="en" className="reading relative max-w-[72ch]">
      <h2 className="mb-4 font-sans text-[1.4em] leading-tight font-bold">{title}</h2>
      {paragraphs.map((paragraph, i) => (
        <div key={i} className={paragraph.label && paragraph.label.length > 2 ? `mb-4 ${i > 0 ? "mt-9" : ""}` : "mb-4 flex gap-4"}>
          {paragraph.label && <span className="block min-w-5 font-sans font-bold">{paragraph.label}</span>}
          <p data-paragraph={i}>
            {pieces(
              paragraph.en,
              mine.filter((highlight) => highlight.paragraph === i),
            ).map((piece, j) =>
              piece.mark ? (
                <mark
                  key={j}
                  className={`highlight ${piece.mark.note ? "highlight-noted" : ""}`}
                  onClick={() => {
                    if (window.getSelection()?.isCollapsed) setOpen(piece.mark);
                  }}
                >
                  {piece.text}
                </mark>
              ) : (
                piece.text
              ),
            )}
          </p>
        </div>
      ))}

      {mine.length > 0 && (
        <section aria-label="Your highlights" className="mt-8 border-t border-line pt-4 font-sans">
          <h3 className="font-bold">Your highlights</h3>
          <ul className="mt-2 grid gap-2">
            {mine.map((highlight) => (
              <li key={`${highlight.paragraph}-${highlight.start}`}>
                <button
                  type="button"
                  className="text-left underline decoration-line underline-offset-4"
                  onClick={() => setOpen(highlight)}
                >
                  {short(paragraphs[highlight.paragraph]!.en.slice(highlight.start, highlight.end))}
                </button>
                {highlight.note && <p className="whitespace-pre-wrap text-soft">{highlight.note}</p>}
              </li>
            ))}
          </ul>
        </section>
      )}

      {selected && (
        <div
          role="toolbar"
          aria-label="Selected text"
          // Pressing a button must not clear the selection first.
          onPointerDown={(event) => event.preventDefault()}
          className="absolute z-10 flex gap-1 rounded-lg border border-line bg-sheet p-1 font-sans"
          style={{ top: selected.top, left: selected.left }}
        >
          <button type="button" className="button min-h-10 px-3" onClick={() => add(false)}>
            Highlight
          </button>
          <button type="button" className="button min-h-10 px-3" onClick={() => add(true)}>
            Add a note
          </button>
        </div>
      )}

      {open && (
        <NoteDialog
          key={`${open.paragraph}-${open.start}-${open.end}`}
          highlight={open}
          text={paragraphs[open.paragraph]!.en.slice(open.start, open.end)}
          onClose={() => setOpen(null)}
          onSave={(note) =>
            onChange(
              highlights.map((one) => (one.section === section && same(one, open) ? { ...one, note } : one)),
            )
          }
          onRemove={() => onChange(highlights.filter((one) => !(one.section === section && same(one, open))))}
        />
      )}
    </article>
  );
}

function short(text: string): string {
  return text.length > 70 ? `${text.slice(0, 67).trimEnd()}...` : text;
}

function NoteDialog({
  highlight,
  text,
  onClose,
  onSave,
  onRemove,
}: {
  highlight: Highlight;
  text: string;
  onClose: () => void;
  onSave: (note: string) => void;
  onRemove: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [note, setNote] = useState(highlight.note);
  useEffect(() => dialog.current?.showModal(), []);

  return (
    <dialog ref={dialog} onClose={onClose} className="dialog font-sans" aria-labelledby="note-title">
      <h3 id="note-title" className="text-xl font-bold">
        Your note
      </h3>
      <p className="mt-2 text-soft">{short(text)}</p>
      <form method="dialog" className="mt-3 grid gap-4" onSubmit={() => onSave(note.trim())}>
        <textarea
          value={note}
          onChange={(event) => setNote(event.target.value)}
          rows={3}
          maxLength={500}
          aria-label="Note"
          className="field"
        />
        <div className="flex flex-wrap gap-3">
          <button type="submit" className="button button-main">
            Save note
          </button>
          <button
            type="button"
            className="button button-plain"
            onClick={() => {
              onRemove();
              dialog.current?.close();
            }}
          >
            Remove highlight
          </button>
        </div>
      </form>
    </dialog>
  );
}
