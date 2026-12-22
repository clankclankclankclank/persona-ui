"use client";

import "./persona.css";
import "./evidence-board.css";
import { useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import { cx } from "./cx";

export interface Evidence {
  /** Passed to onValueChange, and used in links. */
  id: string;
  /** The photo. */
  src: string;
  /** What's in the photo. */
  alt: string;
  /** Scribbled under it. */
  caption: string;
  /** Where the pin goes, in percent of the board. */
  x: number;
  y: number;
}

export interface EvidenceBoardProps {
  "aria-label": string;
  /** Photos on the board. They can be dragged, or moved with the arrow keys. */
  items: Evidence[];
  /** Pairs of ids joined with string. */
  links?: [from: string, to: string][];
  /** The photo being looked at. Its strings light up. */
  value?: string;
  /** Called when a photo is picked. */
  onValueChange?: (id: string) => void;
  className?: string;
}

const arrows: Record<string, [number, number]> = { ArrowLeft: [-2, 0], ArrowRight: [2, 0], ArrowUp: [0, -2], ArrowDown: [0, 2] };
const keep = (value: number, low: number, high: number) => Math.min(Math.max(value, low), high);

/** Photos, pins and too much string. Move a photo and the string follows. */
export function EvidenceBoard({ items, links = [], value, onValueChange, className, "aria-label": label }: EvidenceBoardProps) {
  const board = useRef<HTMLDivElement>(null);
  const grip = useRef<{ id: string; x: number; y: number }>(undefined);
  const [moved, setMoved] = useState<Record<string, { x: number; y: number }>>({});
  const [top, setTop] = useState<string[]>([]);
  const spot = (item: Evidence) => moved[item.id] ?? { x: item.x, y: item.y };
  const put = (id: string, x: number, y: number) => setMoved((now) => ({ ...now, [id]: { x: keep(x, 12, 88), y: keep(y, 5, 78) } }));

  function pick(id: string) {
    setTop((now) => [...now.filter((other) => other !== id), id]);
    onValueChange?.(id);
  }

  function percent(event: PointerEvent) {
    const box = board.current!.getBoundingClientRect();
    return { x: ((event.clientX - box.left) / box.width) * 100, y: ((event.clientY - box.top) / box.height) * 100 };
  }

  return (
    <div ref={board} role="group" aria-label={label} className={cx("persona-board", className)}>
      {items.map((item, i) => {
        const { x, y } = spot(item);
        return (
          <button
            key={item.id}
            type="button"
            aria-pressed={item.id === value}
            aria-label={`${item.caption}. ${item.alt}`}
            aria-roledescription="movable photo"
            style={{ left: `${x}%`, top: `${y}%`, zIndex: top.indexOf(item.id) + 1, "--lean": `${[-5, 4, -2, 6, -7][i % 5]}deg` } as CSSProperties}
            onClick={() => pick(item.id)}
            onKeyDown={(event: KeyboardEvent) => {
              const step = arrows[event.key];
              if (!step) return;
              event.preventDefault();
              put(item.id, x + step[0], y + step[1]);
            }}
            onPointerDown={(event) => {
              const now = percent(event);
              grip.current = { id: item.id, x: x - now.x, y: y - now.y };
              event.currentTarget.setPointerCapture(event.pointerId);
            }}
            onPointerMove={(event) => {
              if (grip.current?.id !== item.id) return;
              const now = percent(event);
              put(item.id, now.x + grip.current.x, now.y + grip.current.y);
            }}
            onPointerUp={() => (grip.current = undefined)}
            onPointerCancel={() => (grip.current = undefined)}
          >
            <span className="persona-board__photo">
              <img src={item.src} alt="" draggable={false} />
            </span>
            <span className="persona-board__note">{item.caption}</span>
          </button>
        );
      })}
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {links.map(([from, to]) => {
          const ends = [from, to].map((id) => items.find((item) => item.id === id)).map((item) => item && spot(item));
          if (!ends[0] || !ends[1]) return null;
          const [a, b] = ends as { x: number; y: number }[];
          // Close pins leave the string slack; far ones pull it straight.
          const slack = Math.max(2, 16 - Math.hypot(a.x - b.x, a.y - b.y) * 0.2);
          const d = `M${a.x} ${a.y}Q${(a.x + b.x) / 2} ${(a.y + b.y) / 2 + slack} ${b.x} ${b.y}`;
          return (
            <g key={from + to} data-lit={from === value || to === value || undefined}>
              <path d={d} />
              <path d={d} />
            </g>
          );
        })}
      </svg>
      {items.map((item) => (
        <i key={item.id} data-lit={item.id === value || undefined} style={{ left: `${spot(item).x}%`, top: `${spot(item).y}%` }} />
      ))}
    </div>
  );
}
