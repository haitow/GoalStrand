"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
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
  const openTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [displayTheater, setDisplayTheater] = useState(isTheaterOpen);
  const [theaterActive, setTheaterActive] = useState(isTheaterOpen);

  useEffect(() => {
    if (openTimerRef.current) {
      clearTimeout(openTimerRef.current);
      openTimerRef.current = null;
    }

    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }

    if (reduceMotion) {
      setDisplayTheater(isTheaterOpen);
      setTheaterActive(isTheaterOpen);
      return;
    }

    if (isTheaterOpen) {
      setDisplayTheater(true);
      openTimerRef.current = setTimeout(() => {
        setTheaterActive(true);
      }, 50);
      return;
    }

    setTheaterActive(false);

    if (displayTheater) {
      closeTimerRef.current = setTimeout(() => {
        setDisplayTheater(false);
      }, 300);
    }
  }, [displayTheater, isTheaterOpen, reduceMotion]);

  useEffect(() => {
    return () => {
      if (openTimerRef.current) {
        clearTimeout(openTimerRef.current);
      }

      if (closeTimerRef.current) {
        clearTimeout(closeTimerRef.current);
      }
    };
  }, []);

  const contentAnimate = reduceMotion
    ? { opacity: theaterActive ? 0 : 1 }
    : theaterActive
      ? {
          opacity: 0,
          y: 15,
          scale: 0.96,
          pointerEvents: "none" as const
        }
      : {
          opacity: 1,
          y: 0,
          scale: 1,
          pointerEvents: "auto" as const
        };
  const contentTransition = reduceMotion
    ? { duration: 0.16 }
    : {
        duration: 0.4,
        ease: [0.25, 1, 0.5, 1] as const
      };
  const theaterAnimate = reduceMotion
    ? { opacity: theaterActive ? 1 : 0 }
    : theaterActive
      ? {
          opacity: 1,
          y: 0,
          scale: 1,
          pointerEvents: "auto" as const
        }
      : {
          opacity: 0,
          y: -10,
          scale: 1.03,
          pointerEvents: "none" as const
        };
  const theaterTransition = reduceMotion
    ? { duration: 0.16 }
    : {
        duration: 0.4,
        ease: [0.25, 1, 0.5, 1] as const
      };

  return (
    <div className={styles.stageRoot}>
      <motion.div
        className={styles.contentLayer}
        initial={false}
        animate={contentAnimate}
        transition={contentTransition}
      >
        {children}
      </motion.div>

      {displayTheater && theater ? (
        <motion.div
          className={styles.theaterLayer}
          initial={false}
          animate={theaterAnimate}
          transition={theaterTransition}
        >
          {theater}
        </motion.div>
      ) : null}
    </div>
  );
}
