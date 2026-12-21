import "./persona.css";
import "./chat-log.css";
import type { ReactNode } from "react";
import { cx } from "./cx";

export interface ChatLogProps {
  /** Oldest first. Set mine on the reader's own messages to put them on the right. */
  messages: { from: string; text: ReactNode; /** Sent by the reader: drawn on the right. */ mine?: boolean }[];
  "aria-label"?: string;
  className?: string;
}

export function ChatLog({ messages, className, "aria-label": label = "Messages" }: ChatLogProps) {
  return (
    <ol aria-label={label} className={cx("persona-chat", className)}>
      {messages.map((message, i) => (
        <li key={i} data-mine={message.mine || undefined}>
          <span className="persona-chat__face" aria-hidden="true">
            {message.from.slice(0, 1)}
          </span>
          <p>
            <span className="persona-sr">{message.from}: </span>
            {message.text}
          </p>
        </li>
      ))}
    </ol>
  );
}
