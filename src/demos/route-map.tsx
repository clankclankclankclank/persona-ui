import { useState } from "react";
import { RouteMap } from "@/components/persona/route-map";

const stations = [
  { id: "diner", label: "All-night diner", x: 120, y: 470, note: "Home base. The coffee is a crime of its own." },
  { id: "arcade", label: "Arcade", x: 290, y: 300, note: "Loud enough to plan anything out loud." },
  { id: "docks", label: "Docks", x: 370, y: 520, note: "The van waits here with its lights off." },
  { id: "plaza", label: "Central plaza", x: 480, y: 330, note: "Six cameras, one blind spot, forty pigeons." },
  { id: "tower", label: "Clock tower", x: 420, y: 130, side: "left" as const, note: "Best view of the museum roof in the city." },
  { id: "bank", label: "Old bank", x: 640, y: 470, note: "Closed since the flood. The tunnels aren't." },
  { id: "museum", label: "Museum", x: 720, y: 250, note: "Third floor, east wing, behind glass." },
  { id: "embassy", label: "Embassy", x: 860, y: 390, note: "Somebody in there is paying for all of this." },
  { id: "yard", label: "Rail yard", x: 850, y: 110, side: "left" as const, note: "The last train out leaves at 4:10." },
];

const lines = [
  { id: "r", label: "Red line", stops: ["diner", "arcade", "plaza", "museum", "yard"] },
  { id: "w", label: "White line", stops: ["tower", "plaza", "bank", "embassy"], tone: "paper" as const },
  { id: "n", label: "Night line", stops: ["diner", "docks", "bank", "museum", "embassy"], tone: "deep" as const },
];

export default function RouteMapDemo() {
  const [place, setPlace] = useState("museum");
  return <RouteMap aria-label="The city at night" stations={stations} lines={lines} value={place} onValueChange={setPlace} />;
}
