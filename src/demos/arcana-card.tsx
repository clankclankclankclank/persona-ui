import { useState } from "react";
import { ArcanaSpread } from "@/components/persona/arcana-card";

const cards = [
  { id: "wren", arcana: "star" as const, subtitle: "Wren, the lookout", rank: 7 },
  { id: "biscuit", arcana: "moon" as const, subtitle: "Biscuit, a dog", rank: 10 },
  { id: "magpie", arcana: "fool" as const, subtitle: "Magpie, the thief", rank: 4 },
  { id: "curator", arcana: "tower" as const, subtitle: "The curator", rank: 2 },
  { id: "jay", arcana: "magician" as const, subtitle: "Jay, the forger", rank: 5 },
  { id: "twins", arcana: "lovers" as const, subtitle: "The twins", rank: 3 },
];

export default function ArcanaCardDemo() {
  const [card, setCard] = useState("magpie");
  return <ArcanaSpread aria-label="People you know" cards={cards} value={card} onValueChange={setCard} />;
}
