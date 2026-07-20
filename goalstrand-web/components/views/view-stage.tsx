"use client";

import type { ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import styles from "./view-stage.module.css";

type ViewStageProps = {
  children: ReactNode;
  theater: ReactNode;
  isTheaterOpen: boolean;
};

export function ViewStage({
  children,
  theater,
  isTheaterOpen
}: ViewStageProps) {
  const reduceMotion = useReducedMotion();

  return (
    <div className={styles.stageRoot}>
      <motion.div
        className={styles.contentLayer}
        animate={
          isTheaterOpen
            ? reduceMotion
              ? { opacity: 0 }
              : { opacity: 0, scale: 0.962, y: 18, rotateX: 4 }
            : { opacity: 1, scale: 1, y: 0, rotateX: 0 }
        }
        transition={{
          duration: reduceMotion ? 0.18 : 0.4,
          ease: [0.25, 1, 0.5, 1]
        }}
        style={{ pointerEvents: isTheaterOpen ? "none" : "auto" }}
      >
        {children}
      </motion.div>

      <AnimatePresence initial={false}>
        {isTheaterOpen && theater ? (
          <motion.div
            className={styles.theaterLayer}
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 1.03, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 1.01, y: 8 }}
            transition={{
              duration: reduceMotion ? 0.18 : 0.4,
              ease: [0.25, 1, 0.5, 1]
            }}
          >
            {theater}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
