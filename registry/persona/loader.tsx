"use client";

import "./persona.css";
import "./loader.css";
import { useRef, useState } from "react";
import { cx } from "./cx";
import { Jumble } from "./jumble";
import { Mask, maskNames } from "./masks";
import { useFrame } from "./use-frame";

export interface LoaderProps {
  /** Said next to the star, and read out once. */
  label?: string;
  /** Just the star, for tight places. The label is still read out. */
  compact?: boolean;
  className?: string;
}

/** Stars turning in jumps like cut-out animation, with a new face every beat. */
export function Loader({ label = "Loading", compact = false, className }: LoaderProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [face, setFace] = useState(0);
  useFrame(ref, (time, delta) => {
    const next = delta ? Math.floor(time / 0.9) % maskNames.length : 0;
    if (next !== face) setFace(next);
  });
  return (
    <div ref={ref} role="status" className={cx("persona-loader", className)}>
      <span className="persona-loader__star" aria-hidden="true">
        <i />
        <i />
        <i />
        <Mask key={face} name={maskNames[face]} />
      </span>
      {compact ? <span className="persona-sr">{label}</span> : <Jumble className="persona-loader__label">{label}</Jumble>}
    </div>
  );
}
