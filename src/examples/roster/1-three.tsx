// A crew of three
import { useState } from "react";
import { Mask } from "@/components/persona/masks";
import { Roster } from "@/components/persona/roster";

const crew = [
  { id: "magpie", name: "Magpie", role: "Leader", picture: <Mask name="magpie" />, level: 12, hp: 80, maxHp: 120, sp: 30, maxSp: 40 },
  { id: "lamp", name: "Lamp", role: "Hacker", picture: <Mask name="moth" />, level: 11, hp: 64, maxHp: 90, sp: 70, maxSp: 70 },
  { id: "clock", name: "Clock", role: "Lookout", picture: <Mask name="owl" />, level: 12, hp: 20, maxHp: 100, sp: 12, maxSp: 50 },
];

export default function SmallCrew() {
  const [member, setMember] = useState("magpie");
  return <Roster aria-label="The crew" members={crew} value={member} onValueChange={setMember} />;
}
