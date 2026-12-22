"use client";

import "./persona.css";
import "./shout.css";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { cx } from "./cx";
import { useStill } from "./use-frame";

export interface ShoutProps {
  /** One entry per line. Every line is stretched to the full width, so short words come out huge. */
  lines: string[];
  /** The element to render, like h1 for a page title. */
  as?: "p" | "h1" | "h2" | "h3";
  /** Seconds before it's shouted again. Once if left out. */
  every?: number;
  className?: string;
}

/** Words slammed onto the page one line at a time, each with its echo still ringing behind it. */
export function Shout({ lines, as: Tag = "p", every, className }: ShoutProps) {
  const box = useRef<HTMLElement>(null);
  const [run, setRun] = useState(0);
  const still = useStill();
  const text = lines.join(" ");

  // Letter widths depend on the font, so measure each line once it has loaded and size it to fit.
  useEffect(() => {
    let live = true;
    const fit = () => {
      if (!live) return;
      box.current?.querySelectorAll<HTMLElement>("[data-line]").forEach((line) => {
        const ruler = line.firstElementChild as HTMLElement;
        const size = parseFloat(getComputedStyle(line).fontSize);
        if (ruler.offsetWidth) line.style.setProperty("--fit", `${(size / ruler.offsetWidth) * 94}cqi`);
      });
    };
    fit();
    void document.fonts.ready.then(fit);
    return () => {
      live = false;
    };
  }, [text, run]);

  useEffect(() => {
    if (!every || still) return;
    const timer = setInterval(() => setRun((now) => now + 1), every * 1000);
    return () => clearInterval(timer);
  }, [every, still]);

  return (
    <Tag ref={box as never} className={cx("persona-shout", className)}>
      <span className="persona-sr">{text}</span>
      <span key={run} aria-hidden="true" className="persona-shout__lines">
        {lines.map((line, i) => (
          <span key={i} data-line data-odd={i % 2 ? "" : undefined} style={{ "--i": i } as CSSProperties}>
            <span>{line}</span>
            <i>{line}</i>
            <i>{line}</i>
            <i>{line}</i>
          </span>
        ))}
      </span>
    </Tag>
  );
}
