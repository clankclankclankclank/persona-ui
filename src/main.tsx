import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BladeTrail } from "@/components/persona/blade-trail";
import { App } from "./app";

// Links from before pages had their own address: /#/components/button.
if (location.hash.startsWith("#/")) history.replaceState(null, "", location.hash.slice(1));

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BladeTrail page>
      <App path={location.pathname} />
    </BladeTrail>
  </StrictMode>,
);
