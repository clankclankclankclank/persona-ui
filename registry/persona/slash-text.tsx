"use client";

import "./persona.css";
import "./slash-text.css";
import { useEffect, useState, type CSSProperties, type HTMLAttributes } from "react";
import { cx } from "./cx";
import { useStill } from "./use-frame";

export interface SlashTextProps extends Omit<HTMLAttributes<HTMLElement>, "children"> {
  children: string;
  /** The element to render, like h1 for a page title. */
  as?: "span" | "p" | "h1" | "h2" | "h3";
  /** Seconds between cuts. It's cut once, and again on hover, if left out. */
  every?: number;
}

/** A blade goes through the words. For a moment nothing happens, then the top half slides off. */
export function SlashText({ children, as: Tag = "span", every, className, ...rest }: SlashTextProps) {
  const [cut, setCut] = useState(0);
  const still = useStill();
  useEffect(() => {
    if (!every || still) return;
    const timer = setInterval(() => setCut((now) => now + 1), every * 1000);
    return () => clearInterval(timer);
  }, [every, still]);

  return (
    <Tag className={cx("persona-slash-text", className)} onPointerEnter={() => setCut(cut + 1)} {...rest}>
      <span className="persona-sr">{children}</span>
      <span aria-hidden="true" className="persona-slash-text__body" key={cut}>
        <span data-half="low">{children}</span>
        <span data-half="high">{children}</span>
        <i className="persona-slash-text__blade" />
        {Array.from({ length: 10 }, (_, i) => (
          <i key={i} className="persona-slash-text__chip" style={{ "--x": `${6 + i * 10}%`, "--fly": `${((i * 37) % 11) - 5}`, "--turn": `${(i * 83) % 360}deg` } as CSSProperties} />
        ))}
      </span>
    </Tag>
  );
}
