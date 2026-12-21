import "./persona.css";
import "./select.css";
import { useId, type ReactNode, type SelectHTMLAttributes } from "react";
import { cx } from "./cx";

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  /** Printed above the select and read out with it. */
  label: ReactNode;
  /** The option elements. */
  children: ReactNode;
}

export function Select({ label, children, className, ...rest }: SelectProps) {
  const id = useId();
  return (
    <div className={cx("persona-select", className)}>
      <label htmlFor={id} className="persona-label">
        {label}
      </label>
      <div className="persona-slab">
        <select id={id} {...rest}>
          {children}
        </select>
      </div>
    </div>
  );
}
