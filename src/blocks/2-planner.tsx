// Heist planner
import { useState } from "react";
import { Button } from "@/components/persona/button";
import { CallingCard } from "@/components/persona/calling-card";
import { Checkbox } from "@/components/persona/checkbox";
import { Countdown } from "@/components/persona/countdown";
import { Progress } from "@/components/persona/progress";
import { RouteMap } from "@/components/persona/route-map";

const stations = [
  { id: "hideout", label: "Hideout", x: 150, y: 200, note: "Behind the laundromat." },
  { id: "plaza", label: "Central plaza", x: 380, y: 320, note: "Crowded until midnight." },
  { id: "bank", label: "Old bank", x: 600, y: 480, note: "Closed since spring." },
  { id: "museum", label: "Museum", x: 700, y: 170, note: "Third floor, east wing." },
  { id: "docks", label: "Docks", x: 880, y: 380, note: "The boat leaves at four." },
];
const lines = [
  { id: "red", label: "Red line", stops: ["hideout", "plaza", "museum"], tone: "main" as const },
  { id: "night", label: "Night line", stops: ["plaza", "bank", "docks"], tone: "paper" as const },
];
const jobs = ["Cut the cameras", "Copy the keycard", "Feed Biscuit", "Fuel the boat"];

export default function Planner() {
  const [stop, setStop] = useState("museum");
  const [done, setDone] = useState([0, 1]);
  const [sent, setSent] = useState(false);
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 22rem), 1fr))", gap: "1.5rem", padding: "1.5rem", background: "#000" }}>
      <RouteMap aria-label="Getaway routes" stations={stations} lines={lines} value={stop} onValueChange={setStop} />
      <div style={{ display: "grid", alignContent: "start", gap: "1.6rem", color: "var(--persona-paper)" }}>
        <Countdown seconds={5400} label="Until the doors lock" />
        <Progress label="Ready" value={(done.length / jobs.length) * 100} />
        <div className="stack">
          {jobs.map((job, i) => (
            <Checkbox key={job} label={job} checked={done.includes(i)} onChange={() => setDone(done.includes(i) ? done.filter((n) => n !== i) : [...done, i])} />
          ))}
        </div>
        <Button disabled={done.length < jobs.length} onClick={() => setSent(true)}>
          Send the calling card
        </Button>
      </div>
      <CallingCard open={sent} onClose={() => setSent(false)} title="Tonight" closeLabel="Understood">
        <p>The ruby leaves the museum before morning. Lock every door you like.</p>
      </CallingCard>
    </div>
  );
}
