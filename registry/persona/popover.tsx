import "./persona.css";
import "./popover.css";
import { useId, type ReactNode } from "react";
import { Button, type ButtonProps } from "./button";
import { cx } from "./cx";

export interface PopoverProps {
  /** Text on the button that opens it. */
  label: ReactNode;
  children: ReactNode;
  /** Background of the panel. */
  tone?: ButtonProps["tone"];
  className?: string;
}

/** Uses the browser's own popover: Escape and an outside click close it. */
export function Popover({ label, children, tone, className }: PopoverProps) {
  const id = useId();
  return (
    <span className={cx("persona-popover", className)}>
      <Button tone={tone} popoverTarget={id}>
        {label}
      </Button>
      <div id={id} popover="auto" className="persona-popover__body">
        <div className="persona-slab" data-tone="paper">
          {children}
        </div>
      </div>
    </span>
  );
}
