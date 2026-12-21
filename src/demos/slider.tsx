import { useState } from "react";
import { Slider } from "@/components/persona/slider";

export default function SliderDemo() {
  const [nerve, setNerve] = useState(74);
  const [noise, setNoise] = useState(20);
  return (
    <div className="stack">
      <Slider label="Nerve" unit="%" value={nerve} onValueChange={setNerve} />
      <Slider label="Noise" unit=" dB" max={120} value={noise} onValueChange={setNoise} />
    </div>
  );
}
