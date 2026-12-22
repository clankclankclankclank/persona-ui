import { useState } from "react";
import { CardToss } from "@/components/persona/card-toss";

const jobs = [
  { id: "ruby", title: "The ruby", pay: "9,000", src: "/scenes/museum.svg" },
  { id: "till", title: "The till", pay: "40", src: "/scenes/diner.svg" },
  { id: "train", title: "The 11:52", pay: "3,500", src: "/scenes/platform.svg" },
  { id: "van", title: "Borrow a van", pay: "0", src: "/scenes/getaway.svg" },
];

export default function CardTossDemo() {
  const [last, setLast] = useState("Four jobs on the table.");
  return (
    <div style={{ display: "grid", gap: "1rem", padding: "2.6rem 1rem 1.6rem", textAlign: "center" }}>
      <CardToss
        aria-label="Jobs"
        left="Pass"
        right="Take it"
        cards={jobs.map((job) => ({
          id: job.id,
          label: `${job.title}, pays ${job.pay}`,
          content: (
            <div style={{ background: `linear-gradient(transparent 45%, var(--persona-ink) 78%), url(${job.src}) 50% / cover`, backgroundBlendMode: "normal, multiply", backgroundColor: "var(--persona-main)", display: "grid", alignContent: "end", boxSizing: "border-box", padding: "0.8rem", color: "var(--persona-paper)", font: "400 2.3rem/1.05 var(--persona-display)", textTransform: "uppercase", textAlign: "left" }}>
              {job.title}
              <span style={{ font: "700 1.15rem var(--persona-body)", textTransform: "none" }}>Pays {job.pay}</span>
            </div>
          ),
        }))}
        onToss={(id, side) => setLast(`${jobs.find((job) => job.id === id)?.title}: ${side === "right" ? "we're on it." : "not tonight."}`)}
      />
      <p style={{ margin: 0 }}>{last}</p>
    </div>
  );
}
