"use client";

import "./persona.css";
import "./reply-choices.css";
import { useRef, useState, type CSSProperties, type ReactNode } from "react";
import { cx } from "./cx";
import { nextIndex } from "./keys";

export interface Reply {
  /** Passed to onValueChange. */
  id: string;
  /** What you'd say. */
  label: string;
  /** What it gets you, on a tag at the end. */
  note?: string;
  /** Why it can't be said yet. The words stay hidden until this is gone. */
  locked?: string;
}

export interface ReplyChoicesProps {
  /** What they just said. */
  question: string;
  /** Who said it. */
  from?: string;
  /** Two to five answers. */
  replies: Reply[];
  /** The answer given. The others drop away. */
  value?: string;
  /** Called with the picked answer's id. */
  onValueChange: (id: string) => void;
  /** Their face, behind it all: a Mask or an image. */
  picture?: ReactNode;
  className?: string;
}

/** Someone's waiting for an answer. The one you're on grows and cuts across the rest. */
export function ReplyChoices({ question, from, replies, value, onValueChange, picture, className }: ReplyChoicesProps) {
  const [active, setActive] = useState(0);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  return (
    <fieldset
      className={cx("persona-reply", className)}
      data-said={value !== undefined || undefined}
      onKeyDown={(event) => {
        const next = nextIndex(event.key, active, replies.length);
        if (next === undefined) return;
        event.preventDefault();
        buttons.current[next]?.focus();
      }}
    >
      <legend>
        {from && <b>{from}</b>}
        <span>{question}</span>
      </legend>
      {picture && (
        <div className="persona-reply__face" aria-hidden="true">
          {picture}
        </div>
      )}
      {replies.map((reply, i) => (
        <button
          key={reply.id}
          ref={(node) => {
            buttons.current[i] = node;
          }}
          type="button"
          style={{ "--i": i } as CSSProperties}
          tabIndex={i === active ? 0 : -1}
          data-active={i === active || undefined}
          aria-pressed={reply.id === value}
          aria-disabled={reply.locked ? true : undefined}
          onFocus={() => setActive(i)}
          onPointerEnter={(event) => {
            if (event.pointerType === "mouse") setActive(i);
          }}
          onClick={() => {
            if (!reply.locked) onValueChange(reply.id);
          }}
        >
          <span className="persona-reply__words">{reply.locked ? <s aria-hidden="true">{reply.label}</s> : reply.label}</span>
          {(reply.locked ?? reply.note) && <small>{reply.locked ?? reply.note}</small>}
        </button>
      ))}
    </fieldset>
  );
}
