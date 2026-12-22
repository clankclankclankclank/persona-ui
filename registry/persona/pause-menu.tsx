"use client";

import "./persona.css";
import "./pause-menu.css";
import { useRef, type CSSProperties, type KeyboardEvent, type ReactNode } from "react";
import { cx } from "./cx";
import { Jumble } from "./jumble";
import { nextIndex } from "./keys";

export interface PauseMenuItem {
  /** Passed to the callbacks. */
  id: string;
  /** One or two short words. */
  label: string;
  /** Printed along the bottom while the item is lit. */
  hint?: string;
  /** Stands on the right while the item is lit: a Mask, an image, anything. */
  picture?: ReactNode;
}

export interface PauseMenuProps {
  "aria-label": string;
  /** Top to bottom. Four to eight fit best. */
  items: PauseMenuItem[];
  /** The lit item. */
  value: string;
  /** Called while moving through the menu, with the pointer or the arrow keys. */
  onValueChange: (id: string) => void;
  /** Called when an item is clicked or confirmed with Enter. */
  onSelect?: (id: string) => void;
  /** Sits in the top right corner: a clock, a balance, a close button. */
  corner?: ReactNode;
  className?: string;
}

/** The whole-screen menu: words thrown at the wall, and a blade that cuts to the one you're on. */
export function PauseMenu({ items, value, onValueChange, onSelect, corner, className, "aria-label": label }: PauseMenuProps) {
  const active = Math.max(0, items.findIndex((item) => item.id === value));
  const lit = items[active];
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  function onKeyDown(event: KeyboardEvent) {
    const next = nextIndex(event.key, active, items.length);
    if (next === undefined) return;
    event.preventDefault();
    onValueChange(items[next].id);
    buttons.current[next]?.focus();
  }

  return (
    <div className={cx("persona-pause", className)}>
      <div className="persona-pause__back" aria-hidden="true">
        <i />
        <i />
        <b key={lit?.id}>{lit?.label}</b>
      </div>
      {lit?.picture && (
        <div className="persona-pause__picture" key={lit.id} aria-hidden="true">
          {lit.picture}
        </div>
      )}
      <div role="menu" aria-label={label} onKeyDown={onKeyDown} style={{ "--count": items.length } as CSSProperties}>
        {items.map((item, i) => (
          <button
            key={item.id}
            ref={(node) => {
              buttons.current[i] = node;
            }}
            type="button"
            role="menuitem"
            tabIndex={i === active ? 0 : -1}
            data-lit={i === active || undefined}
            onPointerEnter={(event) => event.pointerType === "mouse" && onValueChange(item.id)}
            onFocus={() => i !== active && onValueChange(item.id)}
            onClick={() => (onValueChange(item.id), onSelect?.(item.id))}
          >
            <Jumble>{item.label}</Jumble>
          </button>
        ))}
      </div>
      {corner && <div className="persona-pause__corner">{corner}</div>}
      <p className="persona-pause__hint" aria-live="polite">
        {lit?.hint && <span key={lit.id}>{lit.hint}</span>}
      </p>
    </div>
  );
}
