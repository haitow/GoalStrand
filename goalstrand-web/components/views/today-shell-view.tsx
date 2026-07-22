"use client";

import { startTransition, useEffect, useState } from "react";
import { InteractiveCard } from "@/components/modules/interactive-card";
import { TheaterCanvas } from "@/components/theater/theater-canvas";
import { ViewStage } from "@/components/views/view-stage";
import pageStyles from "@/components/views/view-primitives.module.css";
import { theaterSceneMap, todayTasks } from "@/lib/mock-data";

type TodayShellViewProps = {
  isActive: boolean;
};

export function TodayShellView({ isActive }: TodayShellViewProps) {
  const [activeSceneId, setActiveSceneId] = useState<string | null>(null);
  const activeScene = activeSceneId ? theaterSceneMap[activeSceneId] : null;

  useEffect(() => {
    if (!isActive && activeSceneId) {
      setActiveSceneId(null);
    }
  }, [activeSceneId, isActive]);

  const openScene = (sceneId: string) => {
    startTransition(() => {
      setActiveSceneId(sceneId);
    });
  };

  const closeScene = () => {
    startTransition(() => {
      setActiveSceneId(null);
    });
  };

  return (
    <ViewStage
      isTheaterOpen={Boolean(activeScene) && isActive}
      theater={
        activeScene ? <TheaterCanvas scene={activeScene} onClose={closeScene} /> : null
      }
    >
      <div className={pageStyles.pageRoot}>
        <header className={pageStyles.pageHeader}>
          <h1 className={pageStyles.profileName}>今日执行</h1>
          <p className={pageStyles.pageSubtitle}>点击日常卡片，沉入大项关联蓝图。</p>
        </header>

        <section className={pageStyles.sectionBlock}>
          <div className={pageStyles.listWrapper}>
            {todayTasks.map((task) => (
              <InteractiveCard
                key={task.id}
                title={task.title}
                description={task.description}
                onClick={() => openScene(task.theaterSceneId)}
              />
            ))}
          </div>
        </section>
      </div>
    </ViewStage>
  );
}
