import { useState } from "react";
import { Button } from "@/components/persona/button";
import { Progress } from "@/components/persona/progress";

export default function ProgressDemo() {
  const [drill, setDrill] = useState(63);
  const [bombs, setBombs] = useState(7);
  return (
    <div className="stack">
      <Progress label="Drilling" value={drill} />
      <Progress label="Smoke bombs" steps value={bombs} max={10} />
      <Button
        tone="ink"
        onClick={() => {
          setDrill(drill >= 100 ? 12 : Math.min(100, drill + 13));
          setBombs(bombs ? bombs - 1 : 10);
        }}
      >
        Keep drilling
      </Button>
    </div>
  );
}
