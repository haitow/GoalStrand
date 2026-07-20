import { ContributionWall } from "@/components/history/contribution-wall";
import historyStyles from "@/components/history/history-section.module.css";
import { Timeline } from "@/components/history/timeline";
import pageStyles from "@/components/views/view-primitives.module.css";
import { historyProfile } from "@/lib/mock-data";

export default function HistoryPage() {
  return (
    <div className={pageStyles.pageRoot}>
      <header className={pageStyles.pageHeader}>
        <h1 className={pageStyles.profileName}>{historyProfile.name}</h1>
        <p className={pageStyles.pageMicrocopy}>{historyProfile.tagline}</p>
      </header>

      <section className={pageStyles.sectionBlock}>
        <h2 className={pageStyles.sectionTitle}>获得成就</h2>
        <div className={historyStyles.badgeRow}>
          {historyProfile.badges.map((badge) => (
            <div
              key={badge.id}
              className={badge.unlocked ? historyStyles.badgeCard : historyStyles.badgeCardDormant}
            >
              <span className={historyStyles.badgeIcon}>{badge.icon}</span>
              <span>{badge.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className={pageStyles.sectionBlock}>
        <h2 className={pageStyles.sectionTitle}>活跃轨迹</h2>
        <ContributionWall columns={historyProfile.activityColumns} />
      </section>

      <section className={pageStyles.sectionBlock}>
        <h2 className={pageStyles.sectionTitle}>活动时间轴</h2>
        <Timeline entries={historyProfile.timeline} />
      </section>
    </div>
  );
}
