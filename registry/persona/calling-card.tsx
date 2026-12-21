"use client";

import "./persona.css";
import "./calling-card.css";
import { useEffect, useId, useRef, type ReactNode } from "react";
import { Button } from "./button";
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
  /** Buttons to show in place of the single close button. */
  footer?: ReactNode;
  role?: "dialog" | "alertdialog";
  className?: string;
}

export function CallingCard({ open, onClose, title, children, closeLabel = "Close", footer, role, className }: CallingCardProps) {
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
      role={role}
      aria-labelledby={titleId}
      className={cx("persona-calling", className)}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
    >
      <div className="persona-calling__sheet">
        <Magpie className="persona-calling__mark" />
        <RansomText as="h2" id={titleId} seed={5} className="persona-calling__title">
          {title}
        </RansomText>
        <div className="persona-calling__body">{children}</div>
        <form method="dialog" className="persona-calling__footer">
          {footer ?? (
            <Button type="submit" tone="ink">
              {closeLabel}
            </Button>
          )}
        </form>
      </div>
    </dialog>
  );
}
