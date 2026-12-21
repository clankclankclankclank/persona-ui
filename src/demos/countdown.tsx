import { useState } from "react";
import { Button } from "@/components/persona/button";
import { Countdown } from "@/components/persona/countdown";

export default function CountdownDemo() {
  const [run, setRun] = useState(0);
  return (
    <div className="stack">
      <Countdown key={run} seconds={95} label="Until the time lock opens" />
      <Button tone="ink" onClick={() => setRun(run + 1)}>
        Restart
      </Button>
    </div>
  );
}
