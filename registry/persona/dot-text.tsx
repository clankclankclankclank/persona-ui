"use client";

import "./persona.css";
import "./dot-text.css";
import { useRef, type CSSProperties, type HTMLAttributes, type PointerEvent } from "react";
import { cx } from "./cx";
import { useFrame } from "./use-frame";

export interface DotTextProps extends Omit<HTMLAttributes<HTMLElement>, "children"> {
  children: string;
  /** The element to render, like h1 for a page title. */
  as?: "span" | "p" | "h1" | "h2" | "h3";
  /** Distance between dots in pixels. */
  dot?: number;
  /** How far the dots spread from the pointer, in letter heights. */
  reach?: number;
}

/* Dots of the same grid, from specks to touching. Each size reaches less far, so they seem to swell. */
const sizes = [0.14, 0.22, 0.3, 0.39, 0.49, 0.6, 0.72];

/** Type printed in halftone. The ink pools under the pointer, and drifts about when there isn't one. */
export function DotText({ children, as: Tag = "span", dot = 9, reach = 1.5, className, style, onPointerMove, onPointerLeave, ...rest }: DotTextProps) {
  const box = useRef<HTMLElement>(null);
  const held = useRef(false);
  const at = useRef({ x: 0.75, y: 0.5 });

  function place() {
    box.current?.style.setProperty("--x", `${at.current.x * 100}%`);
    box.current?.style.setProperty("--y", `${at.current.y * 100}%`);
  }

  useFrame(box, (time, delta) => {
    if (held.current || !delta) return place();
    const goal = { x: 0.5 + Math.sin(time * 0.7) * 0.5, y: 0.5 + Math.sin(time * 1.13) * 0.35 };
    at.current.x += (goal.x - at.current.x) * Math.min(1, delta * 3);
    at.current.y += (goal.y - at.current.y) * Math.min(1, delta * 3);
    place();
  });

  return (
    <Tag
      ref={box as never}
      className={cx("persona-dot-text", className)}
      style={{ "--dot": `${dot}px`, "--reach": `${reach}em`, ...style } as CSSProperties}
      onPointerMove={(event: PointerEvent<HTMLElement>) => {
        const edge = event.currentTarget.getBoundingClientRect();
        held.current = true;
        at.current = { x: (event.clientX - edge.left) / edge.width, y: (event.clientY - edge.top) / edge.height };
        place();
        onPointerMove?.(event);
      }}
      onPointerLeave={(event: PointerEvent<HTMLElement>) => {
        held.current = false;
        onPointerLeave?.(event);
      }}
      {...rest}
    >
      {children}
      {sizes.map((size, i) => (
        <span key={size} aria-hidden="true" style={{ "--size": size, "--fall": 1 - i / sizes.length } as CSSProperties}>
          {children}
        </span>
      ))}
    </Tag>
  );
}
