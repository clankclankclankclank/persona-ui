// Adapted from ClickSpark in React Bits (https://reactbits.dev).
// Copyright (c) 2026 David Haz. MIT + Commons Clause: see ./LICENSE.md.
// Used on this site only. It is not part of Persona UI and is not offered for copying.
// Changes: one page-wide canvas, torn paper shards instead of the four shapes, colours read from the theme.

import { useEffect } from "react";

const COUNT = 9;
const DURATION = 520;
const RADIUS = 46;

interface Shard {
  angle: number;
  reach: number;
  size: number;
  spin: number;
  color: string;
}

/** Torn paper shards fly out of every click on the page. */
export function ClickSpark() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const canvas = document.createElement("canvas");
    Object.assign(canvas.style, { position: "fixed", inset: "0", width: "100%", height: "100%", pointerEvents: "none", zIndex: "60" });
    canvas.setAttribute("aria-hidden", "true");
    document.body.append(canvas);
    const pen = canvas.getContext("2d")!;
    const bursts: { x: number; y: number; start: number; shards: Shard[] }[] = [];
    let raf = 0;

    const frame = (now: number) => {
      const ratio = Math.min(devicePixelRatio, 2);
      canvas.width = innerWidth * ratio;
      canvas.height = innerHeight * ratio;
      pen.setTransform(ratio, 0, 0, ratio, 0, 0);
      for (const burst of [...bursts]) {
        const p = (now - burst.start) / DURATION;
        if (p >= 1) {
          bursts.splice(bursts.indexOf(burst), 1);
          continue;
        }
        const ease = 1 - (1 - p) ** 3;
        for (const shard of burst.shards) {
          const far = RADIUS * shard.reach * ease;
          const size = shard.size * (1 - p);
          pen.save();
          pen.translate(burst.x + Math.cos(shard.angle) * far, burst.y + Math.sin(shard.angle) * far);
          pen.rotate(shard.angle + shard.spin * p * 3);
          pen.fillStyle = shard.color;
          pen.beginPath();
          pen.moveTo(size, 0);
          pen.lineTo(-size * 0.6, size * 0.45);
          pen.lineTo(-size * 0.4, -size * 0.5);
          pen.fill();
          pen.restore();
        }
      }
      raf = bursts.length ? requestAnimationFrame(frame) : 0;
    };

    const onPointerDown = (event: PointerEvent) => {
      if (event.button !== 0) return;
      const style = getComputedStyle(document.documentElement);
      const colors = ["--persona-paper", "--persona-main", "--persona-ink"].map((name) => style.getPropertyValue(name));
      bursts.push({
        x: event.clientX,
        y: event.clientY,
        start: performance.now(),
        shards: Array.from({ length: COUNT }, (_, i) => ({
          angle: (i / COUNT) * Math.PI * 2 + (Math.random() - 0.5) * 0.5,
          reach: 0.7 + Math.random() * 0.6,
          size: 6 + Math.random() * 8,
          spin: Math.random() - 0.5,
          color: colors[i % 3],
        })),
      });
      if (!raf) raf = requestAnimationFrame(frame);
    };

    addEventListener("pointerdown", onPointerDown);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("pointerdown", onPointerDown);
      canvas.remove();
    };
  }, []);
  return null;
}
