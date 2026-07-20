import type { ReactNode } from "react";
import styles from "./app-shell.module.css";
import { RouteStage } from "./route-stage";
import { SidebarNav } from "./sidebar-nav";

type AppShellProps = {
  children: ReactNode;
};

export function AppShell({ children }: AppShellProps) {
  return (
    <div className={styles.shell}>
      <SidebarNav />
      <main className={styles.main}>
        <RouteStage>{children}</RouteStage>
      </main>
    </div>
  );
}
