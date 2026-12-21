"use client";

import "./persona.css";
import "./switch.css";
import type { ReactNode } from "react";
import { cx } from "./cx";

export interface SwitchProps {
  label: ReactNode;
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  disabled?: boolean;
  className?: string;
}

export function Switch({ label, checked, onCheckedChange, disabled, className }: SwitchProps) {
  return (
    <label className={cx("persona-switch", className)}>
      <input type="checkbox" role="switch" className="persona-sr" checked={checked} disabled={disabled} onChange={(event) => onCheckedChange(event.target.checked)} />
      <span className="persona-switch__track" aria-hidden="true">
        <span>On</span>
        <span>Off</span>
      </span>
      <span>{label}</span>
    </label>
  );
}
