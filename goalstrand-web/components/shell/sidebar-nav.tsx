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
      <div
        role="button"
        tabIndex={0}
        className={styles.brand}
        onClick={() => onSelect("/today")}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            onSelect("/today");
          }
        }}
      >
        GoalStrand
      </div>

      <nav className={styles.menuList} aria-label="GoalStrand 主导航">
        {navItems.map((item) => {
          const isActive = activeHref === item.href;

          return (
            <div
              role="button"
              tabIndex={0}
              key={item.href}
              className={isActive ? styles.menuItemActive : styles.menuItem}
              onClick={() => onSelect(item.href)}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  onSelect(item.href);
                }
              }}
            >
              {item.label}
            </div>
          );
        })}
      </nav>
    </aside>
  );
}
