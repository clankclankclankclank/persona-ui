"use client";

import "./persona.css";
import "./finisher.css";
import { useRef, type CSSProperties, type ReactNode } from "react";
import { Magpie } from "./magpie";
import { Mask } from "./masks";
import { RansomText } from "./ransom-text";
import { useFrame } from "./use-frame";
import { useSplash } from "./use-splash";

export interface FinisherProps {
  /** Plays the finisher. Set it to false in onDone. */
  open: boolean;
  /** Lands in ransom letters at the end. */
  title: string;
  /** Faces that slam in first, one slice each. */
  crew?: ReactNode[];
  /** Called when the splash ends, or early on a click or Escape. Set `open` to false here. */
  onDone: () => void;
  /** Total time on screen in milliseconds. */
  duration?: number;
}

const usual = [<Mask key="fox" name="fox" />, <Mask key="magpie" name="magpie" />, <Mask key="hound" name="hound" />];

/** The crew slams in, the screen tears, ink goes everywhere and the title lands. */
export function Finisher({ open, title, crew = usual, onDone, duration = 3200 }: FinisherProps) {
  const ref = useSplash(open, duration, onDone);

  return (
    <>
      <span className="persona-sr" role="status">
        {open ? title : ""}
      </span>
      <div ref={ref} popover="manual" aria-hidden="true" className="persona-finisher" style={{ "--duration": `${duration}ms` } as CSSProperties} onClick={onDone}>
        {open && (
          <>
            <Splatter start={(duration * 0.36) / 1000} />
            <Magpie className="persona-finisher__bird" />
            <div className="persona-finisher__band">
              <RansomText animate seed={11}>
                {title}
              </RansomText>
            </div>
            {crew.length > 0 &&
              ["top", "bottom"].map((half) => (
                <div key={half} className="persona-finisher__crew" data-half={half}>
                  {crew.map((face, i) => (
                    <div key={i} style={{ "--i": i } as CSSProperties}>
                      <span>{face}</span>
                    </div>
                  ))}
                </div>
              ))}
          </>
        )}
      </div>
    </>
  );
}

/** Speed lines redrawn in jumps, like held animation frames, with an ink burst over them. */
function Splatter({ start }: { start: number }) {
  const canvas = useRef<HTMLCanvasElement>(null);

  useFrame(canvas, (time, delta) => {
    const node = canvas.current;
    const pen = node?.getContext("2d");
    if (!node || !pen) return;
    const width = (node.width = node.clientWidth);
    const height = (node.height = node.clientHeight);
    const style = getComputedStyle(node);
    const reach = Math.hypot(width, height) / 2;
    const roll = (n: number) => Math.abs(Math.sin(n * 78.23) * 43758.5) % 1;
    // Eight drawings a second. Lines move, but light and dark never swap.
    const held = delta ? Math.floor(time * 8) : 0;

    pen.translate(width / 2, height * 0.42);
    pen.fillStyle = style.getPropertyValue("--persona-ink");
    for (let i = 0; i < 90; i++) {
      const angle = (i / 90) * Math.PI * 2 + roll(i + held * 0.01) * 0.05;
      const wide = 0.004 + roll(i + 0.4) * 0.024;
      const near = reach * (0.5 + roll(i + held * 3.1) * 0.24);
      pen.beginPath();
      pen.moveTo(Math.cos(angle) * near, Math.sin(angle) * near);
      pen.lineTo(Math.cos(angle - wide) * reach * 1.4, Math.sin(angle - wide) * reach * 1.4);
      pen.lineTo(Math.cos(angle + wide) * reach * 1.4, Math.sin(angle + wide) * reach * 1.4);
      pen.fill();
    }

    const since = delta ? time - start : 9;
    if (since <= 0) return;
    const grown = 1 - Math.exp(-since * 9);
    const spikes = 34;
    pen.beginPath();
    for (let i = 0; i < spikes; i++) {
      const angle = (i / spikes) * Math.PI * 2;
      const gap = Math.PI / spikes;
      const tip = reach * (0.42 + roll(i + 9) ** 2 * 0.46) * grown;
      const root = reach * 0.31 * grown;
      pen.quadraticCurveTo(Math.cos(angle - gap * 0.5) * root, Math.sin(angle - gap * 0.5) * root, Math.cos(angle) * tip, Math.sin(angle) * tip);
      pen.quadraticCurveTo(Math.cos(angle + gap * 0.5) * root, Math.sin(angle + gap * 0.5) * root, Math.cos(angle + gap) * root, Math.sin(angle + gap) * root);
    }
    pen.fill();
    for (let i = 0; i < 70; i++) {
      const angle = roll(i + 0.7) * Math.PI * 2;
      const far = reach * (0.45 + roll(i + 0.1) * 0.75) * (1 - Math.exp(-since * (4 + roll(i) * 6)));
      const size = (2 + roll(i + 0.9) ** 3 * 26) * (reach / 850);
      pen.beginPath();
      pen.ellipse(Math.cos(angle) * far, Math.sin(angle) * far, size * 1.7, size, angle, 0, Math.PI * 2);
      pen.fill();
    }
  });

  return <canvas ref={canvas} />;
}
