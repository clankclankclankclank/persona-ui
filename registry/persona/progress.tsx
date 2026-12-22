import "./persona.css";
import "./progress.css";
import type { CSSProperties } from "react";
import { cx } from "./cx";

export interface ProgressProps {
  /** Printed above the bar and read out with the value. */
  label: string;
  /** From 0 to max. Leave it out when you can't tell how long it will take. */
  value?: number;
  /** The value that fills the bar. */
  max?: number;
  /** Draw one blade per unit and print "7/10" instead of a percentage. For small whole numbers. */
  steps?: boolean;
  className?: string;
}

/** A bar with a torn edge, or a row of blades you can count. */
export function Progress({ label, value, max = 100, steps = false, className }: ProgressProps) {
  const at = value === undefined ? 1 : Math.min(Math.max(value / max, 0), 1);
  const known = value !== undefined;
  return (
    <div className={cx("persona-progress", className)} data-unknown={!known || undefined} data-steps={(steps && known) || undefined} style={{ "--at": at } as CSSProperties}>
      <span className="persona-label" aria-hidden="true">
        {label}
      </span>
      {known && (
        <strong aria-hidden="true">
          {steps ? value : Math.round(at * 100)}
          <small>{steps ? `/${max}` : "%"}</small>
        </strong>
      )}
      <div role="progressbar" aria-label={label} aria-valuenow={value} aria-valuemin={0} aria-valuemax={max}>
        {steps && known ? Array.from({ length: max }, (_, i) => <b key={i} data-on={i < value || undefined} data-last={i === value - 1 || undefined} />) : <i />}
      </div>
    </div>
  );
}
