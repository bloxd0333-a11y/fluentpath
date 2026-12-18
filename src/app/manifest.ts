import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "FluentPath",
    short_name: "FluentPath",
    description: "한국어로 깊이 있게 배우는 게임형 영어 학습 앱",
    id: "/",
    start_url: "/",
    scope: "/",
    orientation: "portrait",
    categories: ["education"],
    display: "standalone",
    background_color: "#f4f9ff",
    theme_color: "#2f9ced",
    lang: "ko",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml", purpose: "any" },
      { src: "/icon-maskable.svg", sizes: "any", type: "image/svg+xml", purpose: "maskable" },
    ],
  };
}
