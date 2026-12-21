import "./persona.css";
import "./alert-gauge.css";
import { cx } from "./cx";

const SPIKES = 21;

export interface AlertGaugeProps {
  /** Read out with the level, and printed under the gauge. */
  label: string;
  /** 0 to 100. */
  value: number;
  className?: string;
}

/** A half-dial of spikes that fills as things get worse. */
export function AlertGauge({ label, value, className }: AlertGaugeProps) {
  const level = Math.min(Math.max(value, 0), 100);
  return (
    <div role="meter" aria-label={label} aria-valuenow={level} aria-valuemin={0} aria-valuemax={100} aria-valuetext={`${level}%`} className={cx("persona-gauge", className)}>
      <svg viewBox="-100 -100 200 106" aria-hidden="true">
        {Array.from({ length: SPIKES }, (_, i) => (
          <path
            key={i}
            d={`M-4.6 -50 4.6 -50 ${i % 2 ? 2 : -1} ${-(76 + ((i * 7) % 4) * 6 + i * 0.3)}Z`}
            transform={`rotate(${-90 + (180 / (SPIKES - 1)) * i})`}
            data-on={level > 0 && (i / (SPIKES - 1)) * 100 <= level ? "" : undefined}
          />
        ))}
      </svg>
      <strong aria-hidden="true">{level}%</strong>
      <span aria-hidden="true">{label}</span>
    </div>
  );
}
