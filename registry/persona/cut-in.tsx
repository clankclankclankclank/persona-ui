"use client";

import "./persona.css";
import "./cut-in.css";
import type { CSSProperties } from "react";
import { useSplash } from "./use-splash";

export interface CutInProps {
  /** Plays the cut-in. Set it to false in onDone. */
  open: boolean;
  /** Read to screen readers in place of the picture. */
  label: string;
  /** Called when the strip is gone. Set `open` to false here. */
  onDone: () => void;
  /** Total time on screen in milliseconds. */
  duration?: number;
}

/** A strip of glaring eyes that slashes across the screen before something big. */
export function CutIn({ open, label, onDone, duration = 1300 }: CutInProps) {
  const ref = useSplash(open, duration, onDone);
  return (
    <>
      <span className="persona-sr" role="status">
        {open ? label : ""}
      </span>
      <div ref={ref} popover="manual" aria-hidden="true" className="persona-cutin" style={{ "--duration": `${duration}ms` } as CSSProperties}>
        <div className="persona-cutin__strip">
          <CutInEyes />
        </div>
      </div>
    </>
  );
}

export function CutInEyes() {
  return (
    <svg viewBox="0 0 900 200" aria-hidden="true">
      <Eye />
      <g transform="translate(900 0) scale(-1 1)">
        <Eye />
      </g>
    </svg>
  );
}

function Eye() {
  return (
    <>
      <path fill="var(--persona-ink)" d="M70 40 370 78 420 128 350 104 110 74Z" />
      <path fill="var(--persona-ink)" d="M96 116 180 82 330 104 404 158 330 172 190 170 128 146 84 150Z" />
      <path fill="var(--persona-paper)" d="M140 126 192 104 318 118 372 152 322 160 204 156Z" />
      <path fill="var(--persona-main)" d="M222 107 292 115 300 140 276 159 236 157 216 136Z" />
      <path fill="var(--persona-ink)" d="M246 118 272 121 274 142 254 146 240 134Z" />
      <path fill="var(--persona-paper)" d="M232 114 248 116 244 128 230 124Z" />
    </>
  );
}
