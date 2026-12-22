"use client";

import "./persona.css";
import "./results.css";
import { useRef, type CSSProperties, type ReactNode } from "react";
import { cx } from "./cx";
import { Jumble } from "./jumble";
import { useFrame, useStill } from "./use-frame";

export interface ResultsProps {
  /** The verdict, big and slanted. */
  title: string;
  /** What was earned, counted up one after another. */
  tally: { label: string; value: number; /** Printed in front, like "$". */ prefix?: string }[];
  /** Who earned it. The bar fills from `from` to `to`; past 1 it wraps round and calls a level up. */
  crew?: { name: string; picture?: ReactNode; level: number; from: number; to: number }[];
  /** Things that were picked up. */
  loot?: { label: string; count?: number; icon?: ReactNode }[];
  /** A button or two under it all. */
  children?: ReactNode;
  className?: string;
}

/** The screen after the fight: what you took, who grew, and what's in the bag. */
export function Results({ title, tally, crew = [], loot = [], children, className }: ResultsProps) {
  return (
    <section className={cx("persona-results", className)} aria-label={title}>
      <div className="persona-results__back" aria-hidden="true">
        <i />
        <i />
      </div>
      <h2>
        <Jumble>{title}</Jumble>
      </h2>
      <dl>
        {tally.map((line, i) => (
          <div key={line.label} style={{ "--i": i } as CSSProperties}>
            <dt>{line.label}</dt>
            <dd>
              {line.prefix}
              <Count value={line.value} wait={0.35 + i * 0.3} />
            </dd>
          </div>
        ))}
      </dl>
      {crew.length > 0 && (
        <ul className="persona-results__crew">
          {crew.map((member, i) => {
            const up = member.to >= 1;
            return (
              <li key={member.name} data-up={up || undefined} style={{ "--i": i, "--from": member.from, "--to": up ? member.to - 1 : member.to } as CSSProperties}>
                <span aria-hidden="true">{member.picture ?? member.name.slice(0, 1)}</span>
                <strong>{member.name}</strong>
                <em>
                  <small>LV</small> {member.level + (up ? 1 : 0)}
                </em>
                <i aria-hidden="true" />
                {up && <b>Level up</b>}
              </li>
            );
          })}
        </ul>
      )}
      {(loot.length > 0 || children) && (
        <footer>
          {loot.length > 0 && (
            <ul aria-label="Loot">
              {loot.map((item) => (
                <li key={item.label}>
                  {item.icon}
                  {item.label}
                  {item.count && item.count > 1 && <b>×{item.count}</b>}
                </li>
              ))}
            </ul>
          )}
          {children}
        </footer>
      )}
    </section>
  );
}

/** Counts up in the page without re-rendering React. Screen readers get the final number only. */
function Count({ value, wait }: { value: number; wait: number }) {
  const digits = useRef<HTMLSpanElement>(null);
  const still = useStill();
  useFrame(digits, (time) => {
    const at = still ? 1 : 1 - (1 - Math.min(Math.max((time - wait) / 0.9, 0), 1)) ** 3;
    if (digits.current) digits.current.textContent = Math.round(value * at).toLocaleString("en");
  });
  return (
    <>
      <span className="persona-sr">{value.toLocaleString("en")}</span>
      <span ref={digits} aria-hidden="true">
        {value.toLocaleString("en")}
      </span>
    </>
  );
}
