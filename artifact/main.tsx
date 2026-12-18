import { StrictMode, type ComponentType } from "react";
import { createRoot } from "react-dom/client";
import "./app.css";
import { ProgressProvider } from "@/lib/store";
import { AppShell } from "@/components/AppShell";
import { hashToPath, useHash } from "./router";
import Home from "@/app/page";
import Practice from "@/app/practice/page";
import Profile from "@/app/profile/page";
import Shop from "@/app/shop/page";
import Leaderboard from "@/app/leaderboard/page";
import Notebook from "@/app/notebook/page";
import Pronunciation from "@/app/pronunciation/page";
import Tutor from "@/app/tutor/page";
import Login from "@/app/login/page";
import LessonPage from "@/app/lesson/[id]/page";
import SessionPage from "@/app/session/[kind]/page";

const PAGES: Record<string, ComponentType> = {
  "/": Home,
  "/practice": Practice,
  "/profile": Profile,
  "/shop": Shop,
  "/leaderboard": Leaderboard,
  "/notebook": Notebook,
  "/pronunciation": Pronunciation,
  "/tutor": Tutor,
  "/login": Login,
};

function Routes() {
  const path = hashToPath(useHash());
  if (path.startsWith("/lesson/")) return <LessonPage key={path} />;
  if (path.startsWith("/session/")) return <SessionPage key={path} />;
  const Page = PAGES[path] ?? Home;
  return <Page key={path} />;
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ProgressProvider>
      <AppShell>
        <Routes />
      </AppShell>
    </ProgressProvider>
  </StrictMode>,
);
