"use client";

import "./persona.css";
import "./objectives.css";
import type { CSSProperties } from "react";
import { cx } from "./cx";

export interface Objective {
  /** Passed to onToggle. */
  id: string;
  /** What has to happen. */
  label: string;
  /** Crosses it out. */
  done?: boolean;
  /** Where, when, or why. Shown while it's the next thing to do. */
  note?: string;
  /** How far along it is: [2, 3] prints 2/3. */
  count?: [now: number, of: number];
  /** Nice to have. Doesn't count towards the total. */
  bonus?: boolean;
}

export interface ObjectivesProps {
  /** What it's all for. */
  title: string;
  /** In order. The first one not done is the one to follow. */
  items: Objective[];
  /** Makes the list checkable. Called with the id and its new state. */
  onToggle?: (id: string, done: boolean) => void;
  className?: string;
}

/** What to do next, shouted. What's done gets slashed out. */
export function Objectives({ title, items, onToggle, className }: ObjectivesProps) {
  const main = items.filter((item) => !item.bonus);
  const done = main.filter((item) => item.done).length;
  const next = main.find((item) => !item.done);

  return (
    <section aria-label={title} className={cx("persona-goals", className)} data-clear={!next || undefined}>
      <header>
        <strong>{title}</strong>
        <span className="persona-goals__score" aria-label={`${done} of ${main.length} done`}>
          <b key={done}>{done}</b>
          <i>{main.length}</i>
        </span>
      </header>
      <ol>
        {items.map((item, i) => {
          const words = (
            <>
              <i className="persona-goals__mark" aria-hidden="true" />
              <span className="persona-goals__words">
                {item.bonus && <small>Bonus</small>}
                {item.label}
                {item === next && item.note && <em>{item.note}</em>}
              </span>
              {item.count && !item.done && (
                <b aria-label={`${item.count[0]} of ${item.count[1]}`}>
                  {item.count[0]}/{item.count[1]}
                </b>
              )}
            </>
          );
          return (
            <li key={item.id} data-next={item === next || undefined} data-done={item.done || undefined} aria-current={item === next ? "step" : undefined} style={{ "--i": i } as CSSProperties}>
              {onToggle ? (
                <label>
                  <input type="checkbox" className="persona-sr" checked={item.done ?? false} onChange={(event) => onToggle(item.id, event.target.checked)} />
                  {words}
                </label>
              ) : (
                <div>
                  {item.done && <span className="persona-sr">Done: </span>}
                  {words}
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </section>
  );
}
