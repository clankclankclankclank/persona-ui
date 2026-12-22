import { useState } from "react";
import { Badge } from "@/components/persona/badge";
import { Mask } from "@/components/persona/masks";
import { PauseMenu } from "@/components/persona/pause-menu";

const items = [
  { id: "crew", label: "Crew", hint: "Who's in, who's hurt, who's late.", picture: <Mask name="fox" /> },
  { id: "loot", label: "Loot", hint: "Everything that used to be theirs.", picture: <Mask name="magpie" /> },
  { id: "bonds", label: "Bonds", hint: "Buy somebody a coffee.", picture: <Mask name="moth" /> },
  { id: "plans", label: "Plans", hint: "Blueprints, routes and one bad drawing.", picture: <Mask name="owl" /> },
  { id: "getaway", label: "Getaway", hint: "Leave now and nobody has to run.", picture: <Mask name="hound" /> },
];

export default function PauseMenuDemo() {
  const [item, setItem] = useState("crew");
  return <PauseMenu aria-label="Main menu" items={items} value={item} onValueChange={setItem} corner={<Badge>$2,419,300</Badge>} />;
}
