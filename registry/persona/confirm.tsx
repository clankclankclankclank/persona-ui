"use client";

import type { ReactNode } from "react";
import { Button } from "./button";
import { CallingCard } from "./calling-card";

export interface ConfirmProps {
  open: boolean;
  title: string;
  children: ReactNode;
  confirmLabel: string;
  cancelLabel?: string;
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
