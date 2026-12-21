import { useState } from "react";
import { CommandWheel } from "@/components/persona/command-wheel";
import { Glyph } from "@/components/persona/glyphs";

const commands = [
  { id: "strike", label: "Strike", icon: <Glyph name="blade" />, hint: "A clean hit with whatever's in your hand." },
  { id: "mask", label: "Unmask", icon: <Glyph name="mask" />, hint: "Let the other you do the talking.", cost: "12 SP" },
  { id: "tools", label: "Tools", icon: <Glyph name="bag" />, hint: "Smoke bombs, lockpicks, half a sandwich." },
  { id: "guard", label: "Guard", icon: <Glyph name="shield" />, hint: "Take half damage until your next turn." },
  { id: "tactics", label: "Tactics", icon: <Glyph name="eye" />, hint: "Tell the crew how hard to go." },
  { id: "run", label: "Bail out", icon: <Glyph name="boot" />, hint: "There's no shame in a window." },
];

export default function CommandWheelDemo() {
  const [command, setCommand] = useState("strike");
  return <CommandWheel aria-label="Battle commands" commands={commands} value={command} onValueChange={setCommand} />;
}
