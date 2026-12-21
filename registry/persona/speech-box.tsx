"use client";

import "./persona.css";
import "./speech-box.css";
import { useEffect, useState } from "react";
import { Button } from "./button";
import { cx } from "./cx";

export interface SpeechBoxProps {
  /** Name on the tag over the box. */
  speaker: string;
  /** One entry per screen of dialogue. Give the box a new `key` to restart it. */
  lines: string[];
  /** Called when the reader moves past the last line. */
  onEnd: () => void;
  /** Milliseconds per character. */
  speed?: number;
  className?: string;
}

export function SpeechBox({ speaker, lines, onEnd, speed = 26, className }: SpeechBoxProps) {
  const [line, setLine] = useState(0);
  const [shown, setShown] = useState(0);
  const text = lines[line] ?? "";
  const chars = Array.from(text);
  const typing = shown < chars.length;

  useEffect(() => {
    if (!typing) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = setTimeout(() => setShown(still ? chars.length : shown + 1), still ? 0 : speed);
    return () => clearTimeout(timer);
  }, [typing, shown, chars.length, speed]);

  function advance() {
    if (typing) return setShown(chars.length);
    if (line >= lines.length - 1) return onEnd();
    setLine(line + 1);
    setShown(0);
  }

  return (
    <div className={cx("persona-speech", className)}>
      <span className="persona-speech__name">{speaker}</span>
      <p className="persona-sr" aria-live="polite">
        {text}
      </p>
      {/* The untyped rest is laid out but hidden, so the box never resizes mid-line. */}
      <p className="persona-speech__text" aria-hidden="true">
        {chars.slice(0, shown).join("")}
        <span>{chars.slice(shown).join("")}</span>
      </p>
      <Button className="persona-speech__next" onClick={advance}>
        {typing ? "Skip" : line < lines.length - 1 ? "Next" : "Done"}
      </Button>
    </div>
  );
}
