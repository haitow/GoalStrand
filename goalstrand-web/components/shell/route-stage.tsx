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
  const easing = [0.25, 1, 0.5, 1] as const;
  const initialState = reduceMotion
    ? { opacity: 0, pointerEvents: "none" as const }
    : {
        opacity: 0,
        y: 15,
        scale: 0.96,
        pointerEvents: "none" as const
      };
  const animateState = reduceMotion
    ? {
        opacity: 1,
        pointerEvents: "auto" as const,
        transition: { duration: 0.16 }
      }
    : {
        opacity: 1,
        y: 0,
        scale: 1,
        pointerEvents: "auto" as const,
        transition: {
          duration: 0.4,
          delay: 0.15,
          ease: easing
        }
      };
  const exitState = reduceMotion
    ? {
        opacity: 0,
        pointerEvents: "none" as const,
        transition: { duration: 0.16 }
      }
    : {
        opacity: 0,
        y: 15,
        scale: 0.96,
        pointerEvents: "none" as const,
        transition: {
          duration: 0.4,
          ease: easing
        }
      };

  return (
    <div className={styles.routeViewport}>
      <AnimatePresence mode="sync" initial={false}>
        <motion.div
          key={pathname}
          className={styles.routeStage}
          initial={initialState}
          animate={animateState}
          exit={exitState}
        >
          {children}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
