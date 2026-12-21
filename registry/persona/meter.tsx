import "./persona.css";
import "./meter.css";
import { cx } from "./cx";

export interface MeterProps {
  /** Printed above the cells and read out with the value. */
  label: string;
  /** How many cells are lit. */
  value: number;
  /** One notch per step. Works best up to about 20. */
  max?: number;
  className?: string;
}

export function Meter({ label, value, max = 10, className }: MeterProps) {
  return (
    <div className={cx("persona-meter", className)}>
      <span className="persona-label" aria-hidden="true">
        {label}
      </span>
      <strong aria-hidden="true">
        {value}/{max}
      </strong>
      <div role="meter" aria-label={label} aria-valuenow={value} aria-valuemin={0} aria-valuemax={max}>
        {Array.from({ length: max }, (_, i) => (
          <i key={i} data-on={i < value || undefined} />
        ))}
      </div>
    </div>
  );
}
