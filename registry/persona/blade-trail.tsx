"use client";

import "./persona.css";
import "./blade-trail.css";
import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";
import { cx } from "./cx";
import { paints, sheet } from "./paint";
import { useFrame, useStill } from "./use-frame";

export interface BladeTrailProps {
  /** The area the cursor works in. Links, buttons and fields inside keep working. It draws on a canvas this big, so for a whole site use `page`. */
  children?: ReactNode;
  /** Makes it the cursor of the whole site. Wrap your app in it once. It ignores touch, and stays above dialogs. */
  page?: boolean;
  /** Thickness of the cut in pixels. */
  size?: number;
  /** Seconds before a cut closes. */
  linger?: number;
  /** Practises by itself while nobody is pointing. Off for a whole page. Turn it off when it is only a cursor. */
  idle?: boolean;
  className?: string;
}

interface Shard {
  x: number;
  y: number;
  vx: number;
  vy: number;
  spin: number;
  size: number;
  age: number;
  tone: "main" | "ink" | "paper";
}

const tones = ["main", "paper", "ink"] as const;
const star = [1, 0.36, 0.8, 0.3, 1.1, 0.4, 0.7, 0.34, 0.95, 0.3, 0.75, 0.38, 1.05, 0.32];

// Text keeps the system pointer, and the other cursors in this kit bring their own. The first part matches the CSS.
const others = 'input:not([type="range"], [type="checkbox"], [type="radio"]), textarea, select, [contenteditable], .persona-lock, .persona-torch';

/** The pointer is a blade: it leaves a cut behind, throws paper when it's fast, and stabs on a click. */
export function BladeTrail({ children, page = false, size = 26, linger = 0.26, idle = !page, className }: BladeTrailProps) {
  const canvas = useRef<HTMLCanvasElement>(null);
  // Undefined while nobody is pointing, null while another cursor has the pointer.
  const hand = useRef<{ x: number; y: number } | null>(undefined);
  const cut = useRef<{ x: number; y: number; at: number }[]>([]);
  const shards = useRef<Shard[]>([]);
  const stab = useRef({ x: 0, y: 0, age: 1 });
  const [live, setLive] = useState(false);
  const still = useStill();

  useEffect(() => {
    const blade = canvas.current;
    if (!page || !blade) return;
    // Dialogs and popovers open above everything before them, so the blade goes back on top after each one.
    const raise = (event?: Event) => {
      if (event?.target === blade) return;
      if (blade.matches(":popover-open")) blade.hidePopover();
      blade.showPopover();
    };
    raise();
    document.addEventListener("toggle", raise, true);
    return () => document.removeEventListener("toggle", raise, true);
  }, [page, still]);

  function sheathe(to: null | undefined) {
    hand.current = to;
    cut.current = [];
    shards.current = [];
    if (canvas.current) canvas.current.width = 0; // Wipes it. The next frame that draws sizes it again.
  }

  /** Where the pointer is on the canvas, or undefined when it isn't this blade's to follow. */
  function reach(event: PointerEvent) {
    if (!canvas.current || (page && event.pointerType === "touch")) return;
    if ((event.target as Element).closest(`.persona-trail, ${others}`) !== event.currentTarget) return sheathe(null);
    const box = canvas.current.getBoundingClientRect();
    return { x: event.clientX - box.left, y: event.clientY - box.top };
  }

  function follow(event: PointerEvent) {
    const spot = reach(event);
    if (!spot) return;
    hand.current = spot;
    if (event.pointerType === "mouse" && !live) setLive(true);
  }

  function burst(x: number, y: number, vx: number, vy: number, count: number) {
    for (let i = 0; i < count; i++)
      shards.current.push({ x, y, vx: vx + (Math.random() - 0.5) * 520, vy: vy + (Math.random() - 0.6) * 520, spin: (Math.random() - 0.5) * 18, size: 5 + Math.random() * 10, age: 0, tone: tones[Math.floor(Math.random() * 3)] });
  }

  useFrame(canvas, (time, delta) => {
    if (hand.current === null || (!hand.current && !idle)) return;
    const paper = sheet(canvas.current);
    if (!paper || !delta) return;
    const { brush, width, height } = paper;
    const paint = paints(canvas.current!);
    // Nobody's holding it: it practises on its own, one long swing after another.
    const swing = time * 1.5;
    const quick = swing + Math.sin(swing * 2) * 0.45;
    const now = hand.current ?? { x: width * (0.5 + Math.cos(quick) * 0.38), y: height * (0.5 + Math.sin(quick * 2) * 0.33) };
    const last = cut.current.at(-1);
    cut.current.push({ ...now, at: time });
    cut.current = cut.current.filter((point) => time - point.at < linger).slice(-80);

    if (last) {
      const [vx, vy] = [(now.x - last.x) / delta, (now.y - last.y) / delta];
      if (Math.hypot(vx, vy) > 1500 && shards.current.length < 60) burst(now.x, now.y, vx * 0.22, vy * 0.22, 1);
    }

    const points = cut.current;
    const draw = (wide: number, color: string) => {
      const [left, right]: [number, number][][] = [[], []];
      points.forEach((point, i) => {
        const [a, b] = [points[Math.max(0, i - 1)], points[Math.min(points.length - 1, i + 1)]];
        const length = Math.hypot(b.x - a.x, b.y - a.y) || 1;
        const along = i / (points.length - 1);
        // Thin at the old end, fattest just behind the point.
        const half = (wide / 2) * along ** 1.4 * Math.min(1, (1 - along) * 5 + 0.12) * (i % 3 ? 1 : 0.82);
        const [nx, ny] = [(-(b.y - a.y) / length) * half, ((b.x - a.x) / length) * half];
        left.push([point.x + nx, point.y + ny]);
        right.unshift([point.x - nx, point.y - ny]);
      });
      brush.fillStyle = color;
      brush.beginPath();
      for (const [x, y] of [...left, ...right]) brush.lineTo(x, y);
      brush.fill();
    };
    const head = points[0];
    if (points.length > 2 && Math.hypot(head.x - now.x, head.y - now.y) > 4) {
      draw(size * 1.75, paint.ink);
      draw(size * 1.35, paint.paper);
      draw(size * 0.85, paint.main);
    }

    shards.current = shards.current.filter((shard) => (shard.age += delta) < 0.7);
    for (const shard of shards.current) {
      shard.vy += 1500 * delta;
      shard.x += shard.vx * delta;
      shard.y += shard.vy * delta;
      brush.save();
      brush.translate(shard.x, shard.y);
      brush.rotate(shard.spin * shard.age);
      brush.scale(1, Math.cos(shard.age * 14));
      brush.fillStyle = paint[shard.tone];
      brush.beginPath();
      for (const [x, y] of [[-1, -0.3], [0.5, -0.8], [1, 0.5], [-0.4, 0.7]]) brush.lineTo(x * shard.size, y * shard.size);
      brush.fill();
      brush.restore();
    }

    stab.current.age += delta;
    if (stab.current.age < 0.2) {
      const grow = size * (1.6 + stab.current.age * 14);
      for (const [scale, color] of [[1, paint.ink], [0.84, paint.paper], [0.56, paint.main]] as const) {
        brush.fillStyle = color;
        brush.beginPath();
        star.forEach((far, i) => {
          const angle = (i / star.length) * Math.PI * 2 + stab.current.x;
          brush.lineTo(stab.current.x + Math.cos(angle) * far * grow * scale, stab.current.y + Math.sin(angle) * far * grow * scale);
        });
        brush.fill();
      }
    }

    // The knife itself. Its tip is where a click lands.
    brush.translate(now.x, now.y);
    for (const [grow, color] of [[4, paint.ink], [2, paint.paper], [0, paint.main]] as const) {
      brush.fillStyle = brush.strokeStyle = color;
      brush.lineWidth = grow * 2;
      brush.beginPath();
      for (const [x, y] of [[0, 0], [25, 12], [15, 16], [23, 29], [16, 32], [9, 19], [2, 27]]) brush.lineTo(x, y);
      brush.closePath();
      if (grow) brush.stroke();
      brush.fill();
    }
  });

  return (
    <div
      className={cx("persona-trail", className)}
      data-page={page || undefined}
      data-live={(live && !still) || undefined}
      onPointerMove={follow}
      onPointerOver={follow} // Scrolling puts something new under a pointer that hasn't moved.
      onPointerDown={(event) => {
        const spot = reach(event);
        if (!spot) return;
        stab.current = { ...spot, age: 0 };
        burst(spot.x, spot.y, 0, -120, 9);
      }}
      onPointerLeave={() => sheathe(undefined)}
    >
      {children}
      {!still && <canvas ref={canvas} aria-hidden="true" popover={page ? "manual" : undefined} />}
    </div>
  );
}
