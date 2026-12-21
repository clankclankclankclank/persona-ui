import "./persona.css";
import "./party-bar.css";
import type { CSSProperties } from "react";
import { cx } from "./cx";

export interface PartyBarProps {
  /** Printed on the bar and read out. */
  name: string;
  /** Health left. The number turns red below a quarter. */
  hp: number;
  /** Full health. */
  maxHp: number;
  /** Skill points left. */
  sp: number;
  /** Full skill points. */
  maxSp: number;
  className?: string;
}

/** One party member: face, health and spirit. */
export function PartyBar({ name, hp, maxHp, sp, maxSp, className }: PartyBarProps) {
  return (
    <div role="group" aria-label={name} className={cx("persona-party", className)}>
      <span className="persona-party__face" aria-hidden="true">
        {name.slice(0, 1)}
      </span>
      <div>
        <strong aria-hidden="true">{name}</strong>
        <Bar label="HP" value={hp} max={maxHp} />
        <Bar label="SP" value={sp} max={maxSp} />
      </div>
    </div>
  );
}

function Bar({ label, value, max }: { label: string; value: number; max: number }) {
  return (
    <div role="meter" aria-label={label} aria-valuenow={value} aria-valuemin={0} aria-valuemax={max} className="persona-party__bar" style={{ "--at": value / max } as CSSProperties}>
      <span>{label}</span>
      <i />
      <b>{value}</b>
    </div>
  );
}
