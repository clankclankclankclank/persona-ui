import "./persona.css";
import "./stat-star.css";
import { cx } from "./cx";
import { starClip, starPoints } from "./star";

export interface StatStarProps {
  /** Three to eight stats read best. */
  stats: { label: string; value: number }[];
  /** The value that reaches the tip of a point. */
  max?: number;
  className?: string;
}

export function StatStar({ stats, max = 5, className }: StatStarProps) {
  const values = stats.map((s) => s.value);
  const full = stats.map(() => max);
  return (
    <div
      role="img"
      aria-label={stats.map((s) => `${s.label} ${s.value} of ${max}`).join(", ")}
      className={cx("persona-star", className)}
    >
      <svg viewBox="0 0 100 100" className="persona-star__grid">
        {[1, 0.66, 0.33].map((part) => (
          <polygon key={part} points={starPoints(full.map((v) => v * part), max).join(" ")} />
        ))}
      </svg>
      <div className="persona-star__rim" style={{ clipPath: starClip(values, max, 1.6) }} />
      <div className="persona-star__fill" style={{ clipPath: starClip(values, max) }} />
      {stats.map((s, i) => {
        const angle = (i / stats.length) * 2 * Math.PI - Math.PI / 2;
        return (
          <span
            key={s.label}
            className="persona-star__label"
            style={{ left: `${50 + 42 * Math.cos(angle)}%`, top: `${50 + 42 * Math.sin(angle)}%` }}
          >
            {s.label} <b>{s.value}</b>
          </span>
        );
      })}
    </div>
  );
}
