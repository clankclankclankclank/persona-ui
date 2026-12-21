"use client";

import "./persona.css";
import "./calling-card.css";
import { useEffect, useId, useRef, type ReactNode } from "react";
import { PersonaButton } from "./button";
import { cx } from "./cx";
import { Magpie } from "./magpie";
import { RansomText } from "./ransom-text";

export interface CallingCardProps {
  open: boolean;
  /** Called for the button, Escape and a click outside. Set `open` to false here. */
  onClose: () => void;
  title: string;
  children: ReactNode;
  closeLabel?: string;
  className?: string;
}

export function CallingCard({ open, onClose, title, children, closeLabel = "Close", className }: CallingCardProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = ref.current;
    if (open && !dialog?.open) dialog?.showModal();
    if (!open && dialog?.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      className={cx("persona-card", className)}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
    >
      <div className="persona-card__sheet">
        <Magpie className="persona-card__mark" />
        <RansomText as="h2" id={titleId} seed={5} className="persona-card__title">
          {title}
        </RansomText>
        <div className="persona-card__body">{children}</div>
        <form method="dialog">
          <PersonaButton type="submit" tone="ink">
            {closeLabel}
          </PersonaButton>
        </form>
      </div>
    </dialog>
  );
}
