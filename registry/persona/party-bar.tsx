import "./persona.css";
import "./party-bar.css";
import type { CSSProperties, ReactNode } from "react";
import { cx } from "./cx";

export interface PartyBarProps {
  /** Printed on the bar and read out. */
  name: string;
  /** A picture or a Mask. The first letter of the name if left out. */
  picture?: ReactNode;
  /** Health left. The number gets a slab below a quarter. */
  hp: number;
  /** Full health. */
  maxHp: number;
  /** Skill points left. */
  sp: number;
  /** Full skill points. */
  maxSp: number;
  /** Their turn: the strip lights up. */
  active?: boolean;
  className?: string;
}

/** One party member: face, health and spirit. */
export function PartyBar({ name, picture, hp, maxHp, sp, maxSp, active, className }: PartyBarProps) {
  return (
    <div role="group" aria-label={name} data-active={active || undefined} data-low={hp < maxHp / 4 || undefined} className={cx("persona-party", className)}>
      <div className="persona-party__row">
        <span className="persona-party__face" aria-hidden="true">
          {picture ?? name.slice(0, 1)}
        </span>
        <div className="persona-party__stats">
          <strong aria-hidden="true">{name}</strong>
          <Bar label="HP" value={hp} max={maxHp} />
          <Bar label="SP" value={sp} max={maxSp} />
        </div>
      </div>
    </div>
  );
}

function Bar({ label, value, max }: { label: string; value: number; max: number }) {
  return (
    <div role="meter" aria-label={label} aria-valuenow={value} aria-valuemin={0} aria-valuemax={max} className="persona-party__bar" style={{ "--at": Math.min(Math.max(value / max, 0), 1) } as CSSProperties}>
      <span>{label}</span>
      <i />
      <b key={value}>{value}</b>
    </div>
  );
}
