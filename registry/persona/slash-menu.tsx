"use client";

import "./persona.css";
import "./slash-menu.css";
import { useRef, useState, type KeyboardEvent } from "react";
import { cx } from "./cx";
import { nextIndex } from "./keys";

export interface SlashMenuItem {
  /** Passed to onSelect. */
  id: string;
  /** The word on the slab. */
  label: string;
}

export interface SlashMenuProps {
  /** Top to bottom. */
  items: SlashMenuItem[];
  /** The chosen item. The highlight returns here when the pointer leaves. */
  value?: string;
  /** Called with the picked item's id. */
  onSelect: (id: string) => void;
  "aria-label": string;
  className?: string;
}

export function SlashMenu({ items, value, onSelect, className, "aria-label": label }: SlashMenuProps) {
  const chosen = Math.max(0, items.findIndex((item) => item.id === value));
  const [moved, setMoved] = useState<number | null>(null);
  const active = Math.min(moved ?? chosen, items.length - 1);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  function onKeyDown(event: KeyboardEvent) {
    const next = nextIndex(event.key, active, items.length);
    if (next === undefined) return;
    event.preventDefault();
    buttons.current[next]?.focus();
  }

  return (
    <ul
      role="menu"
      aria-label={label}
      className={cx("persona-menu", className)}
      onKeyDown={onKeyDown}
      onPointerLeave={() => setMoved(null)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setMoved(null);
      }}
    >
      {items.map((item, i) => (
        <li key={item.id} role="none">
          <button
            ref={(node) => {
              buttons.current[i] = node;
            }}
            type="button"
            role="menuitem"
            tabIndex={i === active ? 0 : -1}
            aria-current={item.id === value || undefined}
            data-active={i === active || undefined}
            onFocus={() => setMoved(i)}
            onPointerEnter={(event) => {
              if (event.pointerType === "mouse") setMoved(i);
            }}
            onClick={() => onSelect(item.id)}
          >
            {item.label}
          </button>
        </li>
      ))}
    </ul>
  );
}
