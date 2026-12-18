import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath } from "node:url";

const r = (p: string) => fileURLToPath(new URL(p, import.meta.url));

// Single-page build of FluentPath for publishing as a claude.ai artifact.
export default defineConfig({
  root: r("."),
  base: "./",
  plugins: [
    react(),
    tailwindcss(),
    // The app refers to its logo at the site root; in the artifact it sits beside index.html.
    { name: "relative-icon", transform: (code, id) => (id.includes("/src/") && code.includes('"/icon.svg"') ? code.replaceAll('"/icon.svg"', '"./icon.svg"') : null) },
  ],
  resolve: {
    alias: [
      { find: "next/link", replacement: r("./shims/link.tsx") },
      { find: "next/navigation", replacement: r("./shims/navigation.ts") },
      { find: "next/font/google", replacement: r("./shims/font.ts") },
      { find: /^@\//, replacement: r("../src/") + "/" },
    ],
  },
  define: { "process.env": "{}" },
  build: { outDir: r("../dist-artifact"), emptyOutDir: true, assetsInlineLimit: 0, chunkSizeWarningLimit: 4000 },
});
