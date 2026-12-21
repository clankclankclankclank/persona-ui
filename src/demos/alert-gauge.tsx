import { useState } from "react";
import { AlertGauge } from "@/components/persona/alert-gauge";
import { Slider } from "@/components/persona/slider";

export default function AlertGaugeDemo() {
  const [level, setLevel] = useState(64);
  return (
    <div className="stack">
      <AlertGauge label="Security" value={level} />
      <Slider label="Noise you're making" value={level} onValueChange={setLevel} />
    </div>
  );
}
