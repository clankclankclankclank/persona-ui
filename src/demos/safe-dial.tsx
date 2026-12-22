import { useState } from "react";
import { Button } from "@/components/persona/button";
import { Glyph } from "@/components/persona/glyphs";
import { SafeDial } from "@/components/persona/safe-dial";

const code = [10, 25, 5];

export default function SafeDialDemo() {
  const [round, setRound] = useState(0);
  return (
    <div style={{ display: "grid", gap: "2.4rem", padding: "3.2rem 2.4rem 1.8rem" }}>
      <SafeDial key={round} aria-label="Safe dial" code={code}>
        <div style={{ display: "grid", justifyItems: "center", gap: "1rem", font: "400 1.7rem var(--persona-display)", textTransform: "uppercase" }}>
          <Glyph name="coin" style={{ width: "5.5rem", height: "5.5rem" }} />
          Nine thousand, in coins
          <Button onClick={() => setRound(round + 1)}>Lock it again</Button>
        </div>
      </SafeDial>
      <p style={{ margin: 0, textAlign: "center" }}>Someone wrote it down: {code.join(", ")}. Stop on each one for a moment.</p>
    </div>
  );
}
