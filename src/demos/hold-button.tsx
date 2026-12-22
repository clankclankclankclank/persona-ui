import { useState } from "react";
import { Glyph } from "@/components/persona/glyphs";
import { HoldButton } from "@/components/persona/hold-button";

export default function HoldButtonDemo() {
  const [fires, setFires] = useState(0);
  return (
    <div style={{ display: "grid", justifyItems: "center", gap: "2.6rem" }}>
      <HoldButton icon={<Glyph name="bomb" />} doneLabel="Boom" onConfirm={() => setFires(fires + 1)}>
        Blow the safe
      </HoldButton>
      <p role="status" style={{ margin: 0 }}>
        {fires === 0 ? "Press and keep pressing." : `Safes blown tonight: ${fires}`}
      </p>
    </div>
  );
}
