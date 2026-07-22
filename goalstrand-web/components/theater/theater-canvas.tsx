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

const sceneContainerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.04,
      delayChildren: 0.03
    }
  }
};

const sceneItemVariants = {
  hidden: {
    opacity: 0,
    y: -12,
    z: 24,
    scale: 1.01,
    filter: "blur(4px)"
  },
  visible: {
    opacity: 1,
    y: 0,
    z: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: {
      duration: 0.42,
      ease: [0.25, 1, 0.5, 1] as const
    }
  }
};

const nodeVariants = {
  hidden: {
    opacity: 0,
    y: 10,
    z: 20,
    scale: 1.01,
    filter: "blur(4px)"
  },
  visible: {
    opacity: 1,
    y: 0,
    z: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: {
      duration: 0.4,
      ease: [0.25, 1, 0.5, 1] as const
    }
  }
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
    <motion.div
      className={styles.percentageScene}
      variants={reduceMotion ? undefined : sceneContainerVariants}
      initial={reduceMotion ? false : "hidden"}
      animate={reduceMotion ? undefined : "visible"}
    >
      <motion.div
        className={styles.theaterHeader}
        variants={reduceMotion ? undefined : sceneItemVariants}
      >
        {scene.title} // 蓝图当前真实刻度
      </motion.div>

      <motion.div
        className={styles.progressBarWrapper}
        variants={reduceMotion ? undefined : sceneItemVariants}
      >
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
                    mass: 0.7,
                    delay: 0.08
                  }
            }
          />
        </div>

        <AnimatedProgressValue value={scene.progressValue} />
      </motion.div>

      <motion.div
        className={styles.progressHint}
        variants={reduceMotion ? undefined : sceneItemVariants}
      >
        {scene.hint}
      </motion.div>
    </motion.div>
  );
}

function MilestoneScene({
  scene
}: {
  scene: MilestoneTheaterScene;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={styles.milestoneScene}
      variants={reduceMotion ? undefined : sceneContainerVariants}
      initial={reduceMotion ? false : "hidden"}
      animate={reduceMotion ? undefined : "visible"}
    >
      <motion.div
        className={styles.theaterHeader}
        variants={reduceMotion ? undefined : sceneItemVariants}
      >
        {scene.title} // 里程碑溯源
      </motion.div>

      <div className={styles.milestoneList}>
        {scene.nodes.map((node, index) => (
          <motion.div
            key={node.id}
            className={styles.milestoneNode}
            variants={reduceMotion ? undefined : nodeVariants}
            custom={index}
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
    </motion.div>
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
