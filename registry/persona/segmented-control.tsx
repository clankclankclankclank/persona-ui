"use client";

import "./persona.css";
import "./segmented-control.css";
import { useId } from "react";
import { cx } from "./cx";

export interface SegmentedControlProps {
  "aria-label": string;
  /** The choices, left to right. */
  options: { value: string; label: string }[];
  /** The picked option's value. */
  value: string;
  /** Called with the new value. */
  onValueChange: (value: string) => void;
  className?: string;
}

/** Pick one of a few. It's a row of radio buttons underneath, so arrow keys work. */
export function SegmentedControl({ options, value, onValueChange, className, "aria-label": label }: SegmentedControlProps) {
  const name = useId();
  return (
    <div role="radiogroup" aria-label={label} className={cx("persona-segments", className)}>
      {options.map((option) => (
        <label key={option.value}>
          <input type="radio" className="persona-sr" name={name} value={option.value} checked={option.value === value} onChange={() => onValueChange(option.value)} />
          <span>{option.label}</span>
        </label>
      ))}
    </div>
  );
}
