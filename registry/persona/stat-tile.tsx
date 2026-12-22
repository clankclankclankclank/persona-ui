import "./persona.css";
import "./stat-tile.css";
import type { CSSProperties, ReactNode } from "react";
import { cx } from "./cx";

export interface StatTileProps {
  /** What the number counts. */
  label: ReactNode;
  /** The big number, already formatted. */
  value: ReactNode;
  /** A short line under the number, like a change since last time. */
  note?: ReactNode;
  /** Background of the tile. */
  tone?: "ink" | "main" | "paper";
  className?: string;
}

export function StatTile({ label, value, note, tone = "ink", className }: StatTileProps) {
  return (
    <dl data-tone={tone} className={cx("persona-slab persona-stat", className)}>
      <dt>{label}</dt>
      <dd>
        {typeof value === "string" || typeof value === "number" ? (
          <span key={value} className="persona-stat__roll">
            <span className="persona-sr">{value}</span>
            {[...String(value)].map((char, i) => (
              <span key={i} aria-hidden="true" style={{ "--i": i } as CSSProperties}>
                {char}
              </span>
            ))}
          </span>
        ) : (
          value
        )}
      </dd>
      {note && <dd>{note}</dd>}
    </dl>
  );
}
