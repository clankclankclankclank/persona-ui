// Costs and locked commands
import { useState } from "react";
import { CommandWheel } from "@/components/persona/command-wheel";
import { Glyph } from "@/components/persona/glyphs";

const skills = [
  { id: "spark", label: "Spark", icon: <Glyph name="bolt" />, hint: "Small shock, never misses.", cost: "4 SP" },
  { id: "flare", label: "Flare", icon: <Glyph name="star" />, hint: "Blinds everyone in the room.", cost: "12 SP" },
  { id: "heal", label: "Patch up", icon: <Glyph name="heart" />, hint: "Back on your feet, mostly.", cost: "8 SP" },
  { id: "bomb", label: "Big one", icon: <Glyph name="bomb" />, hint: "Not enough SP yet.", cost: "40 SP", disabled: true },
];

export default function SkillWheel() {
  const [skill, setSkill] = useState("spark");
  return <CommandWheel aria-label="Skills" commands={skills} value={skill} onValueChange={setSkill} />;
}
