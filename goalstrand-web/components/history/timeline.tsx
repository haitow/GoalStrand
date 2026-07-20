import type { TimelineEntry } from "@/lib/types";
import styles from "./history-section.module.css";

type TimelineProps = {
  entries: TimelineEntry[];
};

export function Timeline({ entries }: TimelineProps) {
  return (
    <div className={styles.timeline}>
      {entries.map((entry) => (
        <article key={entry.id} className={styles.timelineItem}>
          <div className={styles.timelineDate}>{entry.date}</div>
          <div className={styles.timelineBody}>
            <h3 className={styles.timelineTitle}>{entry.title}</h3>
            <p className={styles.timelineDescription}>{entry.description}</p>
          </div>
        </article>
      ))}
    </div>
  );
}
