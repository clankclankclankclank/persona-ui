import { useEffect, useState } from "react";
import { ChatLog } from "@/components/persona/chat-log";
import { Mask } from "@/components/persona/masks";
import { useStill } from "@/components/persona/use-frame";

const script = [
  { from: "Clock", text: "I'm on the roof. Why is there a dog on the roof?" },
  { from: "Lamp", text: "Is it a big dog?" },
  { from: "Me", text: "Do NOT pet the dog.", mine: true },
  { from: "Clock", text: "His name is Biscuit." },
  { from: "Rust", text: "There is a dog in my van." },
  { from: "Me", text: "We're keeping him.", mine: true },
];

const pictures = { Clock: <Mask name="owl" />, Lamp: <Mask name="moth" />, Rust: <Mask name="fox" /> };

export default function ChatLogDemo() {
  const [count, setCount] = useState(3);
  const still = useStill();
  const sent = still ? script.length : count;
  // Plays through once, then stays put.
  useEffect(() => {
    if (sent === script.length) return;
    const timer = setTimeout(() => setCount(sent + 1), 1800);
    return () => clearTimeout(timer);
  }, [sent]);
  const next = script[sent];
  return <ChatLog messages={script.slice(0, sent)} pictures={pictures} typing={next && !next.mine ? next.from : undefined} />;
}
