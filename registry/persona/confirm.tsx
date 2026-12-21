"use client";

import type { ReactNode } from "react";
import { Button } from "./button";
import { CallingCard } from "./calling-card";

export interface ConfirmProps {
  /** Shows the dialog. Set it to false in onCancel and onConfirm. */
  open: boolean;
  /** The question, phrased so Yes and No make sense. */
  title: string;
  children: ReactNode;
  /** Says what happens, like "Delete save". */
  confirmLabel: string;
  /** Text of the button that backs out. */
  cancelLabel?: string;
  /** Called when the reader picks the confirm button. */
  onConfirm: () => void;
  /** Called for the cancel button, Escape and a click outside. */
  onCancel: () => void;
}

/** A calling card with a choice. `onConfirm` runs first, then the card closes through `onCancel`. */
export function Confirm({ open, title, children, confirmLabel, cancelLabel = "Cancel", onConfirm, onCancel }: ConfirmProps) {
  return (
    <CallingCard
      role="alertdialog"
      open={open}
      onClose={onCancel}
      title={title}
      footer={
        <>
          <Button type="submit" tone="paper">
            {cancelLabel}
          </Button>
          <Button type="submit" tone="ink" onClick={onConfirm}>
            {confirmLabel}
          </Button>
        </>
      }
    >
      {children}
    </CallingCard>
  );
}
