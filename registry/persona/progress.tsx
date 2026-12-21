import "./persona.css";
import "./progress.css";
import type { CSSProperties } from "react";
import { cx } from "./cx";

export interface ProgressProps {
  /** Printed above the bar and read out with the percentage. */
  label: string;
  /** 0 to 100. Leave it out when you can't tell how long it will take. */
  value?: number;
  className?: string;
}

export function Progress({ label, value, className }: ProgressProps) {
  return (
    <div className={cx("persona-progress", className)} data-unknown={value === undefined || undefined}>
      <span className="persona-label" aria-hidden="true">
        {label}
      </span>
      {value !== undefined && <strong aria-hidden="true">{Math.round(value)}%</strong>}
      <div role="progressbar" aria-label={label} aria-valuenow={value} aria-valuemin={0} aria-valuemax={100}>
        <i style={{ "--at": `${value ?? 100}%` } as CSSProperties} />
      </div>
    </div>
  );
}
