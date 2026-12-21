import { useState } from "react";
import { Mask } from "@/components/persona/masks";
import { Roster } from "@/components/persona/roster";

const members = [
  { id: "magpie", name: "Magpie", role: "Leader", picture: <Mask name="magpie" />, level: 42, hp: 312, maxHp: 340, sp: 96, maxSp: 180 },
  { id: "rust", name: "Rust", role: "Getaway driver", picture: <Mask name="fox" />, level: 40, hp: 268, maxHp: 290, sp: 44, maxSp: 120 },
  { id: "lamp", name: "Lamp", role: "Hacker", picture: <Mask name="moth" />, level: 39, hp: 140, maxHp: 230, sp: 210, maxSp: 220 },
  { id: "biscuit", name: "Biscuit", role: "Muscle", picture: <Mask name="hound" />, level: 45, hp: 61, maxHp: 410, sp: 12, maxSp: 60 },
  { id: "clock", name: "Clock", role: "Lookout", picture: <Mask name="owl" />, level: 41, hp: 205, maxHp: 240, sp: 133, maxSp: 160 },
];

export default function RosterDemo() {
  const [member, setMember] = useState("rust");
  return <Roster aria-label="The crew" members={members} value={member} onValueChange={setMember} />;
}
