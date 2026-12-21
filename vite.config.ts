import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// GitHub Pages serves the site from /persona-ui/.
export default defineConfig({ base: "/persona-ui/", plugins: [react()] });
