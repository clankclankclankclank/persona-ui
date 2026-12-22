"use client";

import "./persona.css";
import "./hold-button.css";
import { useEffect, useId, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { cx } from "./cx";

export interface HoldButtonProps {
  /** What it does, like "Burn the plans". */
  children: string;
  /** Printed once it's done. */
  doneLabel?: string;
  /** Seconds it has to be held. */
  hold?: number;
  /** Called when it's been held long enough. */
  onConfirm: () => void;
  /** Sits in the star: a Glyph, a number. */
  icon?: ReactNode;
  disabled?: boolean;
  className?: string;
}

/**
 * For things you can't take back: it only goes off after being held down, with the pointer, Space or Enter.
 * A screen reader's click can't be held, so that one goes off at once.
 */
export function HoldButton({ children, doneLabel = "Done", hold = 1.2, onConfirm, icon, disabled, className }: HoldButtonProps) {
  const [state, setState] = useState<"idle" | "held" | "done">("idle");
  const timer = useRef(0);
  const pressed = useRef(false);
  const hint = useId();
  useEffect(() => () => clearTimeout(timer.current), []);

  function fire() {
    setState("done");
    onConfirm();
    timer.current = window.setTimeout(() => setState("idle"), 1600);
  }
  function press() {
    // Noted even when it's too early to count, so the click that follows isn't taken for a screen reader's.
    pressed.current = true;
    if (state !== "idle" || disabled) return;
    setState("held");
    timer.current = window.setTimeout(fire, hold * 1000);
  }
  function release() {
    if (state !== "held") return;
    clearTimeout(timer.current);
    setState("idle");
  }

  const face = (
    <>
      <i className="persona-hold__star">{icon}</i>
      <span>{state === "done" ? doneLabel : children}</span>
    </>
  );
  return (
    <button
      type="button"
      disabled={disabled}
      aria-describedby={hint}
      className={cx("persona-hold", className)}
      data-state={state}
      style={{ "--hold": `${hold}s` } as CSSProperties}
      onPointerDown={(event) => {
        if (event.button === 0) press();
      }}
      onPointerUp={release}
      onPointerLeave={release}
      onPointerCancel={release}
      onContextMenu={(event) => event.preventDefault()}
      onKeyDown={(event) => {
        if (event.key !== " " && event.key !== "Enter") return;
        event.preventDefault();
        if (!event.repeat) press();
      }}
      onKeyUp={(event) => {
        // Some browsers click on the way up. That click is prevented, so there is none to wait for.
        event.preventDefault();
        pressed.current = false;
        release();
      }}
      onBlur={release}
      onClick={() => {
        // Every real press ends in a click too. One that comes alone is from assistive tech.
        if (!pressed.current && state === "idle") fire();
        pressed.current = false;
      }}
    >
      <span className="persona-hold__face">{face}</span>
      <span className="persona-hold__face" data-filled="" aria-hidden="true">
        {face}
      </span>
      <span className="persona-hold__bits" aria-hidden="true">
        {Array.from({ length: 10 }, (_, i) => (
          <i key={i} style={{ "--i": i } as CSSProperties} />
        ))}
      </span>
      <span id={hint} className="persona-sr">
        Hold to confirm
      </span>
    </button>
  );
}
