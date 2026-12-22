import { useState } from "react";
import { Button } from "@/components/persona/button";
import { CommandBox, CommandPalette } from "@/components/persona/command-palette";
import { Glyph } from "@/components/persona/glyphs";

const commands = [
  { id: "card", label: "Send a calling card", group: "Heist", keys: "⌘S", picture: <Glyph name="mask" /> },
  { id: "lights", label: "Cut the lights", group: "Heist", keys: "⌘L", picture: <Glyph name="bolt" /> },
  { id: "safe", label: "Open the safe", group: "Heist", keywords: "crack vault", picture: <Glyph name="key" /> },
  { id: "smoke", label: "Throw smoke", group: "Heist", keywords: "bomb hide", picture: <Glyph name="bomb" /> },
  { id: "bag", label: "Check the bag", group: "Crew", keys: "⌘B", picture: <Glyph name="bag" /> },
  { id: "sell", label: "Sell the loot", group: "Crew", keywords: "money coin", picture: <Glyph name="coin" /> },
  { id: "watch", label: "Watch the guard", group: "Crew", picture: <Glyph name="eye" /> },
  { id: "leave", label: "Get out of here", group: "Crew", keys: "⌘Q", keywords: "exit quit run", picture: <Glyph name="boot" /> },
];

export default function CommandPaletteDemo() {
  const [open, setOpen] = useState(false);
  const [last, setLast] = useState<string>();
  const run = (id: string) => setLast(commands.find((command) => command.id === id)?.label);
  return (
    <div style={{ display: "grid", gap: "1.4rem", width: "100%" }}>
      <CommandBox aria-label="Commands" commands={commands} onSelect={run} />
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "1.2rem", justifyContent: "center" }}>
        <Button onClick={() => setOpen(true)}>Open it as a dialog</Button>
        <span role="status">{last && `Did it: ${last}`}</span>
      </div>
      <CommandPalette aria-label="Commands" commands={commands} open={open} onClose={() => setOpen(false)} onSelect={run} />
    </div>
  );
}
