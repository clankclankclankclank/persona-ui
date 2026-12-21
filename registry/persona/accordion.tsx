import "./persona.css";
import "./accordion.css";
import { useId, type ReactNode } from "react";
import { cx } from "./cx";

export interface AccordionProps {
  items: { title: ReactNode; content: ReactNode }[];
  /** Let more than one stay open. */
  multiple?: boolean;
  className?: string;
}

/** Built on details elements, so it opens without any JavaScript. */
export function Accordion({ items, multiple = false, className }: AccordionProps) {
  const name = useId();
  return (
    <div className={cx("persona-accordion", className)}>
      {items.map((item, i) => (
        <details key={i} name={multiple ? undefined : name}>
          <summary>{item.title}</summary>
          <div>{item.content}</div>
        </details>
      ))}
    </div>
  );
}
