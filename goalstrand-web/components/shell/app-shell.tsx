 "use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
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
  const router = useRouter();
  const routeView = getViewFromPathname(pathname);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [activeView, setActiveView] = useState<ViewId>(routeView);
  const [pendingView, setPendingView] = useState<ViewId | null>(null);

  useEffect(() => {
    if (!pendingView && routeView !== activeView) {
      setActiveView(routeView);
    }
  }, [activeView, pendingView, routeView]);

  useEffect(() => {
    return () => {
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

    setPendingView(nextView);

    timerRef.current = setTimeout(() => {
      setActiveView(nextView);
      setPendingView(null);
      router.push(href, { scroll: false });
    }, 190);
  };

  const highlightedHref = hrefByView[pendingView ?? activeView];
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
