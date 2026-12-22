"use client";

import "./persona.css";
import "./toast.css";
import { useSyncExternalStore, type CSSProperties, type ReactNode } from "react";
import { Magpie } from "./magpie";

interface Item {
  id: number;
  text: string;
  tone: "ink" | "main" | "paper";
  icon: ReactNode;
  duration: number;
}

const none: Item[] = [];
let items = none;
let count = 0;
const listeners = new Set<() => void>();

function update(next: Item[]) {
  items = next;
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

const dismiss = (id: number) => update(items.filter((item) => item.id !== id));

export interface ToastOptions {
  /** Main for good news, ink for everything else. */
  tone?: Item["tone"];
  /** Sits in the star: a Mask, a Glyph or a letter. The magpie if left out. */
  icon?: ReactNode;
  /** Milliseconds before it leaves. */
  duration?: number;
}

/** Show a message from anywhere. Needs one <Toaster /> on the page. */
export function toast(text: string, { tone = "ink", icon = <Magpie />, duration = 5000 }: ToastOptions = {}) {
  const id = ++count;
  update([...items, { id, text, tone, icon, duration }]);
  setTimeout(() => dismiss(id), duration);
}

export function Toaster() {
  const shown = useSyncExternalStore(subscribe, () => items, () => none);
  return (
    <ol className="persona-toaster" role="status">
      {shown.map((item) => (
        <li key={item.id} className="persona-slab" data-tone={item.tone} style={{ "--life": `${item.duration}ms` } as CSSProperties}>
          <span className="persona-toaster__star" aria-hidden="true">
            {item.icon}
          </span>
          {item.text}
          <button type="button" aria-label="Dismiss" onClick={() => dismiss(item.id)} />
        </li>
      ))}
    </ol>
  );
}
