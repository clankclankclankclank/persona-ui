import "./persona.css";
import "./chat-log.css";
import type { CSSProperties, ReactNode } from "react";
import { cx } from "./cx";

export interface ChatLogProps {
  /** Oldest first. Set mine on the reader's own messages to put them on the right. */
  messages: { from: string; text: ReactNode; /** Sent by the reader: drawn on the right. */ mine?: boolean }[];
  /** Faces by sender: a Mask or an image. Senders without one get their first letter. */
  pictures?: Record<string, ReactNode>;
  /** Name of whoever is writing right now. */
  typing?: string;
  "aria-label"?: string;
  className?: string;
}

/** A group chat strung together by a black ribbon. New messages punch in. */
export function ChatLog({ messages, pictures = {}, typing, className, "aria-label": label = "Messages" }: ChatLogProps) {
  const face = (from: string) => (
    <span className="persona-chat__face" aria-hidden="true">
      {pictures[from] ?? from.slice(0, 1)}
    </span>
  );
  return (
    <div className={cx("persona-chat", className)}>
      <ol aria-label={label} aria-live="polite">
        {messages.map((message, i) => (
          <li key={i} data-mine={message.mine || undefined}>
            {!message.mine && face(message.from)}
            <p>
              <span className="persona-sr">{message.from}: </span>
              {message.text}
            </p>
          </li>
        ))}
        {typing && (
          <li key="typing">
            {face(typing)}
            <p>
              <span className="persona-sr">{typing} is typing</span>
              <span className="persona-chat__typing" aria-hidden="true">
                {[0, 1, 2].map((i) => (
                  <i key={i} style={{ "--i": i } as CSSProperties} />
                ))}
              </span>
            </p>
          </li>
        )}
      </ol>
    </div>
  );
}
