import { useState } from "react";
import { Button } from "@/components/persona/button";
import { Glyph } from "@/components/persona/glyphs";
import { Mask } from "@/components/persona/masks";
import { Results } from "@/components/persona/results";

export default function ResultsDemo() {
  const [run, setRun] = useState(0);
  return (
    <Results
      key={run}
      title="Clean sweep"
      tally={[
        { label: "Experience", value: 12480 },
        { label: "The take", value: 86200, prefix: "$" },
        { label: "Alarms tripped", value: 1 },
      ]}
      crew={[
        { name: "Magpie", picture: <Mask name="magpie" />, level: 42, from: 0.55, to: 1.2 },
        { name: "Rust", picture: <Mask name="fox" />, level: 40, from: 0.2, to: 0.75 },
        { name: "Lamp", picture: <Mask name="moth" />, level: 39, from: 0.7, to: 1.35 },
      ]}
      loot={[
        { label: "Plum ruby", icon: <Glyph name="coin" /> },
        { label: "Smoke bomb", count: 3, icon: <Glyph name="bomb" /> },
        { label: "Vault key", icon: <Glyph name="key" /> },
      ]}
    >
      <Button tone="ink" onClick={() => setRun(run + 1)}>
        Count it again
      </Button>
    </Results>
  );
}
