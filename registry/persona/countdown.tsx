"use client";

import "./persona.css";
import "./countdown.css";
import { useEffect, useRef, useState } from "react";
import { cx } from "./cx";

export interface CountdownProps {
  /** Starting time. Give it a new `key` to restart. */
  seconds: number;
  /** Printed above the digits and read out with them. */
  label: string;
  /** Called once when the clock reaches zero. */
  onEnd?: () => void;
  className?: string;
}

export function Countdown({ seconds, label, onEnd, className }: CountdownProps) {
  const [left, setLeft] = useState(seconds);
  const end = useRef(onEnd);
  useEffect(() => {
    end.current = onEnd;
  });

  useEffect(() => {
    // Measured against the clock, so a sleeping tab catches up.
    const deadline = Date.now() + seconds * 1000;
    const timer = setInterval(() => {
      const next = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
      setLeft(next);
      if (next > 0) return;
      clearInterval(timer);
      end.current?.();
    }, 200);
    return () => clearInterval(timer);
  }, [seconds]);

  const text = `${String(Math.floor(left / 60)).padStart(2, "0")}:${String(left % 60).padStart(2, "0")}`;
  return (
    <div role="timer" aria-label={label} className={cx("persona-countdown", className)} data-urgent={left <= 10 || undefined}>
      <span className="persona-label" aria-hidden="true">
        {label}
      </span>
      <span className="persona-sr">{text}</span>
      <div aria-hidden="true">
        {Array.from(text, (char, i) => (
          <span key={i} data-colon={char === ":" || undefined}>
            <b key={char}>{char}</b>
          </span>
        ))}
      </div>
    </div>
  );
}
