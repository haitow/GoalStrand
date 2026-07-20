import styles from "./interactive-card.module.css";

type InteractiveCardProps = {
  title: string;
  description: string;
  onClick: () => void;
};

export function InteractiveCard({
  title,
  description,
  onClick
}: InteractiveCardProps) {
  return (
    <button type="button" className={styles.card} onClick={onClick}>
      <span className={styles.title}>{title}</span>
      <span className={styles.description}>{description}</span>
    </button>
  );
}
