"use client";

import "./persona.css";
import "./radio-group.css";
import { useId, type ReactNode } from "react";
import { cx } from "./cx";

export interface RadioGroupProps {
  label: ReactNode;
  options: { value: string; label: ReactNode }[];
  value: string;
  onValueChange: (value: string) => void;
  className?: string;
}

export function RadioGroup({ label, options, value, onValueChange, className }: RadioGroupProps) {
  const name = useId();
  return (
    <fieldset className={cx("persona-fieldset persona-radio", className)}>
      <legend className="persona-label">{label}</legend>
      {options.map((option) => (
        <label key={option.value}>
          <input type="radio" name={name} value={option.value} checked={option.value === value} onChange={() => onValueChange(option.value)} />
          <span>{option.label}</span>
        </label>
      ))}
    </fieldset>
  );
}
