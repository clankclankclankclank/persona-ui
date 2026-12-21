import { useState } from "react";
import { Button } from "@/components/persona/button";
import { StatTile } from "@/components/persona/stat-tile";
import { wipe } from "@/components/persona/wipe";

export default function WipeDemo() {
  const [inside, setInside] = useState(false);
  return (
    <div className="row">
      <StatTile tone={inside ? "paper" : "ink"} label="You are" value={inside ? "Inside" : "Outside"} />
      <Button onClick={() => wipe(() => setInside(!inside))}>{inside ? "Slip out" : "Slip in"}</Button>
    </div>
  );
}
