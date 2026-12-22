"use client";

import "./persona.css";
import "./shop-counter.css";
import { useState, type CSSProperties, type ReactNode } from "react";
import { cx } from "./cx";

export interface ShopItem {
  /** Key in the bag. */
  id: string;
  /** The big line. */
  name: string;
  /** Per piece. */
  price: number;
  /** Shown small in the list and huge on the display. A Glyph works well. */
  icon: ReactNode;
  /** What it does, on the display. */
  about: string;
  /** How many can be bought. */
  stock?: number;
}

export interface ShopCounterProps {
  /** On the sign. */
  title: string;
  /** Top to bottom. */
  items: ShopItem[];
  /** How many of each are in the bag, by id. */
  bag: Record<string, number>;
  /** Called with the new bag. */
  onBagChange: (bag: Record<string, number>) => void;
  /** Money to spend. Plus buttons stop working when the next one is too dear. */
  budget: number;
  /** Turns a number into a price. */
  format?: (value: number) => string;
  /** Called with the bag. */
  onBuy: (bag: Record<string, number>) => void;
  /** On the button. */
  buyLabel?: string;
  className?: string;
}

/** A shop shelf with a loud display. Works as a cart, a plan picker or a menu to order from. */
export function ShopCounter({ title, items, bag, onBagChange, budget, format = (value) => `$${value.toLocaleString("en")}`, onBuy, buyLabel = "Buy", className }: ShopCounterProps) {
  const [shown, setShown] = useState(items[0]?.id);
  const item = items.find((entry) => entry.id === shown) ?? items[0];
  const total = items.reduce((sum, entry) => sum + entry.price * (bag[entry.id] ?? 0), 0);
  const left = budget - total;

  return (
    <section aria-label={title} className={cx("persona-shop", className)}>
      {item && (
        <div className="persona-shop__display" aria-live="polite">
          <h3>{title}</h3>
          <span className="persona-shop__icon" key={item.id} aria-hidden="true">
            {item.icon}
          </span>
          <p>
            <strong>{item.name}</strong>
            {item.about}
          </p>
        </div>
      )}
      <div className="persona-shop__list">
        <ul>
          {items.map((entry, i) => {
            const count = bag[entry.id] ?? 0;
            const set = (next: number) => onBagChange({ ...bag, [entry.id]: next });
            return (
              <li key={entry.id} data-shown={entry.id === item?.id || undefined} style={{ "--i": i } as CSSProperties} onPointerEnter={() => setShown(entry.id)} onFocus={() => setShown(entry.id)}>
                <span aria-hidden="true">{entry.icon}</span>
                <strong>{entry.name}</strong>
                <em>{format(entry.price)}</em>
                <div role="group" aria-label={`${entry.name}, how many`}>
                  <button type="button" aria-label="One less" disabled={count === 0} onClick={() => set(count - 1)}>
                    −
                  </button>
                  <output key={count}>{count}</output>
                  <button type="button" aria-label="One more" disabled={entry.price > left || count >= (entry.stock ?? Infinity)} onClick={() => set(count + 1)}>
                    +
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
        <footer>
          <dl>
            <div>
              <dt>In the bag</dt>
              <dd>{format(total)}</dd>
            </div>
            <div>
              <dt>Left over</dt>
              <dd>{format(left)}</dd>
            </div>
          </dl>
          <button type="button" className="persona-shop__buy" disabled={total === 0} onClick={() => onBuy(bag)}>
            {buyLabel}
          </button>
        </footer>
      </div>
    </section>
  );
}
