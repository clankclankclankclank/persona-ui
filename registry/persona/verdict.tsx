"use client";

import "./persona.css";
import "./verdict.css";
import { useRef, type CSSProperties } from "react";
import { cx } from "./cx";
import { useFrame } from "./use-frame";

export interface VerdictProps {
  /** What people are asked. */
  question: string;
  /** Share who said yes, from 0 to 100. The number runs to it. */
  value: number;
  /** How many voted. */
  votes?: number;
  /** Word over the left number. */
  yesLabel?: string;
  /** Word over the right number. */
  noLabel?: string;
  /** Short lines from the crowd, scrolling past. */
  comments?: string[];
  className?: string;
}

/** A public poll on one screen: the split line swings to the result and the crowd talks over it. */
export function Verdict({ question, value, votes, yesLabel = "Yes", noLabel = "No", comments = [], className }: VerdictProps) {
  const frame = useRef<HTMLDivElement>(null);
  const yes = useRef<HTMLSpanElement>(null);
  const no = useRef<HTMLSpanElement>(null);
  const shown = useRef(50);
  const target = Math.min(Math.max(value, 0), 100);

  useFrame(frame, (_, delta) => {
    shown.current = delta ? shown.current + (target - shown.current) * Math.min(1, delta * 3.2) : target;
    frame.current?.style.setProperty("--yes", `${shown.current}`);
    if (yes.current) yes.current.textContent = shown.current.toFixed(1);
    if (no.current) no.current.textContent = (100 - shown.current).toFixed(1);
  });

  return (
    <div ref={frame} className={cx("persona-verdict", className)} style={{ "--count": comments.length } as CSSProperties}>
      <div className="persona-verdict__yes" aria-hidden="true" />
      <p className="persona-verdict__question">{question}</p>
      <div className="persona-verdict__numbers" role="img" aria-label={`${yesLabel} ${target}%, ${noLabel} ${100 - target}%`}>
        <span data-side="yes">
          <b>{yesLabel}</b>
          <strong>
            <span ref={yes}>{target.toFixed(1)}</span>
            <small>%</small>
          </strong>
        </span>
        <span data-side="no">
          <b>{noLabel}</b>
          <strong>
            <span ref={no}>{(100 - target).toFixed(1)}</span>
            <small>%</small>
          </strong>
        </span>
      </div>
      {votes !== undefined && <span className="persona-verdict__votes">{votes.toLocaleString()} votes</span>}
      {comments.length > 0 && (
        <ul className="persona-verdict__crowd" aria-label="What people are saying">
          {[...comments, ...comments].map((comment, i) => (
            <li key={i} aria-hidden={i >= comments.length || undefined}>
              {comment}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
