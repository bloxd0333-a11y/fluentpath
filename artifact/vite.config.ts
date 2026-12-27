import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath } from "node:url";
import { readFileSync } from "node:fs";

const r = (p: string) => fileURLToPath(new URL(p, import.meta.url));

// Single-page build of FluentPath.
//   npm run build:artifact -> dist-artifact/, published as the claude.ai artifact.
//   npm run build:web      -> dist-web/, the same app as a static website that installs
//                             to a phone home screen (manifest + service worker) and can be
//                             hosted anywhere (Vercel, Netlify, GitHub Pages, Cloudflare Pages).
const MANIFEST = {
  name: "FluentPath",
  short_name: "FluentPath",
  description: "한국어로 깊이 있게 배우는 게임형 영어 학습 앱",
  id: "./",
  start_url: "./",
  scope: "./",
  display: "standalone",
  orientation: "portrait",
  categories: ["education"],
  background_color: "#ffffff",
  theme_color: "#38a8f5",
  lang: "ko",
  icons: [
    { src: "icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
    { src: "icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
    { src: "icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    { src: "icon.svg", sizes: "any", type: "image/svg+xml", purpose: "any" },
  ],
};

const PWA_HEAD = `
    <link rel="manifest" href="./manifest.webmanifest" />
    <link rel="apple-touch-icon" href="./apple-touch-icon.png" />
    <meta name="theme-color" content="#38a8f5" />
    <meta name="apple-mobile-web-app-capable" content="yes" />
    <meta name="mobile-web-app-capable" content="yes" />
    <meta name="apple-mobile-web-app-title" content="FluentPath" />`;

const PWA_FILES = ["sw.js", "icon-192.png", "icon-512.png", "icon-maskable-512.png", "apple-touch-icon.png"];

export default defineConfig(({ mode }) => {
  const web = mode === "web";
  // Accounts work on the website only: the claude.ai artifact cannot reach other servers.
  const env: Record<string, string> = web ? loadEnv("production", r(".."), "NEXT_PUBLIC_") : {};
  return {
  root: r("."),
  base: "./",
  plugins: [
    react(),
    tailwindcss(),
    // The app refers to its logo at the site root; in the artifact it sits beside index.html.
    { name: "relative-icon", transform: (code, id) => (id.includes("/src/") && code.includes('"/icon.svg"') ? code.replaceAll('"/icon.svg"', '"./icon.svg"') : null) },
    web && {
      name: "pwa",
      transformIndexHtml: (html) => html.replace("</head>", `${PWA_HEAD}\n  </head>`),
      generateBundle() {
        this.emitFile({ type: "asset", fileName: "manifest.webmanifest", source: JSON.stringify(MANIFEST, null, 2) });
        for (const f of PWA_FILES) this.emitFile({ type: "asset", fileName: f, source: readFileSync(r(`../public/${f}`)) });
      },
    },
  ],
  resolve: {
    alias: [
      { find: "next/link", replacement: r("./shims/link.tsx") },
      { find: "next/navigation", replacement: r("./shims/navigation.ts") },
      { find: "next/font/google", replacement: r("./shims/font.ts") },
      { find: /^@\//, replacement: r("../src/") + "/" },
    ],
  },
  define: {
    // The website carries its recordings beside index.html; the claude.ai artifact can't load them.
    "process.env.NEXT_PUBLIC_AUDIO_BASE": JSON.stringify(web ? "./audio/" : ""),
    "process.env.NEXT_PUBLIC_SUPABASE_URL": JSON.stringify(env.NEXT_PUBLIC_SUPABASE_URL ?? ""),
    "process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY": JSON.stringify(env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? ""),
    "process.env": "{}", __FP_WEB__: JSON.stringify(web) },
  build: { outDir: r(web ? "../dist-web" : "../dist-artifact"), emptyOutDir: true, assetsInlineLimit: 0, chunkSizeWarningLimit: 4000 },
  };
});
