import { useState } from "react";
import { SlashMenu } from "@/components/persona/slash-menu";

export default function SlashMenuDemo() {
  const [picked, setPicked] = useState("vault");
  return (
    <div style={{ fontSize: "3.4rem" }}>
      <SlashMenu
        aria-label="Main menu"
        value={picked}
        onSelect={setPicked}
        items={[
          { id: "vault", label: "Vault" },
          { id: "crew", label: "Crew" },
          { id: "blueprints", label: "Blueprints" },
          { id: "escape", label: "Escape" },
        ]}
      />
    </div>
  );
}
