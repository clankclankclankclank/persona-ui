import { useState } from "react";
import { Mask } from "@/components/persona/masks";
import { SaveSlots } from "@/components/persona/save-slots";

const slots = [
  { id: "vault", title: "Outside the vault", note: "June 23, late night", picture: <Mask name="magpie" />, facts: [{ label: "Level", value: "42" }, { label: "Played", value: "61:08" }] },
  { id: "diner", title: "The diner, booth four", note: "June 14, after school", picture: <Mask name="fox" />, facts: [{ label: "Level", value: "38" }, { label: "Played", value: "54:31" }] },
  { id: "roof", title: "A roof, with a dog on it", note: "May 30, early morning", picture: <Mask name="hound" />, facts: [{ label: "Level", value: "29" }, { label: "Played", value: "40:12" }] },
  { id: "empty" },
];

export default function SaveSlotsDemo() {
  const [slot, setSlot] = useState("vault");
  return <SaveSlots aria-label="Saved games" slots={slots} value={slot} onValueChange={setSlot} />;
}
