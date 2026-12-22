import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { recover } from "./recover";

export default defineConfig(({ command }) => ({
  // GitHub Pages serves the site under /CareUHere/.
  base: command === "build" ? "/CareUHere/" : "/",
  plugins: [recover(), 
    react(),
    tailwindcss(),
    {
      name: "csp",
      apply: "build",
      transformIndexHtml: () => [{
        tag: "meta",
        attrs: {
          "http-equiv": "Content-Security-Policy",
          content: "default-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self' data:; frame-src https://www.google.com https://maps.google.com; object-src 'none'; base-uri 'self'; form-action 'self'",
        },
        injectTo: "head-prepend",
      }],
    },
  ],
  server: { port: 5181 },
  build: { rolldownOptions: { input: ["index.html", "services/index.html", "doctors/index.html", "contact/index.html", "get-a-website/index.html", "404.html"] } },
}));
