"use client";

import "./persona.css";
import "./slider.css";
import { useId, type CSSProperties, type ReactNode } from "react";
import { cx } from "./cx";

export interface SliderProps {
  /** Printed above the track and read out with the value. */
  label: ReactNode;
  /** Where the star sits. */
  value: number;
  /** Called with the new value while dragging or on arrow keys. */
  onValueChange: (value: number) => void;
  /** Smallest value. */
  min?: number;
  /** Biggest value. */
  max?: number;
  /** How far one arrow press moves. */
  step?: number;
  /** Shown after the number, like "%". */
  unit?: string;
  /** Greys it out and ignores input. */
  disabled?: boolean;
  className?: string;
}

export function Slider({ label, value, onValueChange, min = 0, max = 100, step = 1, unit = "", disabled, className }: SliderProps) {
  const id = useId();
  return (
    <div className={cx("persona-slider", className)} style={{ "--at": (value - min) / (max - min) } as CSSProperties}>
      <label htmlFor={id} className="persona-label">
        {label}
      </label>
      <output htmlFor={id}>
        {value}
        {unit}
      </output>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        disabled={disabled}
        aria-valuetext={`${value}${unit}`}
        onChange={(event) => onValueChange(event.target.valueAsNumber)}
      />
    </div>
  );
}
