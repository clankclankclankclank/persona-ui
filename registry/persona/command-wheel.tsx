"use client";

import "./persona.css";
import "./command-wheel.css";
import { useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from "react";
import { cx } from "./cx";
import { nextIndex } from "./keys";

export interface Command {
  /** Passed to onValueChange and onCommit. */
  id: string;
  /** Printed on the slab and read out. */
  label: string;
  /** Shown in the hub while this command is picked. */
  icon: ReactNode;
  /** One line about what it does. */
  hint?: string;
  /** Small print beside the hint, like a cost. */
  cost?: string;
  /** Shown greyed out; the wheel skips over it. */
  disabled?: boolean;
}

export interface CommandWheelProps {
  /** Four to eight commands. */
  commands: Command[];
  /** The command facing the player. */
  value: string;
  /** Called as the wheel turns. */
  onValueChange: (id: string) => void;
  /** Called on a click or Enter on the facing command. */
  onCommit?: (id: string) => void;
  "aria-label": string;
  className?: string;
}

export function CommandWheel({ commands, value, onValueChange, onCommit, className, "aria-label": label }: CommandWheelProps) {
  const count = commands.length;
  const active = Math.max(0, commands.findIndex((command) => command.id === value));
  const current = commands[active];
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  // The wheel keeps turning the short way round, so its angle is never reset.
  const [turn, setTurn] = useState(active);
  const behind = (((active - turn) % count) + count) % count;
  if (behind) setTurn(turn + (behind > count / 2 ? behind - count : behind));

  function onKeyDown(event: KeyboardEvent) {
    const next = nextIndex(event.key, active, count) ?? nextIndex(event.key, active, count, "horizontal");
    if (next === undefined) return;
    event.preventDefault();
    onValueChange(commands[next].id);
    buttons.current[next]?.focus();
  }

  return (
    <div className={cx("persona-wheel", className)} style={{ "--turn": `${(-turn * 360) / count}deg` } as CSSProperties}>
      <div className="persona-wheel__ghost" aria-hidden="true" key={current.id}>
        {current.label}
      </div>
      <div className="persona-wheel__hub" aria-hidden="true">
        <svg className="persona-wheel__saw" viewBox="-100 -100 200 200">
          <path d={saw(20, 99, 80)} fill="var(--persona-ink)" />
          <path d={saw(20, 74, 70)} fill="var(--persona-paper)" />
        </svg>
        <svg className="persona-wheel__dial" viewBox="-100 -100 200 200">
          <circle r="67" fill="var(--persona-ink)" />
          {Array.from({ length: 60 }, (_, i) => (
            <path key={i} d={`M0-${i % 5 ? 63 : 65}V-${i % 5 ? 60 : 55}`} transform={`rotate(${i * 6})`} stroke="var(--persona-paper)" strokeWidth={i % 5 ? 1 : 2.4} />
          ))}
          <path d={saw(9, 51, 45)} fill="var(--persona-main)" />
        </svg>
        <span className="persona-wheel__icon" key={current.id}>
          {current.icon}
        </span>
      </div>

      <div role="listbox" aria-label={label} aria-orientation="vertical" onKeyDown={onKeyDown}>
        {commands.map((command, i) => {
          const step = ((((i - turn) % count) + count) % count) as number;
          return (
            <button
              key={command.id}
              ref={(node) => {
                buttons.current[i] = node;
              }}
              type="button"
              role="option"
              aria-selected={i === active}
              aria-disabled={command.disabled || undefined}
              tabIndex={i === active ? 0 : -1}
              className="persona-wheel__item"
              data-far={Math.min(step, count - step)}
              style={{ "--at": `${((i - turn) * 360) / count}deg` } as CSSProperties}
              onClick={() => {
                if (i !== active) onValueChange(command.id);
                else if (!command.disabled) onCommit?.(command.id);
              }}
            >
              <span>
                <i aria-hidden="true">{command.icon}</i>
                {command.label}
              </span>
            </button>
          );
        })}
      </div>

      <p className="persona-wheel__hint" aria-live="polite" key={`${current.id}-hint`}>
        {current.cost && <b>{current.cost}</b>}
        <span>{current.hint}</span>
      </p>
    </div>
  );
}

/** A circle of teeth that lean the way the wheel turns. */
function saw(teeth: number, outer: number, inner: number) {
  const point = (radius: number, turn: number) => {
    const angle = (turn / teeth) * Math.PI * 2;
    return `${(radius * Math.cos(angle)).toFixed(1)} ${(radius * Math.sin(angle)).toFixed(1)}`;
  };
  return `M${Array.from({ length: teeth }, (_, i) => `${point(inner, i)} ${point(i % 3 ? outer * 0.95 : outer, i + 0.24)}`).join(" ")}Z`;
}
