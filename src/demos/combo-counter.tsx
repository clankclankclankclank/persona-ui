import { useEffect, useState } from "react";
import { Button } from "@/components/persona/button";
import { ComboCounter } from "@/components/persona/combo-counter";
import { Mask } from "@/components/persona/masks";
import { useStill } from "@/components/persona/use-frame";

export default function ComboCounterDemo() {
  const [hits, setHits] = useState(7);
  const [auto, setAuto] = useState(true);
  const still = useStill();
  const hit = () => setHits((now) => (now >= 34 ? 1 : now + 1));
  // Swings by itself until you take over.
  useEffect(() => {
    if (!auto || still) return;
    const timer = setInterval(hit, 850);
    return () => clearInterval(timer);
  }, [auto, still]);
  return (
    <div style={{ position: "relative", isolation: "isolate", display: "grid", alignContent: "space-between", justifyItems: "start", gap: "1rem", width: "100%", minHeight: "24rem", padding: "1.6rem 2rem", overflow: "hidden", background: "var(--persona-dots) 0 0 / 11px 11px, var(--persona-main)" }}>
      <div style={{ position: "absolute", zIndex: -1, inset: 0, background: "#000", clipPath: "polygon(0 0, 44% 0, 62% 48%, 54% 54%, 72% 100%, 0 100%)" }} />
      <Mask key={hits} name="hound" style={{ position: "absolute", zIndex: -1, bottom: "-4%", right: "-3%", height: "76%", rotate: `${(hits % 3) * 5 - 9}deg` }} />
      <div aria-hidden={auto}>
        <ComboCounter hits={hits} damage={hits * 137} onDrop={() => setHits(0)} />
      </div>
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
