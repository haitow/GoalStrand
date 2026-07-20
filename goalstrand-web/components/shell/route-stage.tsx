"use client";

import type { ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { usePathname } from "next/navigation";
import styles from "./route-stage.module.css";

type RouteStageProps = {
  children: ReactNode;
};

export function RouteStage({ children }: RouteStageProps) {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={pathname}
        className={styles.routeStage}
        initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.992 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.992 }}
        transition={{
          duration: reduceMotion ? 0.16 : 0.34,
          ease: [0.25, 1, 0.5, 1]
        }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
