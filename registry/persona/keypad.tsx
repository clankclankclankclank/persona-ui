"use client";

import "./persona.css";
import "./keypad.css";
import { useState, type CSSProperties } from "react";
import { cx } from "./cx";

export interface KeypadProps {
  "aria-label": string;
  /** What's been typed so far. */
  value: string;
  /** Called with the new text after every key. */
  onValueChange: (value: string) => void;
  /** How many digits it takes. */
  length?: number;
  /** Shakes the pad for "wrong", lights it up for "right". */
  verdict?: "wrong" | "right";
  /** Prints stars instead of digits. */
  secret?: boolean;
  className?: string;
}

/** Big deep keys on a tilted board. Click them, or type once anything in it has focus. */
export function Keypad({ value, onValueChange, length = 4, verdict, secret, className, "aria-label": label }: KeypadProps) {
  const [down, setDown] = useState<string>();
  function press(key: string) {
    if (key === "Delete") onValueChange(value.slice(0, -1));
    else if (value.length < length) onValueChange(value + key);
  }

  return (
    <div
      role="group"
      aria-label={label}
      className={cx("persona-keypad", className)}
      data-verdict={verdict}
      onKeyDown={(event) => {
        const key = event.key === "Backspace" ? "Delete" : event.key;
        if (event.metaKey || event.ctrlKey || event.altKey || !/^(\d|Delete)$/.test(key)) return;
        event.preventDefault();
        setDown(key);
        press(key);
      }}
      onKeyUp={() => setDown(undefined)}
      onBlur={() => setDown(undefined)}
    >
      <div className="persona-keypad__board">
        <i className="persona-keypad__base" />
        <div className="persona-keypad__screen persona-keypad__key">
          <span className="persona-keypad__top">
            {Array.from({ length }, (_, i) => (
              <b key={i} data-on={i < value.length || undefined}>
                {secret && value[i] ? "★" : value[i]}
              </b>
            ))}
          </span>
          <i />
          <i />
        </div>
        {[..."123456789", "Delete", "0"].map((key, i) => (
          <button key={key} type="button" className="persona-keypad__key" data-key={key} data-down={down === key || undefined} style={{ "--i": i, "--lean": `${[-1.5, 1, 2, 1.2, -1, -2][i % 6]}deg` } as CSSProperties} onClick={() => press(key)}>
            <span className="persona-keypad__top">{key}</span>
            <i />
            <i />
          </button>
        ))}
      </div>
      <span role="status" className="persona-sr">
        {verdict ?? `${value.length} of ${length}`}
      </span>
    </div>
  );
}
