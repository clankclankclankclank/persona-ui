import { useEffect, useState } from "react";
import { ChatLog } from "@/components/persona/chat-log";
import { Mask } from "@/components/persona/masks";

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
  const [sent, setSent] = useState(4);
  useEffect(() => {
    const timer = setTimeout(() => setSent(sent < script.length ? sent + 1 : 3), sent < script.length ? 1800 : 6000);
    return () => clearTimeout(timer);
  }, [sent]);
  const next = script[sent];
  return <ChatLog messages={script.slice(0, sent)} pictures={pictures} typing={next && !next.mine ? next.from : undefined} />;
}
