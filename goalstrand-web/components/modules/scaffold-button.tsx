import styles from "./scaffold-button.module.css";

type ScaffoldButtonProps = {
  label: string;
  description: string;
};

export function ScaffoldButton({
  label,
  description
}: ScaffoldButtonProps) {
  return (
    <button type="button" className={styles.button} title={description}>
      {label}
    </button>
  );
}
