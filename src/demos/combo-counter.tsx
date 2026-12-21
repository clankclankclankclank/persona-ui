import { useState } from "react";
import { Button } from "@/components/persona/button";
import { ComboCounter } from "@/components/persona/combo-counter";
import { Mask } from "@/components/persona/masks";

export default function ComboCounterDemo() {
  const [hits, setHits] = useState(0);
  const [damage, setDamage] = useState(0);
  const hit = () => {
    setHits(hits + 1);
    setDamage(damage + 80 + ((hits * 37) % 60));
  };
  return (
    <div className="row" style={{ alignItems: "center", justifyContent: "center", gap: "2rem" }}>
      <button type="button" aria-label="Hit the guard" onClick={hit} style={{ width: "7rem", padding: 0, border: 0, background: "none", cursor: "pointer" }}>
        <Mask name="hound" style={{ width: "100%" }} />
      </button>
      <div style={{ display: "grid", justifyItems: "end", gap: "1.5rem", minWidth: "12rem", minHeight: "16rem" }}>
        <ComboCounter hits={hits} damage={damage} onDrop={() => (setHits(0), setDamage(0))} />
        <Button onClick={hit}>Hit the guard</Button>
      </div>
    </div>
  );
}
