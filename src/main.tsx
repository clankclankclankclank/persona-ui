import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BladeTrail } from "@/components/persona/blade-trail";
import { App } from "./app";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BladeTrail page>
      <App />
    </BladeTrail>
  </StrictMode>,
);
