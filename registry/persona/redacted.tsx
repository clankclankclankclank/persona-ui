"use client";

import "./persona.css";
import "./redacted.css";
import { useState } from "react";
import { cx } from "./cx";

export interface RedactedProps {
  /** What's under the tape. Kept from screen readers too, until it's torn off. */
  children: string;
  /** Starts with the tape off. */
  defaultOpen?: boolean;
  /** Called when the tape comes off. */
  onReveal?: () => void;
  /** What a screen reader calls the covered words. */
  label?: string;
  className?: string;
}

/** Words under black tape. The corner lifts when you come near, and a click tears it off. */
export function Redacted({ children, defaultOpen = false, onReveal, label = "Censored. Tear off the tape", className }: RedactedProps) {
  const [open, setOpen] = useState(defaultOpen);
  const [torn, setTorn] = useState(false);
  return (
    <span className={cx("persona-redacted", className)} data-open={open || undefined}>
      {/* Focus moves here with the click, so the words get read out. */}
      <span className="persona-redacted__words" aria-hidden={!open} tabIndex={torn ? -1 : undefined} ref={(node) => void (torn && node?.focus())}>
        {children}
      </span>
      {(!open || torn) && (
        <button
          type="button"
          aria-label={label}
          disabled={open}
          onClick={() => {
            setOpen(true);
            setTorn(true);
            onReveal?.();
          }}
          onAnimationEnd={(event) => {
            if (open && event.animationName === "persona-tape-right") setTorn(false);
          }}
        >
          <i />
          <i />
        </button>
      )}
    </span>
  );
}
