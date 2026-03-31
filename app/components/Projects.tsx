import styles from "@/app/styles/Projects.module.css";
import shared from "@/app/styles/shared.module.css";

import { UNIT_ECOSYSTEM, PROJECTS } from "@/app/data/projects";

export default function Projects() {
  return (
    <section id="projects" className={styles.section}>
      <div className={shared.container}>
        <div className={`${styles.header} ${shared.fadeUp}`}>
          <span className={styles.sectionNumber}>01</span>
          <h2 className={styles.sectionTitle}>Selected Projects</h2>
        </div>

        <div className={styles.grid}>
          {/* UNIT ECOSYSTEM — FEATURED */}
          <div className={`${styles.card} ${styles.featured} ${shared.fadeUp}`}>
            <div className={styles.left}>
              <div className={styles.cardMeta}>
                <span className={styles.type}>{UNIT_ECOSYSTEM.type}</span>
                <span className={styles.number}>{UNIT_ECOSYSTEM.number}</span>
              </div>
              <h3 className={styles.title}>{UNIT_ECOSYSTEM.title}</h3>
              <p className={styles.description}>{UNIT_ECOSYSTEM.description}</p>
              <div className={styles.tags}>
                {UNIT_ECOSYSTEM.tags.map((tag) => (
                  <span
                    key={tag.name}
                    className={
                      tag.highlight
                        ? `${shared.tag} ${shared.highlight}`
                        : shared.tag
                    }
                  >
                    {tag.name}
                  </span>
                ))}
              </div>
            </div>
            <div className={styles.right}>
              <div className={styles.featureLabel}>
                16+ Applications including
              </div>
              <div className={styles.appList}>
                {UNIT_ECOSYSTEM.apps!.map((app) => (
                  <div key={app} className={styles.appItem}>
                    {app}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* REGULAR PROJECT CARDS */}
          {PROJECTS.map((project) => (
            <div key={project.id} className={`${styles.card} ${shared.fadeUp}`}>
              <div className={styles.cardMeta}>
                <span className={styles.type}>{project.type}</span>
                <span className={styles.number}>{project.number}</span>
              </div>
              <h3 className={styles.title}>{project.title}</h3>
              <p className={styles.description}>{project.description}</p>
              <div className={styles.tags}>
                {project.tags.map((tag) => (
                  <span
                    key={tag.name}
                    className={
                      tag.highlight
                        ? `${shared.tag} ${shared.highlight}`
                        : shared.tag
                    }
                  >
                    {tag.name}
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
