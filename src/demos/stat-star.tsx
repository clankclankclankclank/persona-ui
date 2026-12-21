import { useState } from "react";
import { Button } from "@/components/persona/button";
import { StatStar } from "@/components/persona/stat-star";

const labels = ["Nerve", "Wit", "Speed", "Focus", "Luck"];
const roll = () => 1 + Math.floor(Math.random() * 5);

export default function StatStarDemo() {
  const [values, setValues] = useState([4, 2, 5, 3, 4]);
  return (
    <div className="stack" style={{ justifyItems: "center" }}>
      <StatStar stats={labels.map((label, i) => ({ label, value: values[i] }))} />
      <Button onClick={() => setValues(values.map(roll))}>Reroll</Button>
    </div>
  );
}
