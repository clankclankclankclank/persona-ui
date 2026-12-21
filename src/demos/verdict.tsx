import { useEffect, useState } from "react";
import { Verdict } from "@/components/persona/verdict";

const comments = [
  "they took the ruby AND left a thank-you note??",
  "my cousin says the curator had it coming",
  "this is just a marketing stunt for the museum",
  "the bird logo goes hard though",
  "whoever did this, my gallery is next door. please",
  "the night guard is fine, he slept through it",
];

export default function VerdictDemo() {
  const [share, setShare] = useState(61.4);
  // Votes keep coming in.
  useEffect(() => {
    const timer = setInterval(() => setShare((now) => Math.min(92, Math.max(30, now + (Math.random() - 0.42) * 6))), 1600);
    return () => clearInterval(timer);
  }, []);
  return <Verdict question="Are the museum thieves heroes?" value={Math.round(share * 10) / 10} votes={48210} yesLabel="Heroes" noLabel="Crooks" comments={comments} />;
}
