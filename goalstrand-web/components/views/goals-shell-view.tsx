"use client";

import { startTransition, useEffect, useState } from "react";
import { InteractiveCard } from "@/components/modules/interactive-card";
import { ScaffoldButton } from "@/components/modules/scaffold-button";
import { TheaterCanvas } from "@/components/theater/theater-canvas";
import { ViewStage } from "@/components/views/view-stage";
import pageStyles from "@/components/views/view-primitives.module.css";
import { goalBlueprints, scaffoldActions, theaterSceneMap } from "@/lib/mock-data";

type GoalsShellViewProps = {
  isActive: boolean;
};

export function GoalsShellView({ isActive }: GoalsShellViewProps) {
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
          <h1 className={pageStyles.profileName}>蓝图架构</h1>
          <p className={pageStyles.pageSubtitle}>规划并构建你的个人长期演进树。</p>
        </header>

        <section className={pageStyles.sectionBlock}>
          <div className={pageStyles.listWrapper}>
            {goalBlueprints.map((goal) => (
              <InteractiveCard
                key={goal.id}
                title={goal.title}
                description={goal.description}
                onClick={() => openScene(goal.theaterSceneId)}
              />
            ))}
          </div>

          <div className={pageStyles.scaffoldZone}>
            {scaffoldActions.map((action) => (
              <ScaffoldButton
                key={action.id}
                label={action.label}
                description={action.description}
              />
            ))}
          </div>
        </section>
      </div>
    </ViewStage>
  );
}
