"use client";

import "./persona.css";
import "./command-palette.css";
import { useEffect, useId, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { cx } from "./cx";
import { nextIndex } from "./keys";

export interface PaletteCommand {
  /** Passed to onSelect. */
  id: string;
  /** What it does. */
  label: string;
  /** Printed after the label. Also searched. */
  group?: string;
  /** Extra words that should find it. */
  keywords?: string;
  /** Its shortcut, like "⌘B". Only printed. */
  keys?: string;
  /** Fills the star on the right while the command is lit: a Glyph, a Mask. */
  picture?: ReactNode;
}

export interface CommandBoxProps {
  "aria-label": string;
  /** Everything that can be run, best first. */
  commands: PaletteCommand[];
  /** Called with the id of the one that was run. */
  onSelect: (id: string) => void;
  placeholder?: string;
  /** Shown when nothing matches. */
  empty?: string;
  autoFocus?: boolean;
  className?: string;
}

/** The palette without its dialog, for a page of its own. */
export function CommandBox({ commands, onSelect, placeholder = "What now?", empty = "Nothing like that here. Try a shorter word.", autoFocus, className, "aria-label": label }: CommandBoxProps) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const list = useRef<HTMLUListElement>(null);
  const id = useId();
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const hits = commands.filter((command) => words.every((word) => `${command.label} ${command.group ?? ""} ${command.keywords ?? ""}`.toLowerCase().includes(word)));
  const lit = hits[Math.min(active, hits.length - 1)];

  function move(to: number) {
    setActive(to);
    // The list scrolls, never the page.
    const row = list.current?.children[to] as HTMLElement | undefined;
    if (list.current && row) list.current.scrollTop = row.offsetTop - list.current.clientHeight / 2 + row.offsetHeight / 2;
  }

  return (
    <div className={cx("persona-palette", className)}>
      <div className="persona-palette__ask">
        <input
          type="text"
          role="combobox"
          aria-label={label}
          aria-expanded="true"
          aria-controls={id}
          aria-autocomplete="list"
          aria-activedescendant={lit && `${id}-${lit.id}`}
          autoComplete="off"
          spellCheck={false}
          autoFocus={autoFocus}
          placeholder={placeholder}
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            move(0);
          }}
          onKeyDown={(event) => {
            if (event.key === "Enter" && !event.nativeEvent.isComposing && lit) {
              event.preventDefault();
              onSelect(lit.id);
            }
            if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return;
            event.preventDefault();
            move(nextIndex(event.key, Math.min(active, hits.length - 1), hits.length) ?? 0);
          }}
        />
      </div>
      <div className="persona-palette__body">
        <ul ref={list} id={id} role="listbox" aria-label={label}>
          {hits.map((command, i) => (
            <li
              key={command.id}
              id={`${id}-${command.id}`}
              role="option"
              aria-selected={command === lit}
              style={{ "--i": Math.min(i, 8) } as CSSProperties}
              onPointerMove={() => setActive(i)}
              onPointerDown={(event) => event.preventDefault()}
              onClick={() => onSelect(command.id)}
            >
              <span>{command.label}</span>
              {command.group && <small>{command.group}</small>}
              {command.keys && <kbd>{command.keys}</kbd>}
            </li>
          ))}
        </ul>
        {lit?.picture && (
          <div key={lit.id} className="persona-palette__star" aria-hidden="true">
            {lit.picture}
          </div>
        )}
        <p role="status">{hits.length === 0 ? empty : <span className="persona-sr">{hits.length} found</span>}</p>
      </div>
    </div>
  );
}

export interface CommandPaletteProps extends Omit<CommandBoxProps, "autoFocus"> {
  /** Shows the palette. Open it from a button, and from ⌘K if your page doesn't use that yet. */
  open: boolean;
  /** Called when it closes: Escape, a click outside, or a command. */
  onClose: () => void;
}

/** Type a few letters, hit Enter. Every command in one place. */
export function CommandPalette({ open, onClose, onSelect, ...rest }: CommandPaletteProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (open) dialog.current?.showModal();
    else dialog.current?.close();
  }, [open]);

  return (
    <dialog
      ref={dialog}
      className="persona-palette-dialog"
      aria-label={rest["aria-label"]}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      {open && (
        <CommandBox
          {...rest}
          autoFocus
          onSelect={(id) => {
            onClose();
            onSelect(id);
          }}
        />
      )}
    </dialog>
  );
}
