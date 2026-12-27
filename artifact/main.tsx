import { StrictMode, type ComponentType } from "react";
import { createRoot } from "react-dom/client";
import "./app.css";
import { ProgressProvider } from "@/lib/store";
import { AppShell } from "@/components/AppShell";
import { hashToPath, useHash } from "./router";
import Home from "@/app/page";
import Courses from "@/app/courses/page";
import CoursePage from "@/app/courses/[id]/page";
import Practice from "@/app/practice/page";
import Profile from "@/app/profile/page";
import Shop from "@/app/shop/page";
import Leaderboard from "@/app/leaderboard/page";
import Notebook from "@/app/notebook/page";
import Pronunciation from "@/app/pronunciation/page";
import Tutor from "@/app/tutor/page";
import Placement from "@/app/placement/page";
import Login from "@/app/login/page";
import LessonPage from "@/app/lesson/[id]/page";
import SessionPage from "@/app/session/[kind]/page";

const PAGES: Record<string, ComponentType> = {
  "/": Home,
  "/courses": Courses,
  "/practice": Practice,
  "/profile": Profile,
  "/shop": Shop,
  "/leaderboard": Leaderboard,
  "/notebook": Notebook,
  "/pronunciation": Pronunciation,
  "/tutor": Tutor,
  "/login": Login,
  "/placement": Placement,
};

function Routes() {
  const path = hashToPath(useHash());
  if (path.startsWith("/lesson/")) return <LessonPage key={path} />;
  if (path.startsWith("/courses/")) return <CoursePage key={path} />;
  if (path.startsWith("/session/")) return <SessionPage key={path} />;
  const Page = PAGES[path] ?? Home;
  return <Page key={path} />;
}

declare const __FP_WEB__: boolean;
if (__FP_WEB__ && "serviceWorker" in navigator) {
  navigator.serviceWorker.register("./sw.js").catch(() => {});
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
