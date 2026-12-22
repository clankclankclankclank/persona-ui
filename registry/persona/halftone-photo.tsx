"use client";

import "./persona.css";
import "./halftone-photo.css";
import { useRef, type CSSProperties } from "react";
import { cx } from "./cx";
import { useFrame } from "./use-frame";

export interface HalftonePhotoProps {
  /** Any picture. Strong light and shadow print best. */
  src: string;
  /** What's in the picture. */
  alt: string;
  /** Written on the strip at the bottom. */
  caption?: string;
  /** Distance between dots in pixels. */
  dot?: number;
  /** Width of the star that shows the clean picture, as a share of the photo from 0 to 1. */
  lens?: number;
  /** Width divided by height. */
  ratio?: number;
  className?: string;
}

/** A photo printed in ink dots on coloured paper. A star-shaped hole follows the pointer and shows the original. */
export function HalftonePhoto({ src, alt, caption, dot = 7, lens = 0.5, ratio = 4 / 3, className }: HalftonePhotoProps) {
  const box = useRef<HTMLElement>(null);
  const held = useRef(false);
  const at = useRef({ x: 0.6, y: 0.42 });
  const place = () => {
    box.current?.style.setProperty("--x", `${at.current.x * 100}%`);
    box.current?.style.setProperty("--y", `${at.current.y * 100}%`);
  };

  useFrame(box, (time, delta) => {
    if (held.current || !delta) return place();
    // Nobody's looking through it, so it looks around by itself.
    const goal = { x: 0.5 + Math.sin(time * 0.5) * 0.3, y: 0.48 + Math.sin(time * 0.83) * 0.2 };
    at.current.x += (goal.x - at.current.x) * Math.min(1, delta * 2.5);
    at.current.y += (goal.y - at.current.y) * Math.min(1, delta * 2.5);
    place();
  });

  return (
    <figure
      ref={box}
      className={cx("persona-print", className)}
      style={{ "--dot": `${dot}px`, "--lens": lens, "--ratio": ratio } as CSSProperties}
      onPointerMove={(event) => {
        const edge = event.currentTarget.getBoundingClientRect();
        held.current = true;
        at.current = { x: (event.clientX - edge.left) / edge.width, y: (event.clientY - edge.top) / edge.height };
        place();
      }}
      onPointerLeave={() => {
        held.current = false;
      }}
    >
      <div className="persona-print__sheet">
        <div className="persona-print__ink">
          <img src={src} alt={alt} draggable={false} />
        </div>
        <i className="persona-print__tint" />
        <div className="persona-print__lens" aria-hidden="true">
          <img src={src} alt="" draggable={false} />
        </div>
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}
