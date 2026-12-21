import { ChatLog } from "@/components/persona/chat-log";

export default function ChatLogDemo() {
  return (
    <ChatLog
      messages={[
        { from: "Wren", text: "I'm on the roof. Why is there a dog on the roof?" },
        { from: "Jay", text: "Is it a big dog?" },
        { from: "Me", text: "Do NOT pet the dog.", mine: true },
        { from: "Wren", text: "His name is Biscuit." },
      ]}
    />
  );
}
