import { useState } from "react";
import { EvidenceBoard } from "@/components/persona/evidence-board";

const photos = [
  { id: "roof", src: "/scenes/rooftop.svg", alt: "A masked figure on a roof", caption: "Who is this?", x: 19, y: 10 },
  { id: "museum", src: "/scenes/museum.svg", alt: "A ruby behind lasers", caption: "The ruby, 9 pm", x: 52, y: 7 },
  { id: "diner", src: "/scenes/diner.svg", alt: "A diner at night", caption: "They all eat here", x: 82, y: 14 },
  { id: "train", src: "/scenes/platform.svg", alt: "Two people on a platform", caption: "Last train. Two tickets", x: 33, y: 55 },
  { id: "van", src: "/scenes/getaway.svg", alt: "A van driven by a dog", caption: "The driver is a dog??", x: 70, y: 57 },
];

export default function EvidenceBoardDemo() {
  const [photo, setPhoto] = useState("van");
  return (
    <EvidenceBoard
      aria-label="Museum case"
      items={photos}
      links={[
        ["roof", "museum"],
        ["museum", "van"],
        ["diner", "van"],
        ["roof", "train"],
        ["train", "van"],
      ]}
      value={photo}
      onValueChange={setPhoto}
    />
  );
}
