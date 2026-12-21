"use client";

import "./persona.css";
import "./combo-counter.css";
import { useEffect, useRef, type CSSProperties } from "react";
import { cx } from "./cx";
import { useFrame } from "./use-frame";

export interface ComboCounterProps {
  /** Hits in a row. Each change lands a new number; 0 hides the counter. */
  hits: number;
  /** Running total under the count. */
  damage?: number;
  /** Seconds before the combo drops. Each new hit fills the timer again. */
  window?: number;
  /** Called when the timer runs out. */
  onDrop?: () => void;
  /** Words for reaching a count, like `{ 10: "Great" }`. */
  praise?: Record<number, string>;
  className?: string;
}

const cheers = { 3: "Nice", 8: "Great", 15: "Brutal", 30: "Untouchable" };

/** A combo count that lands harder with every hit, then drains away. */
export function ComboCounter({ hits, damage, window = 2.4, onDrop, praise = cheers, className }: ComboCounterProps) {
  const frame = useRef<HTMLDivElement>(null);
  const left = useRef(1);
  const dropped = useRef(onDrop);
  useEffect(() => {
    dropped.current = onDrop;
  });
  useEffect(() => {
    left.current = 1;
  }, [hits]);

  useFrame(frame, (_, delta) => {
    if (hits <= 0 || left.current <= 0) return;
    left.current = Math.max(0, left.current - delta / window);
    frame.current?.style.setProperty("--left", `${left.current}`);
    if (left.current === 0) dropped.current?.();
  });

  const word = Object.entries(praise)
    .filter(([at]) => hits >= Number(at))
    .at(-1)?.[1];

  return (
    <div ref={frame} className={cx("persona-combo", className)} data-idle={hits <= 0 || undefined} style={{ "--heat": Math.min(hits / 30, 1) } as CSSProperties}>
      <div className="persona-combo__count" role="status" aria-label={`${hits} hits${word ? `, ${word}` : ""}`}>
        <strong key={hits}>{hits}</strong>
        <span>{hits === 1 ? "Hit" : "Hits"}</span>
        {hits > 0 && (
          <span className="persona-combo__shards" key={`s${hits}`} aria-hidden="true">
            {Array.from({ length: 9 }, (_, i) => (
              <i key={i} style={{ "--a": `${i * 40 + (hits % 7) * 9}deg` } as CSSProperties} />
            ))}
          </span>
        )}
      </div>
      {word && (
        <b className="persona-combo__word" key={word}>
          {word}
        </b>
      )}
      {damage !== undefined && <span className="persona-combo__damage">{damage.toLocaleString()} total</span>}
      <i className="persona-combo__timer" aria-hidden="true" />
    </div>
  );
}
