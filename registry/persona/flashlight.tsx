"use client";

import "./persona.css";
import "./flashlight.css";
import { useRef, useState, type CSSProperties, type ReactNode } from "react";
import { cx } from "./cx";
import { useFrame } from "./use-frame";

export interface FlashlightProps {
  /** What the room looks like in the dark. */
  children: ReactNode;
  /** What the light finds. Laid over the room, and only visible inside the beam. */
  hidden: ReactNode;
  /** Width of the beam as a share of the room, from 0 to 1. */
  beam?: number;
  className?: string;
}

/** A dark room and a light. Move it to see what's really there; hold the button down to open the beam. */
export function Flashlight({ children, hidden, beam = 0.42, className }: FlashlightProps) {
  const room = useRef<HTMLDivElement>(null);
  const held = useRef(false);
  const light = useRef({ x: 0.3, y: 0.5 });
  const [live, setLive] = useState(false);
  const [wide, setWide] = useState(false);

  function shine(x: number, y: number) {
    light.current = { x, y };
    room.current?.style.setProperty("--x", `${x * 100}%`);
    room.current?.style.setProperty("--y", `${y * 100}%`);
  }

  useFrame(room, (time, delta) => {
    if (held.current || !delta) return;
    // Left on the floor, it rolls about.
    const now = light.current;
    const pull = Math.min(1, delta * 2);
    shine(now.x + (0.5 + Math.sin(time * 0.55) * 0.34 - now.x) * pull, now.y + (0.5 + Math.sin(time * 0.9) * 0.22 - now.y) * pull);
  });

  return (
    <div
      ref={room}
      className={cx("persona-torch", className)}
      data-live={live || undefined}
      data-wide={wide || undefined}
      style={{ "--beam": beam } as CSSProperties}
      onPointerMove={(event) => {
        const box = event.currentTarget.getBoundingClientRect();
        held.current = true;
        shine((event.clientX - box.left) / box.width, (event.clientY - box.top) / box.height);
        if (event.pointerType === "mouse" && !live) setLive(true);
      }}
      onPointerDown={(event) => {
        // A tap may come without any movement before it.
        const box = event.currentTarget.getBoundingClientRect();
        held.current = true;
        shine((event.clientX - box.left) / box.width, (event.clientY - box.top) / box.height);
        setWide(true);
      }}
      onPointerUp={() => setWide(false)}
      onPointerCancel={() => setWide(false)}
      onPointerLeave={() => {
        held.current = false;
        setWide(false);
      }}
      onFocus={(event) => {
        // The keyboard carries the light too.
        const [box, spot] = [event.currentTarget.getBoundingClientRect(), event.target.getBoundingClientRect()];
        held.current = true;
        shine((spot.left + spot.width / 2 - box.left) / box.width, (spot.top + spot.height / 2 - box.top) / box.height);
      }}
      onBlur={() => {
        held.current = false;
      }}
    >
      {children}
      <div className="persona-torch__hidden">{hidden}</div>
      <i className="persona-torch__ring" aria-hidden="true" />
    </div>
  );
}
