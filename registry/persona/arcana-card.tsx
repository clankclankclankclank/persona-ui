"use client";

import "./persona.css";
import "./arcana-card.css";
import { useRef, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import { ARCANA, ArcanaArt, type ArcanaName } from "./arcana-art";
import { cx } from "./cx";
import { nextIndex } from "./keys";
import { Magpie } from "./magpie";

export interface ArcanaCardProps {
  /** Which of the six pictures to print. */
  arcana: ArcanaName;
  /** Printed under the arcana, like the person it stands for. */
  subtitle?: string;
  /** Bond level, shown as stars. */
  rank?: number;
  /** How many stars a full bond has. */
  maxRank?: number;
  /** Shows the back of the card. */
  faceDown?: boolean;
  className?: string;
}

/** A tarot card that leans towards the pointer, with foil that catches the light. */
export function ArcanaCard({ arcana, subtitle, rank, maxRank = 10, faceDown, className }: ArcanaCardProps) {
  const { numeral, title } = ARCANA[arcana];

  function lean(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse") return;
    const card = event.currentTarget;
    const box = card.getBoundingClientRect();
    card.style.setProperty("--px", `${(event.clientX - box.left) / box.width}`);
    card.style.setProperty("--py", `${(event.clientY - box.top) / box.height}`);
  }

  function settle(event: PointerEvent<HTMLDivElement>) {
    event.currentTarget.style.removeProperty("--px");
    event.currentTarget.style.removeProperty("--py");
  }

  return (
    <div
      role="img"
      aria-label={faceDown ? "A face-down card" : [title, subtitle, rank !== undefined && `rank ${rank} of ${maxRank}`].filter(Boolean).join(", ")}
      className={cx("persona-arcana", className)}
      data-down={faceDown || undefined}
      onPointerMove={lean}
      onPointerLeave={settle}
    >
      <div className="persona-arcana__body">
        <div className="persona-arcana__front">
          <div className="persona-arcana__art">
            <ArcanaArt name={arcana} />
          </div>
          <span className="persona-arcana__numeral">{numeral}</span>
          <div className="persona-arcana__name">
            <strong>{title}</strong>
            {subtitle && <span>{subtitle}</span>}
          </div>
          {rank !== undefined && (
            <span className="persona-arcana__rank">
              {Array.from({ length: maxRank }, (_, i) => (
                <i key={i} data-on={i < rank || undefined} />
              ))}
            </span>
          )}
          <div className="persona-arcana__foil" />
        </div>
        <div className="persona-arcana__back">
          <Magpie />
          <Magpie />
        </div>
      </div>
    </div>
  );
}

export interface ArcanaSpreadProps {
  /** The hand, left to right. Each card takes the same props as ArcanaCard. */
  cards: (Omit<ArcanaCardProps, "faceDown" | "className"> & { id: string })[];
  /** The card pulled from the fan. */
  value: string;
  /** Called when a card is picked. */
  onValueChange: (id: string) => void;
  "aria-label": string;
  className?: string;
}

/** A hand of cards. The picked one stands up; the rest fan out behind it. */
export function ArcanaSpread({ cards, value, onValueChange, className, "aria-label": label }: ArcanaSpreadProps) {
  const active = Math.max(0, cards.findIndex((card) => card.id === value));
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  function onKeyDown(event: KeyboardEvent) {
    const next = nextIndex(event.key, active, cards.length, "horizontal");
    if (next === undefined) return;
    event.preventDefault();
    onValueChange(cards[next].id);
    buttons.current[next]?.focus();
  }

  return (
    <div role="listbox" aria-label={label} aria-orientation="horizontal" className={cx("persona-spread", className)} onKeyDown={onKeyDown}>
      <div className="persona-spread__ghost" aria-hidden="true" key={value}>
        {ARCANA[cards[active].arcana].numeral}
      </div>
      {cards.map(({ id, ...card }, i) => {
        const away = i - active;
        return (
          <button
            key={id}
            ref={(node) => {
              buttons.current[i] = node;
            }}
            type="button"
            role="option"
            aria-selected={!away}
            tabIndex={away ? -1 : 0}
            style={{ "--away": away, "--side": Math.sign(away), "--far": Math.abs(away), zIndex: cards.length - Math.abs(away) } as CSSProperties}
            onClick={() => onValueChange(id)}
          >
            <ArcanaCard {...card} />
          </button>
        );
      })}
    </div>
  );
}
