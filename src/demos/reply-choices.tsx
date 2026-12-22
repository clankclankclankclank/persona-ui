import { useState } from "react";
import { Mask } from "@/components/persona/masks";
import { ReplyChoices } from "@/components/persona/reply-choices";

const replies = [
  { id: "join", label: "I'm in. What do we steal?", note: "Trust +3" },
  { id: "pay", label: "Depends what it pays", note: "Nerve +1" },
  { id: "dog", label: "Only if the dog drives", note: "Biscuit +5" },
  { id: "truth", label: "I already know who you are", locked: "Needs Nerve 4" },
];

export default function ReplyChoicesDemo() {
  const [reply, setReply] = useState<string>();
  return <ReplyChoices from="Wren" question="One job, one night. Are you with us or not?" replies={replies} value={reply} onValueChange={setReply} picture={<Mask name="fox" />} />;
}
