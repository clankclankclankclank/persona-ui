"use client";

import "./persona.css";
import "./prism-menu.css";
import { useRef, useState, type CSSProperties, type ReactNode } from "react";
import { cx } from "./cx";
import { nextIndex } from "./keys";

export interface PrismItem {
  /** Passed to the callbacks. */
  id: string;
  /** One or two short words. */
  label: string;
  /** A line under the label. */
  note?: string;
  /** Stands at the right end of the face: a Mask, a Glyph, an image. */
  picture?: ReactNode;
}

export interface PrismMenuProps {
  "aria-label": string;
  /** One face each. Three to eight. */
  items: PrismItem[];
  /** The face in front. */
  value: string;
  /** Called when another face comes to the front. */
  onValueChange: (id: string) => void;
  /** Called when the front face is clicked or confirmed with Enter. */
  onSelect?: (id: string) => void;
  className?: string;
}

/** A heavy bar with a menu item on every side. Roll it with a drag, a click or the arrow keys. */
export function PrismMenu({ items, value, onValueChange, onSelect, className, "aria-label": label }: PrismMenuProps) {
  const sides = items.length;
  const slice = 360 / sides;
  const front = Math.max(0, items.findIndex((item) => item.id === value));
  // Counts on past a full turn, so going from the last face to the first doesn't unwind.
  const [turns, setTurns] = useState(front);
  const [pull, setPull] = useState(0);
  const grip = useRef<{ y: number; face: number; far: boolean }>(undefined);
  const faces = useRef<(HTMLButtonElement | null)[]>([]);
  const at = (turn: number) => ((turn % sides) + sides) % sides;
  const shortest = (to: number, from: number) => from + ((((to - at(from) + sides / 2) % sides) + sides) % sides) - sides / 2;
  const shown = at(turns) === front ? turns : Math.round(shortest(front, turns));

  function roll(turn: number) {
    setTurns(turn);
    if (at(turn) !== front) onValueChange(items[at(turn)].id);
  }

  return (
    <div
      role="group"
      aria-label={label}
      className={cx("persona-prism", className)}
      data-held={pull !== 0 || undefined}
      style={{ "--sides": sides, "--turn": `${shown * slice + pull}deg`, "--deep": 0.5 / Math.tan(Math.PI / sides) } as CSSProperties}
      onKeyDown={(event) => {
        const next = nextIndex(event.key, front, sides);
        if (next === undefined) return;
        event.preventDefault();
        roll(Math.round(shortest(next, shown)));
        faces.current[next]?.focus({ preventScroll: true });
      }}
      onPointerDown={(event) => {
        if (event.button === 0) grip.current = { y: event.clientY, face: event.currentTarget.offsetHeight * 0.45, far: false };
      }}
      onPointerMove={(event) => {
        // Let go somewhere outside.
        if (event.buttons === 0) grip.current = undefined;
        if (!grip.current) return;
        const moved = grip.current.y - event.clientY;
        if (!grip.current.far && Math.abs(moved) < 6) return;
        if (!grip.current.far) event.currentTarget.setPointerCapture(event.pointerId);
        grip.current.far = true;
        setPull((moved / grip.current.face) * slice);
      }}
      onPointerUp={() => {
        if (grip.current?.far) roll(Math.round(shown + pull / slice));
        setPull(0);
        grip.current = undefined;
      }}
      onPointerCancel={() => {
        setPull(0);
        grip.current = undefined;
      }}
    >
      <div className="persona-prism__tilt">
        <div className="persona-prism__bar">
          {items.map((item, i) => (
            <button
              key={item.id}
              ref={(node) => {
                faces.current[i] = node;
              }}
              type="button"
              tabIndex={i === front ? 0 : -1}
              aria-current={i === front || undefined}
              // Neighbours never share a colour, not even where the last face meets the first.
              data-paint={i === sides - 1 && sides % 3 === 1 ? 1 : i % 3}
              style={{ "--at": `${i * slice}deg` } as CSSProperties}
              onClick={() => (i === front ? onSelect?.(item.id) : roll(Math.round(shortest(i, shown))))}
            >
              <span>
                {item.label}
                {item.note && <small>{item.note}</small>}
              </span>
              {item.picture && (
                <i className="persona-prism__picture" aria-hidden="true">
                  {item.picture}
                </i>
              )}
            </button>
          ))}
          <i className="persona-prism__cap" style={{ "--end": -1, clipPath: cap(sides) } as CSSProperties} />
          <i className="persona-prism__cap" style={{ "--end": 1, clipPath: cap(sides) } as CSSProperties} />
        </div>
      </div>
    </div>
  );
}

/** The bar's cross-section, with a flat side facing front. */
function cap(sides: number) {
  const corner = (i: number) => {
    const angle = ((i + 0.5) / sides) * Math.PI * 2;
    return `${(50 + 50 * Math.cos(angle)).toFixed(2)}% ${(50 + 50 * Math.sin(angle)).toFixed(2)}%`;
  };
  return `polygon(${Array.from({ length: sides }, (_, i) => corner(i)).join()})`;
}
