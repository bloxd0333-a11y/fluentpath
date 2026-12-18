import type { Metadata, Viewport } from "next";
import { Nunito, Noto_Sans_KR } from "next/font/google";
import "./globals.css";
import { ProgressProvider } from "@/lib/store";
import { AppShell } from "@/components/AppShell";
import { PwaRegister } from "@/components/PwaRegister";

const nunito = Nunito({ subsets: ["latin"], variable: "--font-nunito", weight: ["400", "600", "700", "800", "900"] });
const notoKr = Noto_Sans_KR({ subsets: ["latin"], variable: "--font-noto-kr", weight: ["400", "500", "700", "900"], preload: false });

export const metadata: Metadata = {
  title: "FluentPath — 한국어로 깊이 있게 배우는 영어",
  description: "문법·어휘·발음을 한국어로 자세히 설명하고, 게임처럼 꾸준히 학습하는 영어 학습 앱",
  applicationName: "FluentPath",
  appleWebApp: { capable: true, title: "FluentPath", statusBarStyle: "default" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f4f9ff" },
    { media: "(prefers-color-scheme: dark)", color: "#071526" },
  ],
  width: "device-width",
  initialScale: 1,
};

// Apply the saved theme before first paint to avoid a flash.
const themeScript = `try{var s=JSON.parse(localStorage.getItem('fluentpath:progress:v1')||'{}');var t=(s.profile&&s.profile.theme)||'system';if(t==='dark'||(t==='system'&&matchMedia('(prefers-color-scheme: dark)').matches))document.documentElement.classList.add('dark')}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" className={`${nunito.variable} ${notoKr.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="font-sans antialiased">
        <PwaRegister />
        <ProgressProvider>
          <AppShell>{children}</AppShell>
        </ProgressProvider>
      </body>
    </html>
  );
}
