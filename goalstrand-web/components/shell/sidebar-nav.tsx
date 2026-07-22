"use client";

import styles from "./sidebar-nav.module.css";

const navItems = [
  { href: "/today", label: "今日执行" },
  { href: "/goals", label: "蓝图" },
  { href: "/history", label: "足迹" }
];

type SidebarNavProps = {
  activeHref: string;
  onSelect: (href: string) => void;
};

export function SidebarNav({ activeHref, onSelect }: SidebarNavProps) {
  return (
    <aside className={styles.sidebar}>
      <button
        type="button"
        className={styles.brand}
        onClick={() => onSelect("/today")}
      >
        GoalStrand
      </button>

      <nav className={styles.menuList} aria-label="GoalStrand 主导航">
        {navItems.map((item) => {
          const isActive = activeHref === item.href;

          return (
            <button
              type="button"
              key={item.href}
              className={isActive ? styles.menuItemActive : styles.menuItem}
              onClick={() => onSelect(item.href)}
            >
              {item.label}
            </button>
          );
        })}
      </nav>
    </aside>
  );
}
