"use client";

import "./persona.css";
import "./tabs.css";
import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { cx } from "./cx";
import { nextIndex } from "./keys";

export interface TabsProps {
  "aria-label": string;
  /** Each tab's label and the panel it shows. */
  tabs: { label: ReactNode; content: ReactNode }[];
  className?: string;
}

export function Tabs({ tabs, className, "aria-label": label }: TabsProps) {
  const id = useId();
  const [open, setOpen] = useState(0);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  function onKeyDown(event: KeyboardEvent) {
    const next = nextIndex(event.key, open, tabs.length, "horizontal");
    if (next === undefined) return;
    event.preventDefault();
    setOpen(next);
    buttons.current[next]?.focus();
  }

  return (
    <div className={cx("persona-tabs", className)}>
      <div role="tablist" aria-label={label} onKeyDown={onKeyDown}>
        {tabs.map((tab, i) => (
          <button
            key={i}
            ref={(node) => {
              buttons.current[i] = node;
            }}
            type="button"
            role="tab"
            id={`${id}-tab-${i}`}
            aria-controls={`${id}-panel`}
            aria-selected={i === open}
            tabIndex={i === open ? 0 : -1}
            onClick={() => setOpen(i)}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-tab-${open}`} tabIndex={0}>
        {tabs[open]?.content}
      </div>
    </div>
  );
}
