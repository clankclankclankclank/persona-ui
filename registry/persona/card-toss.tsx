"use client";

import "./persona.css";
import "./card-toss.css";
import { useRef, useState, type CSSProperties, type ReactNode } from "react";
import { flushSync } from "react-dom";
import { cx } from "./cx";
import { useStill } from "./use-frame";

export interface CardTossProps {
  "aria-label": string;
  /** Top of the pile first. A thrown card goes to the bottom. */
  cards: { /** Passed to onToss. */ id: string; /** Names the card. */ label: string; /** What's printed on it. */ content: ReactNode }[];
  /** Called after a card has been thrown. */
  onToss?: (id: string, side: "left" | "right") => void;
  /** What throwing it left means. Stamped on the card, and on a button. */
  left?: string;
  /** What throwing it right means. */
  right?: string;
  /** Width divided by height. */
  ratio?: number;
  className?: string;
}

/** A pile of cards to throw away, left or right. Flick one, press an arrow key, or use the buttons. */
export function CardToss({ cards, onToss, left = "No", right = "Yes", ratio = 3 / 4, className, "aria-label": label }: CardTossProps) {
  const [thrown, setThrown] = useState(0);
  const [pull, setPull] = useState({ x: 0, y: 0 });
  const [held, setHeld] = useState(false);
  const grip = useRef<{ x: number; y: number }>(undefined);
  const flying = useRef(false);
  const top = useRef<HTMLLIElement>(null);
  const still = useStill();
  const count = cards.length;
  if (count === 0) return null;

  async function toss(side: "left" | "right") {
    const card = top.current;
    if (!card || flying.current) return;
    flying.current = true;
    const way = side === "left" ? -1 : 1;
    const out = card.offsetWidth * 1.6 * way;
    const flight =
      !still &&
      card.animate({ transform: [getComputedStyle(card).transform, `translate3d(${out}px, ${pull.y * 1.8 - 60}px, 9rem) rotateY(${way * 50}deg) rotate(${way * 38}deg)`], opacity: [1, 1, 0] }, { duration: 340, easing: "cubic-bezier(0.3, 0.1, 0.7, 1)", fill: "forwards" });
    if (flight) await flight.finished.catch(() => {});
    flying.current = false;
    // The pile has to be reordered before the thrown card shows itself again.
    flushSync(() => {
      setPull({ x: 0, y: 0 });
      setThrown((now) => now + 1);
    });
    if (flight) flight.cancel();
    onToss?.(cards[thrown % count].id, side);
  }

  const lean = Math.max(-1, Math.min(1, pull.x / 120));
  return (
    <div
      role="group"
      aria-label={label}
      className={cx("persona-toss", className)}
      style={{ "--ratio": ratio } as CSSProperties}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") toss("left");
        if (event.key === "ArrowRight") toss("right");
      }}
    >
      <ol>
        {cards.map((card, i) => {
          const depth = (((i - thrown) % count) + count) % count;
          return (
            <li
              key={card.id}
              ref={depth === 0 ? top : undefined}
              aria-label={card.label}
              aria-hidden={depth > 0 || undefined}
              inert={depth > 0}
              data-top={depth === 0 || undefined}
              data-held={(depth === 0 && held) || undefined}
              style={{ "--depth": Math.min(depth, 4), "--lean": `${[0, -5, 6, -9, 4][Math.min(depth, 4)]}deg`, zIndex: count - depth, ...(depth === 0 && { "--x": `${pull.x}px`, "--y": `${pull.y}px`, "--way": lean }) } as CSSProperties}
              onPointerDown={(event) => {
                if (depth || flying.current || event.button !== 0 || (event.target as Element).closest("a, button, input")) return;
                event.currentTarget.setPointerCapture(event.pointerId);
                grip.current = { x: event.clientX, y: event.clientY };
                setHeld(true);
              }}
              onPointerMove={(event) => {
                if (grip.current) setPull({ x: event.clientX - grip.current.x, y: event.clientY - grip.current.y });
              }}
              onPointerUp={(event) => {
                if (!grip.current) return;
                grip.current = undefined;
                setHeld(false);
                if (Math.abs(pull.x) > event.currentTarget.offsetWidth * 0.28) toss(pull.x < 0 ? "left" : "right");
                else setPull({ x: 0, y: 0 });
              }}
              onPointerCancel={() => {
                grip.current = undefined;
                setHeld(false);
                setPull({ x: 0, y: 0 });
              }}
            >
              <div className="persona-toss__card">{card.content}</div>
              {depth === 0 && (
                <>
                  <b data-side="left" aria-hidden="true">
                    {left}
                  </b>
                  <b data-side="right" aria-hidden="true">
                    {right}
                  </b>
                </>
              )}
            </li>
          );
        })}
      </ol>
      <div className="persona-toss__keys">
        <button type="button" onClick={() => toss("left")}>
          {left}
        </button>
        <button type="button" onClick={() => toss("right")}>
          {right}
        </button>
      </div>
      <span role="status" className="persona-sr">
        {cards[thrown % count].label}
      </span>
    </div>
  );
}
