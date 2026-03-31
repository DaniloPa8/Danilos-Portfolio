import styles from "@/app/styles/TechStack.module.css";
import shared from "@/app/styles/shared.module.css";

import { TECH_CATEGORIES } from "@/app/data/tech";

export default function TechStack() {
  return (
    <section id="tech" className={styles.section}>
      <div className={shared.container}>
        <div className={`${styles.header} ${shared.fadeUp}`}>
          <span className={styles.sectionNumber}>02</span>
          <h2 className={styles.sectionTitle}>Technology Stack</h2>
        </div>

        <div className={`${styles.categories} ${shared.fadeUp}`}>
          {TECH_CATEGORIES.map((category) => (
            <div key={category.label} className={styles.category}>
              <div className={styles.categoryLabel}>{category.label}</div>
              <div className={styles.items}>
                {category.items.map((item) => (
                  <span
                    key={item.name}
                    className={
                      item.highlight
                        ? `${shared.tag} ${shared.highlight}`
                        : shared.tag
                    }
                  >
                    {item.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
