import { useState } from "react";
import { Objectives, type Objective } from "@/components/persona/objectives";

const start: Objective[] = [
  { id: "roof", label: "Get on the roof", done: true },
  { id: "guard", label: "Send the guard for coffee", done: true },
  { id: "lasers", label: "Cut the lasers", note: "The fuse box is behind the ugly painting.", count: [2, 5] },
  { id: "ruby", label: "Take the ruby", note: "Leave a card. We're not animals." },
  { id: "van", label: "Back to the van", note: "Biscuit won't wait past ten." },
  { id: "hat", label: "Steal the guard's hat", bonus: true },
];

export default function ObjectivesDemo() {
  const [goals, setGoals] = useState(start);
  return <Objectives title="Tonight" items={goals} onToggle={(id, done) => setGoals(goals.map((goal) => (goal.id === id ? { ...goal, done } : goal)))} />;
}
