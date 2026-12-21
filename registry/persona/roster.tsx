"use client";

import "./persona.css";
import "./roster.css";
import { useRef, type CSSProperties, type KeyboardEvent, type ReactNode } from "react";
import { cx } from "./cx";
import { nextIndex } from "./keys";

export interface Member {
  /** Passed to onValueChange. */
  id: string;
  /** Big on the slice, and read out. */
  name: string;
  /** What they do, in a word or two. */
  role: string;
  /** A picture. Fits the slice's height, like the ones in `masks`. */
  picture: ReactNode;
  /** Shown at the top of the slice. */
  level: number;
  /** Health left. */
  hp: number;
  /** Full health. */
  maxHp: number;
  /** Skill points left. */
  sp: number;
  /** Full skill points. */
  maxSp: number;
}

export interface RosterProps {
  /** Three to six people. */
  members: Member[];
  /** Whose slice is open. */
  value: string;
  /** Called when a slice is picked. */
  onValueChange: (id: string) => void;
  "aria-label": string;
  className?: string;
}

/** The whole party on one screen, cut into slices. The picked one shoves the others aside. */
export function Roster({ members, value, onValueChange, className, "aria-label": label }: RosterProps) {
  const active = Math.max(0, members.findIndex((member) => member.id === value));
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  function onKeyDown(event: KeyboardEvent) {
    const next = nextIndex(event.key, active, members.length, "horizontal");
    if (next === undefined) return;
    event.preventDefault();
    onValueChange(members[next].id);
    buttons.current[next]?.focus();
  }

  return (
    <div role="listbox" aria-label={label} aria-orientation="horizontal" className={cx("persona-roster", className)} onKeyDown={onKeyDown}>
      {members.map((member, i) => (
        <button
          key={member.id}
          ref={(node) => {
            buttons.current[i] = node;
          }}
          type="button"
          role="option"
          aria-selected={i === active}
          aria-label={`${member.name}, ${member.role}, level ${member.level}. HP ${member.hp} of ${member.maxHp}, SP ${member.sp} of ${member.maxSp}`}
          tabIndex={i === active ? 0 : -1}
          onClick={() => onValueChange(member.id)}
        >
          <span className="persona-roster__inner" aria-hidden="true">
            <span className="persona-roster__word">{member.name}</span>
            <span className="persona-roster__picture">{member.picture}</span>
            <span className="persona-roster__level">
              <small>LV</small>
              {member.level}
            </span>
            <span className="persona-roster__info">
              <span className="persona-roster__name">
                <strong>{member.name}</strong>
                <em>{member.role}</em>
              </span>
              <Bar label="HP" value={member.hp} max={member.maxHp} />
              <Bar label="SP" value={member.sp} max={member.maxSp} />
            </span>
          </span>
        </button>
      ))}
    </div>
  );
}

function Bar({ label, value, max }: { label: string; value: number; max: number }) {
  const full = max > 0 ? Math.min(Math.max(value / max, 0), 1) : 0;
  return (
    <span className="persona-roster__bar" data-kind={label} data-low={full < 0.25 || undefined} style={{ "--full": full } as CSSProperties}>
      <b>{label}</b>
      <i />
      <span>{value}</span>
    </span>
  );
}
