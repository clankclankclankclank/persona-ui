"use client";

import "./persona.css";
import "./blade-compare.css";
import { useState, type CSSProperties } from "react";
import { cx } from "./cx";

interface Side {
  /** The picture. Both should be the same shape. */
  src: string;
  /** What's in the picture. */
  alt: string;
  /** Printed in its corner. */
  label: string;
}

export interface BladeCompareProps {
  "aria-label": string;
  /** Shown left of the blade. */
  before: Side;
  /** Shown right of it. */
  after: Side;
  /** Where the blade starts, from 0 to 100. */
  defaultValue?: number;
  /** Width divided by height. */
  ratio?: number;
  className?: string;
}

/** Two pictures cut along one slanted blade. Drag it, or use the arrow keys. */
export function BladeCompare({ before, after, defaultValue = 50, ratio = 16 / 10, className, "aria-label": label }: BladeCompareProps) {
  const [cut, setCut] = useState(defaultValue);
  return (
    <div className={cx("persona-compare", className)} style={{ "--cut": cut, "--ratio": ratio } as CSSProperties}>
      <img src={after.src} alt={after.alt} draggable={false} />
      <img src={before.src} alt={before.alt} draggable={false} />
      <b data-side="before">{before.label}</b>
      <b data-side="after">{after.label}</b>
      <i className="persona-compare__blade" />
      <i className="persona-compare__grip" />
      <input type="range" min={0} max={100} step={1} value={cut} aria-label={label} aria-valuetext={`${before.label} ${cut}%, ${after.label} ${100 - cut}%`} onChange={(event) => setCut(Number(event.target.value))} />
    </div>
  );
}
