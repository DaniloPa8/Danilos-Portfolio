import styles from "@/app/styles/Education.module.css";
import shared from "@/app/styles/shared.module.css";

export default function Education() {
  return (
    <section id="education" className={styles.section}>
      <div className={shared.container}>
        <div className={`${styles.header} ${shared.fadeUp}`}>
          <span className={styles.sectionNum}>03</span>
          <h2 className={styles.sectionTitle}>Experience &amp; Education</h2>
        </div>

        <div className={`${styles.grid} ${shared.fadeUp}`}>
          <div className={styles.block}>
            <div className={styles.blockTitle}>Work Experience</div>
            <div className={styles.item}>
              <div className={styles.role}>Web Developer</div>
              <div className={styles.org}>Univerexport · Novi Sad, Serbia</div>
              <div className={styles.period}>Dec 2022 — Present</div>
              <div className={styles.desc}>
                One of the largest wholesale and retail companies in Serbia.
                Full-stack developer building and maintaining 20+ internal and
                public-facing web applications across Next.js, React, Node.js,
                GraphQL, Oracle, and MySQL. Maintained Jenkins CI/CD pipelines
                and production server infrastructure in cooperation with Dev Ops
                team.
              </div>
            </div>
          </div>

          <div className={styles.block}>
            <div className={styles.blockTitle}>Education</div>
            <div className={styles.item}>
              <div className={styles.role}>B.Sc. Information Technologies</div>
              <div className={styles.org}>
                University &quot;Singidunum&quot; Novi Sad
              </div>
              <div className={styles.period}>
                Sep 2017 — Sep 2021 · Novi Sad
              </div>
              <div className={styles.desc}>
                Web Development, Databases (MySQL), Web Platforms, Computer
                Networks, Project Management, Distributed Computing, Python
                Programming, Information Systems Security.
              </div>
            </div>
            <div className={styles.item}>
              <div className={styles.role}>High School Diploma</div>
              <div className={styles.org}>
                Gimnazija &apos;Nikola Tesla&apos;
              </div>
              <div className={styles.period}>Sep 2013 — Jul 2017 · Apatin</div>
              <div className={styles.desc}>
                General science and mathematics programme.
              </div>
            </div>
          </div>
        </div>

        <div className={`${styles.grid} ${shared.fadeUp}`}>
          <div className={styles.block}>
            <div className={styles.blockTitle}>Languages</div>
            <div className={styles.item}>
              <div className={styles.role}>English</div>
              <div className={styles.desc}>Fluent</div>
            </div>
            <div className={styles.item}>
              <div className={styles.role}>Serbian</div>
              <div className={styles.desc}>Native</div>
            </div>
          </div>

          <div className={styles.block}>
            <div className={styles.blockTitle}>Interests</div>
            <div className={styles.item}>
              <div className={styles.desc}>Python</div>
            </div>
            <div className={styles.item}>
              <div className={styles.desc}>Web3 / Solidity</div>
            </div>
            <div className={styles.item}>
              <div className={styles.desc}>Mobile Development</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
