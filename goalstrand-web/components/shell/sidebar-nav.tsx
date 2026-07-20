"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./sidebar-nav.module.css";

const navItems = [
  { href: "/today", label: "今日执行" },
  { href: "/goals", label: "蓝图" },
  { href: "/history", label: "足迹" }
];

export function SidebarNav() {
  const pathname = usePathname();

  return (
    <aside className={styles.sidebar}>
      <Link href="/today" className={styles.brand}>
        GoalStrand
      </Link>

      <nav className={styles.menuList} aria-label="GoalStrand 主导航">
        {navItems.map((item) => {
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={isActive ? styles.menuItemActive : styles.menuItem}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
