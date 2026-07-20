import type { ActivityDay } from "@/lib/types";
import styles from "./history-section.module.css";

type ContributionWallProps = {
  columns: ActivityDay[][];
};

function getLevelClass(level: ActivityDay["level"]) {
  switch (level) {
    case 1:
      return styles.level1;
    case 2:
      return styles.level2;
    case 3:
      return styles.level3;
    case 4:
      return styles.level4;
    default:
      return styles.level0;
  }
}

export function ContributionWall({
  columns
}: ContributionWallProps) {
  return (
    <div className={styles.contributionGrid} aria-label="活跃度方块墙">
      {columns.map((column, columnIndex) => (
        <div key={`column-${columnIndex}`} className={styles.gridColumn}>
          {column.map((day) => (
            <div
              key={day.id}
              className={`${styles.gridCell} ${getLevelClass(day.level)}`}
            />
          ))}
        </div>
      ))}
    </div>
  );
}
