import { useEffect, useState } from "react";
import { Button } from "@/components/persona/button";
import { ComboCounter } from "@/components/persona/combo-counter";
import { Mask } from "@/components/persona/masks";

export default function ComboCounterDemo() {
  const [hits, setHits] = useState(7);
  const [auto, setAuto] = useState(true);
  const hit = () => setHits((now) => (now >= 34 ? 1 : now + 1));
  // Swings by itself until you take over.
  useEffect(() => {
    if (!auto) return;
    const timer = setInterval(hit, 850);
    return () => clearInterval(timer);
  }, [auto]);
  return (
    <div style={{ position: "relative", isolation: "isolate", display: "grid", alignContent: "space-between", justifyItems: "end", gap: "1rem", width: "100%", minHeight: "24rem", padding: "1.6rem 2rem", overflow: "hidden", background: "var(--persona-dots) 0 0 / 11px 11px, var(--persona-main)" }}>
      <div style={{ position: "absolute", zIndex: -1, inset: 0, background: "#000", clipPath: "polygon(0 0, 46% 0, 78% 100%, 0 100%)" }} />
      <Mask key={hits} name="hound" style={{ position: "absolute", zIndex: -1, bottom: "-4%", left: "2%", height: "88%", rotate: `${(hits % 3) * 5 - 9}deg` }} />
      <ComboCounter hits={hits} damage={hits * 137} onDrop={() => setHits(0)} />
      <Button
        tone="paper"
        onClick={() => {
          setAuto(false);
          hit();
        }}
      >
        Hit the guard
      </Button>
    </div>
  );
}
