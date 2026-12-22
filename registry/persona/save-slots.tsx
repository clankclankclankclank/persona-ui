"use client";

import "./persona.css";
import "./save-slots.css";
import { useId, type CSSProperties, type ReactNode } from "react";
import { cx } from "./cx";

export interface SaveSlot {
  /** Passed to onValueChange. */
  id: string;
  /** The big line. Leave it out for an empty slot. */
  title?: string;
  /** The line under it, like the place or the day. */
  note?: string;
  /** Small facts on the right, like time played. */
  facts?: { label: string; value: string }[];
  /** A Mask or an image at the end of the ticket. */
  picture?: ReactNode;
}

export interface SaveSlotsProps {
  "aria-label": string;
  /** Numbered top to bottom. */
  slots: SaveSlot[];
  /** The slot sticking out. */
  value: string;
  /** Called with a slot's id. */
  onValueChange: (id: string) => void;
  /** Printed on a slot with no title. */
  emptyLabel?: string;
  className?: string;
}

/** A stack of tickets. The one you're on slides out. Works for files, projects or accounts. */
export function SaveSlots({ slots, value, onValueChange, emptyLabel = "Nothing here yet", className, "aria-label": label }: SaveSlotsProps) {
  const name = useId();
  return (
    <div role="radiogroup" aria-label={label} className={cx("persona-saves", className)}>
      {slots.map((slot, i) => (
        <label key={slot.id} data-empty={!slot.title || undefined} style={{ "--i": i } as CSSProperties}>
          <input type="radio" className="persona-sr" name={name} checked={slot.id === value} onChange={() => onValueChange(slot.id)} />
          <b aria-hidden="true">{String(i + 1).padStart(2, "0")}</b>
          <span className="persona-saves__text">
            <strong>{slot.title ?? emptyLabel}</strong>
            {slot.note && <span>{slot.note}</span>}
          </span>
          {slot.facts && (
            <span className="persona-saves__facts">
              {slot.facts.map((fact) => (
                <span key={fact.label}>
                  {fact.label} <em>{fact.value}</em>
                </span>
              ))}
            </span>
          )}
          {slot.picture && (
            <span className="persona-saves__picture" aria-hidden="true">
              {slot.picture}
            </span>
          )}
        </label>
      ))}
    </div>
  );
}
