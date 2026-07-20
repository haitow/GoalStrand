"use client";

import { useEffect, useRef, useState } from "react";
import { animate, motion, useReducedMotion } from "motion/react";
import type {
  MilestoneTheaterScene,
  PercentageTheaterScene,
  TheaterScene
} from "@/lib/types";
import styles from "./theater-canvas.module.css";

type TheaterCanvasProps = {
  scene: TheaterScene;
  onClose: () => void;
};

type AnimatedProgressValueProps = {
  value: number;
};

function AnimatedProgressValue({
  value
}: AnimatedProgressValueProps) {
  const [displayValue, setDisplayValue] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) {
      setDisplayValue(value);
      return;
    }

    setDisplayValue(0);

    const controls = animate(0, value, {
      duration: 1.05,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => {
        setDisplayValue(Math.round(latest));
      }
    });

    return () => {
      controls.stop();
    };
  }, [reduceMotion, value]);

  return (
    <div className={styles.progressNumber} aria-label={`当前进度 ${displayValue}%`}>
      {displayValue}%
    </div>
  );
}

function PercentageScene({
  scene
}: {
  scene: PercentageTheaterScene;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <div className={styles.percentageScene}>
      <div className={styles.theaterHeader}>{scene.title} // 蓝图当前真实刻度</div>

      <div className={styles.progressBarWrapper}>
        <div className={styles.progressTrack} aria-hidden="true">
          <motion.div
            className={styles.progressFill}
            initial={{ width: 0 }}
            animate={{ width: `${scene.progressValue}%` }}
            transition={
              reduceMotion
                ? { duration: 0 }
                : {
                    type: "spring",
                    stiffness: 110,
                    damping: 18,
                    mass: 0.7
                  }
            }
          />
        </div>

        <AnimatedProgressValue value={scene.progressValue} />
      </div>

      <div className={styles.progressHint}>{scene.hint}</div>
    </div>
  );
}

function MilestoneScene({
  scene
}: {
  scene: MilestoneTheaterScene;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <div className={styles.milestoneScene}>
      <div className={styles.theaterHeader}>{scene.title} // 里程碑溯源</div>

      <div className={styles.milestoneList}>
        {scene.nodes.map((node, index) => (
          <motion.div
            key={node.id}
            className={styles.milestoneNode}
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: reduceMotion ? 0.14 : 0.28,
              delay: reduceMotion ? 0 : index * 0.04,
              ease: [0.25, 1, 0.5, 1]
            }}
          >
            <div
              className={
                node.status === "completed"
                  ? styles.milestoneStatusCompleted
                  : node.status === "current"
                    ? styles.milestoneStatusCurrent
                    : styles.milestoneStatusPending
              }
            />

            <div className={styles.milestoneContent}>
              <h3
                className={
                  node.status === "current"
                    ? styles.milestoneTitleCurrent
                    : styles.milestoneTitle
                }
              >
                {node.title}
              </h3>
              <p className={styles.milestoneDescription}>{node.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export function TheaterCanvas({
  scene,
  onClose
}: TheaterCanvasProps) {
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onCloseRef.current();
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  return (
    <div className={styles.canvas}>
      <button type="button" className={styles.exitButton} onClick={onClose}>
        ← 返回
      </button>

      {scene.variant === "percentage" ? (
        <PercentageScene scene={scene} />
      ) : (
        <MilestoneScene scene={scene} />
      )}
    </div>
  );
}
