"use client";

import "./persona.css";
import "./star-tunnel.css";
import { useRef, type ReactNode } from "react";
import { cx } from "./cx";
import { paints, sheet } from "./paint";
import { useFrame } from "./use-frame";

export interface StarTunnelProps {
  /** Sits in front of the tunnel. */
  children?: ReactNode;
  /** 1 is a brisk walk. Negative numbers fall back out. */
  speed?: number;
  /** How far each star is turned from the one behind it, in degrees. */
  twist?: number;
  /** Points on each star. */
  points?: number;
  /** The far end follows the pointer. */
  reactive?: boolean;
  className?: string;
}

const LAYERS = 13;

/** Falling into star after star, each cut from a different sheet. */
export function StarTunnel({ children, speed = 1, twist = 13, points = 5, reactive = true, className }: StarTunnelProps) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const aim = useRef({ x: 0, y: 0 });
  const eye = useRef({ x: 0, y: 0 });

  useFrame(canvas, (time, delta) => {
    const page = sheet(canvas.current);
    if (!page) return;
    const { brush, width, height } = page;
    const paint = paints(canvas.current!);
    // Ink between every colour, so each star has an edge.
    const order = [paint.main, paint.ink, paint.paper, paint.ink, paint.deep, paint.ink];
    const now = eye.current;
    now.x += (aim.current.x - now.x) * Math.min(1, delta * 3);
    now.y += (aim.current.y - now.y) * Math.min(1, delta * 3);

    const travel = time * speed * 1.6;
    const whole = Math.floor(travel);
    const far = Math.hypot(width, height) * 1.6;
    // Biggest first; the smallest is the far end.
    for (let i = 0; i < LAYERS; i++) {
      const depth = i - (travel - whole);
      const size = far * 0.68 ** (depth + 1);
      const id = i + whole;
      const turn = ((id * twist + time * 9) * Math.PI) / 180;
      const drift = 1 - 0.68 ** (depth + 1);
      const x = width / 2 + now.x * width * 0.28 * drift;
      const y = height / 2 + now.y * height * 0.28 * drift;
      brush.beginPath();
      for (let p = 0; p < points * 2; p++) {
        // Hand-cut: no two points are quite the same length.
        const reach = p % 2 ? 0.46 : 1 - (((id * 7 + p * 5) % 6) + 6) % 6 * 0.035;
        const angle = turn + (p * Math.PI) / points;
        brush.lineTo(x + Math.cos(angle) * size * reach, y + Math.sin(angle) * size * reach);
      }
      brush.closePath();
      brush.fillStyle = order[((id % 6) + 6) % 6];
      brush.fill();
    }
  });

  return (
    <div
      className={cx("persona-tunnel", className)}
      onPointerMove={(event) => {
        if (!reactive) return;
        const box = event.currentTarget.getBoundingClientRect();
        aim.current = { x: ((event.clientX - box.left) / box.width) * 2 - 1, y: ((event.clientY - box.top) / box.height) * 2 - 1 };
      }}
      onPointerLeave={() => {
        aim.current = { x: 0, y: 0 };
      }}
    >
      <canvas ref={canvas} aria-hidden="true" />
      {children}
    </div>
  );
}
