"use client";

import "./persona.css";
import "./toast.css";
import { useSyncExternalStore } from "react";

interface Item {
  id: number;
  text: string;
  tone: "ink" | "main" | "paper";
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
  /** Milliseconds before it leaves. */
  duration?: number;
}

/** Show a message from anywhere. Needs one <Toaster /> on the page. */
export function toast(text: string, { tone = "ink", duration = 5000 }: ToastOptions = {}) {
  const id = ++count;
  update([...items, { id, text, tone }]);
  setTimeout(() => dismiss(id), duration);
}

export function Toaster() {
  const shown = useSyncExternalStore(subscribe, () => items, () => none);
  return (
    <ol className="persona-toaster" role="status">
      {shown.map((item) => (
        <li key={item.id} className="persona-slab" data-tone={item.tone}>
          {item.text}
          <button type="button" aria-label="Dismiss" onClick={() => dismiss(item.id)} />
        </li>
      ))}
    </ol>
  );
}
