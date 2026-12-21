"use client";

import "./persona.css";
import "./slider.css";
import { useId, type CSSProperties, type ReactNode } from "react";
import { cx } from "./cx";

export interface SliderProps {
  label: ReactNode;
  value: number;
  onValueChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  /** Shown after the number, like "%". */
  unit?: string;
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
