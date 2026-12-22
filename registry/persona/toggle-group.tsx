"use client";

import "./persona.css";
import "./segmented-control.css";
import { cx } from "./cx";

export interface ToggleGroupProps {
  "aria-label": string;
  /** The buttons, left to right. */
  options: { value: string; label: string }[];
  /** Every option that is switched on. */
  value: string[];
  /** Called with the values that are on. */
  onValueChange: (value: string[]) => void;
  className?: string;
}

/** Pick any number of a few. */
export function ToggleGroup({ options, value, onValueChange, className, "aria-label": label }: ToggleGroupProps) {
  return (
    <div role="group" aria-label={label} className={cx("persona-toggles", className)}>
      {options.map((option) => {
        const on = value.includes(option.value);
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={on}
            onClick={() => onValueChange(on ? value.filter((v) => v !== option.value) : [...value, option.value])}
          >
            <span>{option.label}</span>
          </button>
        );
      })}
    </div>
  );
}
