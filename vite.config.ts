import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig(({ command }) => ({
  // GitHub Pages serves the site under /CareUHere/.
  base: command === "build" ? "/CareUHere/" : "/",
  plugins: [react(), tailwindcss()],
  server: { port: 5181 },
  build: { rolldownOptions: { input: ["index.html", "services/index.html", "doctors/index.html", "contact/index.html", "get-a-website/index.html", "404.html"] } },
}));
