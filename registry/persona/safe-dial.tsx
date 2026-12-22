"use client";

import "./persona.css";
import "./safe-dial.css";
import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from "react";
import { cx } from "./cx";

export interface SafeDialProps {
  "aria-label": string;
  /** The numbers to stop on, in order. This runs in the browser, so it's a toy and not a lock. */
  code: number[];
  /** How many numbers go round the dial. */
  numbers?: number;
  /** Called when the last number falls into place. */
  onOpen?: () => void;
  /** What's in the safe. */
  children?: ReactNode;
  className?: string;
}

const steps: Record<string, number> = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1, PageUp: 5, PageDown: -5 };

/** A safe you can crack. Rest on the right number for a moment and a bolt drops; drop them all and the door swings open. */
export function SafeDial({ code, numbers = 40, onOpen, children, className, "aria-label": label }: SafeDialProps) {
  const [turn, setTurn] = useState(0);
  const [found, setFound] = useState(0);
  const [touched, setTouched] = useState(false);
  const grip = useRef<number>(undefined);
  const dial = useRef<HTMLDivElement>(null);
  const opened = useRef(onOpen);
  useEffect(() => {
    opened.current = onOpen;
  });

  const step = 360 / numbers;
  // Turning clockwise brings lower numbers to the top.
  const number = (((Math.round(-turn / step) % numbers) + numbers) % numbers);
  const open = found >= code.length;
  const near = !open && touched && number === code[found];

  useEffect(() => {
    if (!near) return;
    const timer = setTimeout(() => {
      setFound(found + 1);
      if (found + 1 === code.length) opened.current?.();
    }, 450);
    return () => clearTimeout(timer);
  }, [near, found, code.length]);

  function angle(event: { clientX: number; clientY: number }) {
    const box = dial.current!.getBoundingClientRect();
    return (Math.atan2(event.clientY - box.top - box.height / 2, event.clientX - box.left - box.width / 2) * 180) / Math.PI;
  }

  return (
    <div className={cx("persona-safe", className)} data-open={open || undefined} data-near={near || undefined}>
      <div className="persona-safe__box">
        <div className="persona-safe__inside" inert={!open}>
          {children}
        </div>
        <div className="persona-safe__door">
          <i className="persona-safe__edge" />
          <i className="persona-safe__edge" />
          <i className="persona-safe__plate" />
          <i className="persona-safe__needle" />
          <div
            ref={dial}
            role="slider"
            tabIndex={open ? -1 : 0}
            aria-label={label}
            aria-valuemin={0}
            aria-valuemax={numbers - 1}
            aria-valuenow={number}
            className="persona-safe__dial"
            data-idle={!touched || undefined}
            onKeyDown={(event: KeyboardEvent) => {
              const by = steps[event.key];
              if (!by || open) return;
              event.preventDefault();
              setTouched(true);
              setTurn(Math.round(turn / step) * step - by * step);
            }}
            onPointerDown={(event) => {
              if (open) return;
              event.currentTarget.setPointerCapture(event.pointerId);
              grip.current = angle(event);
              setTouched(true);
            }}
            onPointerMove={(event) => {
              if (grip.current === undefined) return;
              const now = angle(event);
              // The short way round, so crossing the left side doesn't spin it back.
              const by = ((now - grip.current + 540) % 360) - 180;
              grip.current = now;
              setTurn((was) => was + by);
            }}
            onPointerUp={() => {
              grip.current = undefined;
              setTurn((was) => Math.round(was / step) * step);
            }}
            onPointerCancel={() => (grip.current = undefined)}
          >
            {[0, 1, 2, 3].map((i) => (
              <i key={i} className="persona-safe__rim" style={{ "--z": i } as CSSProperties} />
            ))}
            <svg viewBox="-100 -100 200 200" aria-hidden="true" style={{ rotate: `${turn}deg` }}>
              <circle r="100" fill="var(--persona-paper)" />
              {Array.from({ length: numbers }, (_, i) => (
                <g key={i} transform={`rotate(${i * step})`}>
                  <path d={i % 5 ? "M-1-98H1L.6-89H-.6Z" : "M-2.4-99H2.4L1.4-82H-1.4Z"} />
                  {i % 5 === 0 && (
                    <text y="-64" textAnchor="middle">
                      {i}
                    </text>
                  )}
                </g>
              ))}
              <circle r="54" />
              <path className="persona-safe__knob" d="M0-52 10-22 34-40 28-12 53-6 28 9 42 36 14 26 4 52-10 27-37 38-26 10-52 2-27-11-38-37-12-24Z" />
              <circle r="13" fill="var(--persona-paper)" />
              <path d="M0-9 3-3 9 0 3 3 0 9-3 3-9 0-3-3Z" />
            </svg>
          </div>
          <ol className="persona-safe__bolts" aria-hidden="true">
            {code.map((_, i) => (
              <li key={i} data-in={i < found || undefined} />
            ))}
          </ol>
        </div>
      </div>
      <span role="status" className="persona-sr">
        {open ? "Open" : found > 0 && `${found} of ${code.length}`}
      </span>
    </div>
  );
}
