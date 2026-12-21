import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  // GitHub Pages serves the site from /persona-ui/.
  base: "/persona-ui/",
  plugins: [react()],
  // Demos import from the same path an installed project would use.
  resolve: { alias: { "@/components/persona": fileURLToPath(new URL("registry/persona", import.meta.url)) } },
});
