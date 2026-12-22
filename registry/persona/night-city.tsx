"use client";

import "./persona.css";
import "./night-city.css";
import { useMemo, useRef, type CSSProperties, type ReactNode } from "react";
import { cx } from "./cx";
import { dice } from "./paint";

export interface NightCityProps {
  /** Sits in the sky, in front of the moon. */
  children?: ReactNode;
  /** Change it to build a different city. */
  seed?: number;
  /** 1 is a slow ride past. 0 parks it. */
  speed?: number;
  /** The streets shift with the pointer. */
  reactive?: boolean;
  className?: string;
}

const WIDE = 1600;
const TALL = 500;

interface Row {
  low: number;
  high: number;
  thin: number;
  thick: number;
  lit: number;
}

/** One strip of roofs that joins up with itself, and the windows that are lit in it. */
function build(seed: number, { low, high, thin, thick, lit }: Row) {
  const roll = dice(seed);
  let roofs = `M0 ${TALL}`;
  let windows = "";
  let blinking = "";
  let x = 0;
  while (x < WIDE) {
    let wide = thin + roll() * (thick - thin);
    if (WIDE - x - wide < thin) wide = WIDE - x;
    const top = TALL - low - roll() * (high - low);
    const lean = (roll() - 0.5) * 24;
    const end = x + wide;
    roofs += `L${x | 0} ${(top + lean) | 0}`;
    if (roll() > 0.55) {
      const mast = (x + wide * 0.4) | 0;
      roofs += `L${mast} ${(top + 2) | 0}L${mast + 2} ${(top - 26 - roll() * 50) | 0}L${mast + 5} ${(top + 2) | 0}`;
    }
    roofs += `L${end | 0} ${(top - lean) | 0}`;
    for (let y = top + 26; y < TALL - 12; y += 24)
      for (let w = x + 12; w < end - 16; w += 19) {
        const luck = roll();
        if (luck > lit) continue;
        const pane = `M${w | 0} ${y | 0}h9l1 12h-9z`;
        if (luck < lit * 0.12) blinking += pane;
        else windows += pane;
      }
    x = end;
  }
  return { roofs: `${roofs}L${WIDE} ${TALL}Z`, windows, blinking };
}

const rows: Row[] = [
  { low: 170, high: 370, thin: 50, thick: 110, lit: 0.08 },
  { low: 90, high: 270, thin: 70, thick: 140, lit: 0.2 },
  { low: 20, high: 150, thin: 100, thick: 210, lit: 0.34 },
];

/** A paper-cut skyline that slides past at three speeds, with a moon, searchlights and the last train. */
export function NightCity({ children, seed = 3, speed = 1, reactive = true, className }: NightCityProps) {
  const box = useRef<HTMLDivElement>(null);
  const city = useMemo(() => rows.map((row, i) => build(seed * 10 + i + 1, row)), [seed]);

  return (
    <div
      ref={box}
      className={cx("persona-city", className)}
      style={{ "--pace": speed > 0 ? 1 / speed : 0, "--ride": speed > 0 ? "running" : "paused" } as CSSProperties}
      onPointerMove={(event) => {
        if (!reactive || event.pointerType !== "mouse") return;
        const edge = event.currentTarget.getBoundingClientRect();
        box.current?.style.setProperty("--x", `${((event.clientX - edge.left) / edge.width) * 2 - 1}`);
        box.current?.style.setProperty("--y", `${((event.clientY - edge.top) / edge.height) * 2 - 1}`);
      }}
      onPointerLeave={() => {
        box.current?.style.removeProperty("--x");
        box.current?.style.removeProperty("--y");
      }}
    >
      <div className="persona-city__sky" aria-hidden="true">
        <i className="persona-city__beam" />
        <i className="persona-city__beam" />
        <i className="persona-city__moon" />
        {city.map((row, i) => (
          <div key={i} className="persona-city__row" style={{ "--row": i } as CSSProperties}>
            <svg viewBox={`0 0 ${WIDE * 2} ${TALL}`} preserveAspectRatio="xMinYMax slice">
              {[0, WIDE].map((shift) => (
                <g key={shift} transform={`translate(${shift})`}>
                  <path d={row.roofs} />
                  <path d={row.windows} data-lit="" />
                  <path d={row.blinking} data-lit="blink" />
                </g>
              ))}
            </svg>
            {i === 1 && (
              <span className="persona-city__train">
                <i />
                <i />
                <i />
              </span>
            )}
          </div>
        ))}
      </div>
      {children}
    </div>
  );
}
