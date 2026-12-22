"use client";
import { useRef, useEffect, type ReactNode } from "react";
export function PersonaProvider({
  sound = false,
  volume = 0.2,
  children,
  tones = {},
}: {
  sound?: boolean;
  volume?: number;
  children: ReactNode;
  tones?: Partial<Record<"hover" | "select" | "unlock" | "impact", number>>;
}) {
  const audio = useRef<AudioContext | null>(null);
  useEffect(
    () => () => {
      void audio.current?.close();
      audio.current = null;
    },
    [],
  );
  function play(key: "hover" | "select" | "unlock" | "impact") {
    if (!sound || !window.AudioContext) return;
    const ctx = (audio.current ??= new AudioContext());
    if (ctx.state === "suspended") void ctx.resume();
    const pitch =
      tones[key] ?? { hover: 880, select: 440, impact: 150, unlock: 523 }[key];
    (key === "unlock" ? [1, 1.25, 1.5, 2] : [1, 0.5]).forEach((ratio, i) => {
      const at = ctx.currentTime + i * (key === "unlock" ? 0.065 : 0.008),
        end = at + (key === "hover" ? 0.04 : 0.16);
      const osc = ctx.createOscillator(),
        gain = ctx.createGain();
      osc.type = i ? "sine" : "triangle";
      osc.frequency.setValueAtTime(Math.max(1, pitch * ratio), at);
      osc.frequency.exponentialRampToValueAtTime(
        Math.max(
          1,
          pitch *
            ratio *
            (key === "impact" ? 0.12 : key === "select" ? 1.5 : 0.98),
        ),
        end,
      );
      gain.gain
        .setValueAtTime(0, at)
        .linearRampToValueAtTime(
          Math.max(0, Math.min(volume, 1)) * 0.35,
          at + 0.005,
        )
        .exponentialRampToValueAtTime(0.0001, end);
      osc.connect(gain).connect(ctx.destination);
      osc.start(at);
      osc.stop(end);
    });
  }
  return (
    <div
      style={{ display: "contents" }}
      onPointerOverCapture={(e) => {
        const el = (e.target as Element).closest("button,a");
        if (
          audio.current &&
          el &&
          e.pointerType === "mouse" &&
          !(e.relatedTarget instanceof Node && el.contains(e.relatedTarget))
        )
          play("hover");
      }}
      onClickCapture={(e) => {
        const el = (e.target as Element).closest("button,a,[data-sound]");
        if (el)
          play(
            el.getAttribute("data-sound") === "unlock"
              ? "unlock"
              : el.getAttribute("data-sound") === "impact"
                ? "impact"
                : "select",
          );
      }}
    >
      {children}
    </div>
  );
}
