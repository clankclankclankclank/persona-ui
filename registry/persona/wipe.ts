"use client";

import "./persona.css";
import "./wipe.css";
import { flushSync } from "react-dom";

let latest: ViewTransition | undefined;

/** Run a state update behind a star-shaped wipe. Browsers without view transitions just update. */
export async function wipe(update: () => void) {
  if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) {
    update();
    return;
  }
  // Scopes the CSS, so the app's other view transitions keep their own look.
  const root = document.documentElement;
  root.dataset.personaWipe = "";
  const transition = document.startViewTransition(() => flushSync(update));
  latest = transition;
  transition.ready.catch(() => {}); // Rejects when a newer wipe replaces this one.
  try {
    await transition.finished;
  } finally {
    if (latest === transition) delete root.dataset.personaWipe;
  }
}
