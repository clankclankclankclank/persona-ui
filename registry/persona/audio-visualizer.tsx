"use client";
import { useRef, useEffect } from "react";
import "./persona.css";
export interface AudioVisualizerProps {
  analyser?: AnalyserNode;
}
export function AudioVisualizer({ analyser }: AudioVisualizerProps) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current!;
    let frame = 0;
    const bins = new Uint8Array(analyser?.frequencyBinCount ?? 32);
    function draw(t: number) {
      analyser?.getByteFrequencyData(bins);
      Array.from(el.children).forEach((b, j) => {
        (b as HTMLElement).style.height =
          10 +
          85 *
            (analyser
              ? bins[Math.floor((j * bins.length) / 32)] / 255
              : Math.abs(
                  Math.sin(j * 0.21 + t * 0.002) *
                    Math.cos(j * 0.54 - t * 0.003),
                )) +
          "%";
      });
      if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
        frame = requestAnimationFrame(draw);
    }
    const observer = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(frame);
      if (e.isIntersecting) draw(0);
    });
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [analyser]);
  return (
    <div className="p-cut p-cut--audio-visualizer">
      <div
        aria-label="Spectrum"
        ref={ref}
        style={{
          display: "flex",
          alignItems: "center",
          width: "95%",
          height: 150,
          gap: 3,
          transform: "skew(-10deg)",
        }}
      >
        {Array.from({ length: 32 }, (_, j) => (
          <i
            key={j}
            style={{
              flex: 1,
              background:
                "repeating-linear-gradient(white 0 6px,transparent 6px 9px)",
              borderTop: "6px solid var(--m)",
            }}
          />
        ))}
      </div>
    </div>
  );
}
