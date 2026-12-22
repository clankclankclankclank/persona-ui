import "./persona.css";
import "./accordion.css";
import { useId, type ReactNode } from "react";
import { cx } from "./cx";

export interface AccordionProps {
  /** Sections in order. Each has a title and the content it opens to. */
  items: { title: ReactNode; content: ReactNode }[];
  /** Let more than one stay open. */
  multiple?: boolean;
  /** The section that starts open, counted from 0. */
  defaultOpen?: number;
  className?: string;
}

/** Built on details elements, so it opens without any JavaScript. */
export function Accordion({ items, multiple = false, defaultOpen, className }: AccordionProps) {
  const name = useId();
  return (
    <div className={cx("persona-accordion", className)}>
      {items.map((item, i) => (
        <details key={i} name={multiple ? undefined : name} open={i === defaultOpen}>
          <summary>
            <span>{item.title}</span>
          </summary>
          <div>{item.content}</div>
        </details>
      ))}
    </div>
  );
}
