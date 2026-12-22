import { useState } from "react";
import { Mask } from "@/components/persona/masks";
import { PrismMenu } from "@/components/persona/prism-menu";

const items = [
  { id: "heist", label: "Heist", note: "The museum shuts at nine", picture: <Mask name="magpie" /> },
  { id: "crew", label: "Crew", note: "Four people and a dog", picture: <Mask name="fox" /> },
  { id: "gear", label: "Gear", note: "Smoke, rope, one good hat", picture: <Mask name="moth" /> },
  { id: "hideout", label: "Hideout", note: "Above the laundromat", picture: <Mask name="owl" /> },
  { id: "quit", label: "Go home", note: "It is a school night", picture: <Mask name="hound" /> },
];

export default function PrismMenuDemo() {
  const [face, setFace] = useState("heist");
  return <PrismMenu aria-label="Main menu" items={items} value={face} onValueChange={setFace} />;
}
