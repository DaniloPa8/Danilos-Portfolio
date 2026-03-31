import styles from "@/app/styles/Footer.module.css";
import shared from "@/app/styles/shared.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={shared.container}>
        <div className={styles.inner}>
          <div className={styles.name}>Danilo Pavićević</div>
          <div className={styles.copy}>Full-Stack Developer — Novi Sad, Serbia</div>
        </div>
      </div>
    </footer>
  );
}
