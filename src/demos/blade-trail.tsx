import { BladeTrail } from "@/components/persona/blade-trail";
import { Button } from "@/components/persona/button";

export default function BladeTrailDemo() {
  return (
    <BladeTrail>
      <div style={{ display: "grid", placeItems: "center", alignContent: "center", gap: "1.6rem", minHeight: "27rem", background: "linear-gradient(118deg, var(--persona-main) 52%, var(--persona-ink) 52.2%)", color: "var(--persona-paper)", textAlign: "center" }}>
        <strong style={{ font: "400 min(16cqi, 8.5rem)/0.9 var(--persona-display)", textTransform: "uppercase", WebkitTextStroke: "0.1em #000", paintOrder: "stroke", transform: "skewX(-9deg) rotate(-4deg)" }}>
          Cut along
          <br />
          any line
        </strong>
        <Button tone="paper">Still clickable</Button>
      </div>
    </BladeTrail>
  );
}
