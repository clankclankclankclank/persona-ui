"use client";

import "./persona.css";
import "./turntable.css";
import { useRef, useState, type CSSProperties } from "react";
import { cx } from "./cx";
import { Magpie } from "./magpie";
import { useFrame, useStill } from "./use-frame";

export interface TurntableProps {
  /** Track name, big. */
  title: string;
  /** Printed under the title. */
  artist: string;
  /** Beats a minute. The record and the spikes keep time with it. */
  bpm?: number;
  /** Track length in seconds. */
  length: number;
  /** Spins the record and moves the clock. */
  playing: boolean;
  /** Called when the play button is pressed. */
  onPlayingChange: (playing: boolean) => void;
  /** Pass a Web Audio analyser to draw real sound instead of the beat. */
  analyser?: AnalyserNode;
  className?: string;
}

const clock = (seconds: number) => `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;

/** Now playing: a spinning record, a tone arm, and the music drawn as spikes. */
export function Turntable({ title, artist, bpm = 112, length, playing, onPlayingChange, analyser, className }: TurntableProps) {
  const frame = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const shown = useRef<HTMLSpanElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const played = useRef(0);
  const level = useRef(0);
  const [heard, setHeard] = useState<Uint8Array<ArrayBuffer> | null>(null);
  const still = useStill();
  if (analyser && heard?.length !== analyser.frequencyBinCount) setHeard(new Uint8Array(analyser.frequencyBinCount));

  useFrame(frame, (time, delta) => {
    if (playing) played.current = (played.current + delta) % length;
    level.current += ((playing ? 1 : 0) - level.current) * Math.min(1, delta * 4);
    if (shown.current) shown.current.textContent = clock(played.current);
    bar.current?.style.setProperty("--done", `${played.current / length}`);

    const node = canvas.current;
    const pen = node?.getContext("2d");
    if (!node || !pen) return;
    const ratio = Math.min(devicePixelRatio, 2);
    const width = node.clientWidth;
    const height = node.clientHeight;
    node.width = Math.round(width * ratio);
    node.height = Math.round(height * ratio);
    pen.scale(ratio, ratio);

    if (analyser && heard) analyser.getByteFrequencyData(heard);
    const style = getComputedStyle(node);
    const beat = (played.current * bpm) / 60;
    const kick = Math.exp(-(beat % 1) * 5);
    const layers = [
      ["--persona-deep", 1.0, 0.9],
      ["--persona-paper", 0.72, 1.7],
      ["--persona-main", 0.46, 2.6],
    ] as const;
    const spikes = Math.round(width / 15);

    layers.forEach(([color, tall, pace], layer) => {
      pen.fillStyle = style.getPropertyValue(color);
      pen.beginPath();
      pen.moveTo(0, height);
      for (let i = 0; i <= spikes; i++) {
        const x = (i / spikes) * width;
        const sound = heard ? heard[Math.floor((i / spikes) * heard.length * 0.7)] / 255 : (Math.sin(i * 0.9 + time * pace + layer) * 0.5 + 0.5) * (0.35 + kick * 0.65) * (0.4 + 0.6 * Math.abs(Math.sin(i * 0.23 + beat * 0.5)));
        const peak = height * (0.06 + sound * 0.9 * tall * level.current + (still ? 0.3 * tall : 0));
        pen.lineTo(x - width / spikes / 2, height - peak * 0.25);
        pen.lineTo(x, height - peak);
      }
      pen.lineTo(width, height);
      pen.fill();
    });
    frame.current?.style.setProperty("--kick", `${playing ? kick : 0}`);
  });

  return (
    <div ref={frame} className={cx("persona-deck", className)} data-playing={playing || undefined}>
      <canvas ref={canvas} className="persona-deck__wave" aria-hidden="true" />
      <div className="persona-deck__record" aria-hidden="true">
        <div className="persona-deck__vinyl">
          <Magpie />
        </div>
        <div className="persona-deck__arm" />
      </div>

      <div className="persona-deck__info">
        <span className="persona-deck__tag">Now playing</span>
        <strong>{title}</strong>
        <span className="persona-deck__artist">{artist}</span>
        <span className="persona-deck__time" ref={bar} role="timer" aria-label="Time played">
          <span ref={shown}>0:00</span>
          <i />
          <span>{clock(length)}</span>
        </span>
        <span className="persona-deck__bpm">{bpm} BPM</span>
      </div>

      <button type="button" className="persona-deck__play" aria-pressed={playing} onClick={() => onPlayingChange(!playing)} style={{ "--x": playing ? 1 : 0 } as CSSProperties}>
        <span className="persona-sr">{playing ? "Pause" : "Play"}</span>
        <svg viewBox="0 0 40 40" aria-hidden="true">
          <path d={playing ? "M9 7H17V33H9ZM23 7H31V33H23Z" : "M10 5 34 20 10 35Z"} />
        </svg>
      </button>
    </div>
  );
}
