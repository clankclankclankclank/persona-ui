import "./persona.css";
import "./rank.css";
import { cx } from "./cx";

export interface RankProps {
  /** Who or what the bond is with. */
  label: string;
  /** Stars lit. The seal is stamped again each time it changes. */
  value: number;
  /** Stars in all. */
  max?: number;
  className?: string;
}

/** A bond that grows one star at a time. */
export function Rank({ label, value, max = 10, className }: RankProps) {
  return (
    <div role="img" aria-label={`${label}: rank ${value} of ${max}`} className={cx("persona-rank", className)}>
      <span key={value} className="persona-rank__seal">
        <strong data-max={value >= max || undefined}>{value >= max ? "Max" : value}</strong>
      </span>
      <div className="persona-rank__body">
        <span className="persona-label">{label}</span>
        <span className="persona-rank__stars">
          {Array.from({ length: max }, (_, i) => (
            <i key={`${i}-${i === value - 1}`} data-on={i < value || undefined} data-last={i === value - 1 || undefined} />
          ))}
        </span>
      </div>
    </div>
  );
}
