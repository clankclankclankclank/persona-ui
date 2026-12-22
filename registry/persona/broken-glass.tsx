"use client";

import "./persona.css";
import "./broken-glass.css";
import { useId, useMemo, useState, type CSSProperties, type ReactNode } from "react";
import { cx } from "./cx";
import { dice } from "./paint";

export interface BrokenGlassProps {
  /** Sits on top of the glass. */
  children?: ReactNode;
  /** Where the first hit lands, in percent from the left. */
  x?: number;
  /** Where the first hit lands, in percent from the top. */
  y?: number;
  /** Cracks running out from the hit. */
  rays?: number;
  /** A click breaks it somewhere else. */
  reactive?: boolean;
  className?: string;
}

const rings = [0, 3.5, 9, 18, 33, 60, 115];

/** Pieces of a pane hit in the middle: rays crossed by rings, with every corner knocked off true. */
function smash(seed: number, rays: number) {
  const roll = dice(seed);
  const corner = rings.map((reach, r) =>
    Array.from({ length: rays }, (_, i) => {
      const angle = ((i + (roll() - 0.5) * (r < 3 ? 0.7 : 0.4)) / rays) * Math.PI * 2;
      const far = reach * (0.78 + roll() * 0.44);
      return [Math.cos(angle) * far, Math.sin(angle) * far] as const;
    }),
  );
  return rings.slice(1).flatMap((_, r) =>
    Array.from({ length: rays }, (_, i) => {
      const next = (i + 1) % rays;
      const shape = [corner[r][i], corner[r + 1][i], corner[r + 1][next], corner[r][next]];
      const middle = [0, 1].map((axis) => shape.reduce((sum, point) => sum + point[axis], 0) / 4);
      const length = Math.hypot(middle[0], middle[1]) || 1;
      const shove = (0.5 + roll()) * (r < 3 ? 1.5 : 0.9);
      return {
        points: shape.map((point) => point.map((n) => n.toFixed(2)).join()).join(" "),
        // Near the hit most pieces have dropped out.
        gone: r === 0 || (r === 1 && roll() < 0.55) || (r < 4 && roll() < 0.06),
        tone: Math.floor(roll() * 6),
        style: { "--ring": r, "--dx": `${((middle[0] / length) * shove).toFixed(2)}px`, "--dy": `${((middle[1] / length) * shove).toFixed(2)}px`, "--turn": `${((roll() - 0.5) * (r < 3 ? 14 : 5)).toFixed(1)}deg` } as CSSProperties,
      };
    }),
  );
}

/** A pane that shatters from wherever it's hit. */
export function BrokenGlass({ children, x = 68, y = 42, rays = 13, reactive = true, className }: BrokenGlassProps) {
  const [hit, setHit] = useState({ x, y, count: 1 });
  const dots = useId();
  const pieces = useMemo(() => smash(hit.count * 7, rays), [hit.count, rays]);

  return (
    <div
      className={cx("persona-glass", className)}
      onPointerDown={(event) => {
        if (!reactive || (event.target as Element).closest("a, button, input, select, textarea, label")) return;
        const box = event.currentTarget.getBoundingClientRect();
        setHit({ x: ((event.clientX - box.left) / box.width) * 100, y: ((event.clientY - box.top) / box.height) * 100, count: hit.count + 1 });
      }}
    >
      <div className="persona-glass__pane" aria-hidden="true">
        <svg key={hit.count} viewBox="-100 -100 200 200" style={{ left: `${hit.x}%`, top: `${hit.y}%` }}>
          <defs>
            <pattern id={dots} width="1.5" height="1.5" patternUnits="userSpaceOnUse">
              <circle cx="0.75" cy="0.75" r="0.42" />
            </pattern>
          </defs>
          {pieces.map(
            (piece, i) =>
              !piece.gone && (
                <g key={i} style={piece.style}>
                  <polygon points={piece.points} data-tone={piece.tone} />
                  {piece.tone < 3 && <polygon points={piece.points} fill={`url(#${dots})`} />}
                </g>
              ),
          )}
          <path className="persona-glass__flash" d="M0-26 4-7 21-17 9-2 30 5 8 6 14 24 1 10-12 27-7 7-29 9-9-1-23-16-5-7Z" />
        </svg>
      </div>
      {children}
    </div>
  );
}
