import styles from "@/app/styles/Courses.module.css";
import shared from "@/app/styles/shared.module.css";

import { COURSES } from "@/app/data/courses";

export default function Courses() {
  return (
    <section id="courses" className={styles.section}>
      <div className={shared.container}>
        <div className={`${styles.header} ${shared.fadeUp}`}>
          <span className={styles.sectionNumber}>04</span>
          <h2 className={styles.sectionTitle}>Courses &amp; Certificates</h2>
        </div>

        <div className={`${styles.grid} ${shared.fadeUp}`}>
          {COURSES.map((course) => (
            <div key={course.title} className={styles.card}>
              <div className={styles.provider}>{course.provider}</div>
              <div className={styles.title}>{course.title}</div>
              <div className={styles.meta}>{course.meta}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
