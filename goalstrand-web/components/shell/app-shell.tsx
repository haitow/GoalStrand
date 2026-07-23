"use client";

import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { usePathname } from "next/navigation";
import { GoalsShellView } from "@/components/views/goals-shell-view";
import { HistoryShellView } from "@/components/views/history-shell-view";
import { TodayShellView } from "@/components/views/today-shell-view";
import styles from "./app-shell.module.css";
import { SidebarNav } from "./sidebar-nav";

type ViewId = "today" | "goals" | "history";

const hrefByView: Record<ViewId, string> = {
  today: "/today",
  goals: "/goals",
  history: "/history"
};

function getViewFromPathname(pathname: string): ViewId {
  if (pathname.startsWith("/goals")) {
    return "goals";
  }

  if (pathname.startsWith("/history")) {
    return "history";
  }

  return "today";
}

export function AppShell() {
  const pathname = usePathname();
  const initialView = getViewFromPathname(pathname);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [activeView, setActiveView] = useState<ViewId>(initialView);
  const [selectedView, setSelectedView] = useState<ViewId>(initialView);
  const [pendingView, setPendingView] = useState<ViewId | null>(null);

  useEffect(() => {
    const onPopState = () => {
      const nextView = getViewFromPathname(window.location.pathname);

      if (timerRef.current) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }

      setPendingView(null);
      setActiveView(nextView);
      setSelectedView(nextView);
    };

    window.addEventListener("popstate", onPopState);

    return () => {
      window.removeEventListener("popstate", onPopState);

      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleSelect = (href: string) => {
    const nextView = getViewFromPathname(href);

    if (nextView === activeView || nextView === pendingView) {
      return;
    }

    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }

    flushSync(() => {
      setSelectedView(nextView);
    });
    setPendingView(nextView);

    timerRef.current = setTimeout(() => {
      setActiveView(nextView);
      setSelectedView(nextView);
      setPendingView(null);
      window.history.pushState(null, "", href);
    }, 150);
  };

  const highlightedHref = hrefByView[selectedView];
  const todayVisible = activeView === "today" && pendingView === null;
  const goalsVisible = activeView === "goals" && pendingView === null;
  const historyVisible = activeView === "history" && pendingView === null;

  return (
    <div className={styles.shell}>
      <SidebarNav activeHref={highlightedHref} onSelect={handleSelect} />
      <main className={styles.main}>
        <div className={styles.viewport}>
          <section className={todayVisible ? styles.viewFrame : styles.viewFrameSink}>
            <TodayShellView isActive={todayVisible} />
          </section>

          <section className={goalsVisible ? styles.viewFrame : styles.viewFrameSink}>
            <GoalsShellView isActive={goalsVisible} />
          </section>

          <section className={historyVisible ? styles.viewFrame : styles.viewFrameSink}>
            <HistoryShellView />
          </section>
        </div>
      </main>
    </div>
  );
}
