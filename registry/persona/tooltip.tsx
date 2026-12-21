"use client";

import "./persona.css";
import "./tooltip.css";
import { cloneElement, useId, useState, type ReactElement } from "react";

export interface TooltipProps {
  /** Shown on hover and focus, and read out as the description. */
  text: string;
  /** One focusable element, like a button or link. */
  children: ReactElement<{ "aria-describedby"?: string }>;
}

export function Tooltip({ text, children }: TooltipProps) {
  const id = useId();
  const [dismissed, setDismissed] = useState(false);
  return (
    <span
      className="persona-tooltip"
      data-dismissed={dismissed || undefined}
      onKeyDown={(event) => {
        if (event.key === "Escape") setDismissed(true);
      }}
      onPointerLeave={() => setDismissed(false)}
      onBlur={() => setDismissed(false)}
    >
      {cloneElement(children, { "aria-describedby": id })}
      <span role="tooltip" id={id}>
        {text}
      </span>
    </span>
  );
}
