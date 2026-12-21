"use client";

import { useRef } from "react";
import { useFrame } from "./use-frame";
import type { Weather } from "./weather";

/** Weather drawn as flat shards: slanting rain, tumbling snow, turning rays or sliding cloud. */
export function WeatherField({ weather, className }: { weather?: Weather; className?: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const shown = useRef({ weather, amount: 1 });

  useFrame(canvas, (time, delta) => {
    const node = canvas.current;
    const pen = node?.getContext("2d");
    if (!node || !pen) return;
    const ratio = Math.min(devicePixelRatio, 2);
    const { clientWidth: width, clientHeight: height } = node;
    if (node.width !== Math.round(width * ratio) || node.height !== Math.round(height * ratio)) {
      node.width = Math.round(width * ratio);
      node.height = Math.round(height * ratio);
    }
    pen.setTransform(ratio, 0, 0, ratio, 0, 0);
    pen.clearRect(0, 0, width, height);

    // Old weather drains away before the new one arrives.
    const now = shown.current;
    if (!delta) Object.assign(now, { weather, amount: 1 });
    else if (now.weather !== weather) {
      now.amount -= delta * 4;
      if (now.amount <= 0) Object.assign(now, { weather, amount: 0 });
    } else now.amount = Math.min(1, now.amount + delta * 2);
    if (!now.weather || now.amount <= 0) return;

    const style = getComputedStyle(node);
    const paper = style.getPropertyValue("--persona-paper");
    const main = style.getPropertyValue("--persona-main");
    const deep = style.getPropertyValue("--persona-deep");
    const unit = Math.max(width, 500) / 1000;
    const roll = (n: number) => Math.abs(Math.sin(n * 91.7) * 9631.3) % 1;

    if (now.weather === "rain") {
      for (let i = 0; i < 90 * now.amount; i++) {
        const near = roll(i + 0.5);
        const long = (50 + near * 130) * unit;
        const y = ((roll(i) * 1.4 + time * (1.1 + near * 1.6)) % 1.4) * height * 1.2 - long;
        const x = roll(i + 0.2) * (width + height * 0.4) - (y / height) * height * 0.32;
        pen.fillStyle = i % 5 ? paper : main;
        pen.globalAlpha = 0.25 + near * 0.6;
        pen.beginPath();
        pen.moveTo(x, y);
        pen.lineTo(x + (1.5 + near * 4) * unit, y + long * 0.06);
        pen.lineTo(x - long * 0.3, y + long);
        pen.fill();
      }
    } else if (now.weather === "snow") {
      for (let i = 0; i < 70 * now.amount; i++) {
        const near = roll(i + 0.5);
        const size = (4 + near * 13) * unit;
        const y = ((roll(i) + time * (0.08 + near * 0.14)) % 1) * (height + size * 4) - size * 2;
        const x = roll(i + 0.2) * width + Math.sin(time * 0.9 + i) * 26 * unit;
        pen.save();
        pen.translate(x, y);
        pen.rotate(time * (near - 0.5) * 3 + i);
        pen.fillStyle = i % 6 ? paper : main;
        pen.globalAlpha = 0.45 + near * 0.55;
        pen.fillRect(-size / 2, -size / 8, size, size / 4);
        pen.fillRect(-size / 8, -size / 2, size / 4, size);
        pen.restore();
      }
    } else if (now.weather === "sun") {
      const reach = Math.hypot(width, height);
      pen.translate(width * 0.86, height * 0.02);
      for (let i = 0; i < 18; i++) {
        const angle = (i / 18) * Math.PI * 2 + time * 0.12;
        const wide = (0.07 + (i % 3) * 0.035) * now.amount;
        pen.fillStyle = i % 3 ? deep : main;
        pen.globalAlpha = i % 3 ? 0.7 : 0.95;
        pen.beginPath();
        pen.moveTo(0, 0);
        pen.lineTo(Math.cos(angle - wide) * reach, Math.sin(angle - wide) * reach);
        pen.lineTo(Math.cos(angle + wide) * reach, Math.sin(angle + wide) * reach);
        pen.fill();
      }
    } else {
      for (let i = 0; i < 9; i++) {
        const near = roll(i + 0.5);
        const long = (260 + near * 300) * unit;
        const x = ((roll(i) + time * (0.012 + near * 0.02)) % 1) * (width + long * 2) - long;
        const y = (0.04 + roll(i + 0.2) * 0.8) * height;
        const tall = (26 + near * 60) * unit * now.amount;
        pen.fillStyle = i % 3 ? "#3a3a3a" : deep;
        pen.globalAlpha = 0.8;
        pen.beginPath();
        pen.moveTo(x, y);
        pen.lineTo(x + long * 0.3, y - tall);
        pen.lineTo(x + long * 0.55, y - tall * 0.4);
        pen.lineTo(x + long * 0.74, y - tall * 0.8);
        pen.lineTo(x + long, y + tall * 0.1);
        pen.lineTo(x + long * 0.5, y + tall * 0.35);
        pen.fill();
      }
    }
    pen.globalAlpha = 1;
  });

  return <canvas ref={canvas} className={className} aria-hidden="true" />;
}
