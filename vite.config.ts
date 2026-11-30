import { defineConfig } from "vite";
import path from "path";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  // Served from GitHub Pages at /sorav2rf/ (no custom domain yet).
  // When a domain is attached in Pages settings: switch to "/" and add public/CNAME in the same commit.
  base: "/sorav2rf/",
  plugins: [react(), tailwindcss()],
  resolve: { alias: { "@": path.resolve(__dirname, "./src") } },
});
