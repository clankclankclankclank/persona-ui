import "./persona.css";
import "./stat-tile.css";
import type { ReactNode } from "react";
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
      <dd>{value}</dd>
      {note && <dd>{note}</dd>}
    </dl>
  );
}
