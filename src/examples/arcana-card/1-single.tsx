// One card that flips
import { useState } from "react";
import { ArcanaCard } from "@/components/persona/arcana-card";
import { Button } from "@/components/persona/button";

export default function OneCard() {
  const [down, setDown] = useState(true);
  return (
    <div className="row" style={{ alignItems: "center", gap: "3rem" }}>
      <div style={{ width: "14rem" }}>
        <ArcanaCard arcana="moon" subtitle="Biscuit, a dog" rank={10} faceDown={down} />
      </div>
      <Button onClick={() => setDown(!down)}>{down ? "Turn it over" : "Put it back"}</Button>
    </div>
  );
}
