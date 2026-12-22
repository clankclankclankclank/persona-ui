"use client";

import "./persona.css";
import "./speed-lines.css";
import { useRef, type ReactNode } from "react";
import { cx } from "./cx";
import { dice, paints, sheet } from "./paint";
import { useFrame } from "./use-frame";

export interface SpeedLinesProps {
  /** Sits in the quiet spot. */
  children?: ReactNode;
  /** How many lines are drawn at once. */
  count?: number;
  /** Size of the quiet spot in the middle, from 0 to 1. */
  calm?: number;
  /** Times a second the lines are redrawn. Low numbers look hand-drawn. */
  rate?: number;
  /** The lines turn to point at the pointer. */
  reactive?: boolean;
  className?: string;
}

/** Comic-book focus lines, redrawn by hand twelve times a second. */
export function SpeedLines({ children, count = 90, calm = 0.5, rate = 12, reactive = true, className }: SpeedLinesProps) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const aim = useRef({ x: 0.5, y: 0.5 });
  const eye = useRef({ x: 0.5, y: 0.5, drawn: -1 });

  useFrame(canvas, (time, delta) => {
    const now = eye.current;
    now.x += (aim.current.x - now.x) * Math.min(1, delta * 5);
    now.y += (aim.current.y - now.y) * Math.min(1, delta * 5);
    const step = Math.floor(time * rate);
    if (delta && step === now.drawn) return;
    now.drawn = step;
    const page = sheet(canvas.current);
    if (!page) return;
    const { brush, width, height } = page;
    const paint = paints(canvas.current!);
    const roll = dice(step + 1);
    const far = Math.hypot(width, height);
    brush.translate(now.x * width, now.y * height);

    for (let i = 0; i < count; i++) {
      const angle = ((i + roll() * 0.9) / count) * Math.PI * 2;
      const thick = (0.2 + roll() ** 3 * 2.2) * (Math.PI / count);
      const near = calm * (0.85 + roll() * 0.75);
      const tone = roll();
      brush.fillStyle = tone > 0.86 ? paint.paper : tone > 0.72 ? paint.deep : paint.ink;
      brush.beginPath();
      // The quiet spot is an ellipse in the shape of the frame.
      brush.moveTo(Math.cos(angle) * near * width * 0.5, Math.sin(angle) * near * height * 0.5);
      brush.lineTo(Math.cos(angle - thick) * far, Math.sin(angle - thick) * far);
      brush.lineTo(Math.cos(angle + thick) * far, Math.sin(angle + thick) * far);
      brush.fill();
    }
  });

  return (
    <div
      className={cx("persona-speed", className)}
      onPointerMove={(event) => {
        if (!reactive) return;
        const box = event.currentTarget.getBoundingClientRect();
        // Half way there: the middle has to stay readable.
        aim.current = { x: 0.25 + (event.clientX - box.left) / box.width / 2, y: 0.25 + (event.clientY - box.top) / box.height / 2 };
      }}
      onPointerLeave={() => {
        aim.current = { x: 0.5, y: 0.5 };
      }}
    >
      <canvas ref={canvas} aria-hidden="true" />
      {children}
    </div>
  );
}
