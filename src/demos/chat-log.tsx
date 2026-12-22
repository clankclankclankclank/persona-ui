import { useEffect, useState } from "react";
import { ChatLog } from "@/components/persona/chat-log";
import { Mask } from "@/components/persona/masks";

const script = [
  { from: "Clock", text: "I'm on the roof. Why is there a dog on the roof?" },
  { from: "Lamp", text: "Is it a big dog?" },
  { from: "Me", text: "Do NOT pet the dog.", mine: true },
  { from: "Clock", text: "His name is Biscuit." },
];

const pictures = { Clock: <Mask name="owl" />, Lamp: <Mask name="moth" /> };

export default function ChatLogDemo() {
  const [sent, setSent] = useState(2);
  useEffect(() => {
    const timer = setTimeout(() => setSent(sent < script.length ? sent + 1 : 2), sent < script.length ? 1800 : 6000);
    return () => clearTimeout(timer);
  }, [sent]);
  const next = script[sent];
  return <ChatLog messages={script.slice(0, sent)} pictures={pictures} typing={next && !next.mine ? next.from : undefined} />;
}
