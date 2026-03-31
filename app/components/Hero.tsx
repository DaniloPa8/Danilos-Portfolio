"use client";

import styles from "@/app/styles/Hero.module.css";
import shared from "@/app/styles/shared.module.css";
import EmailIcon from "@/app/icons/EmailIcon";
import LinkedInIcon from "@/app/icons/LinkedInIcon";
import GitHubIcon from "@/app/icons/GitHubIcon";

import { useEffect, useRef } from "react";

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const blobRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const hero = heroRef.current;
    const blob = blobRef.current;
    if (!hero || !blob) return;

    let rafId: number;
    let last = 0;

    const animate = (ts: number) => {
      if (ts - last < 50) {
        rafId = requestAnimationFrame(animate);
        return;
      }
      last = ts;

      const t = ts / 1000;
      const w = hero.offsetWidth;
      const h = hero.offsetHeight;

      const x =
        w * 0.5 + Math.sin(t * 0.18) * w * 0.25 + Math.sin(t * 0.07) * w * 0.1;
      const y =
        h * 0.5 + Math.cos(t * 0.13) * h * 0.2 + Math.cos(t * 0.09) * h * 0.08;

      blob.style.left = `${x - 300}px`;
      blob.style.top = `${y - 300}px`;
      blob.style.right = "unset";
      blob.style.transform = "none";

      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <section id="hero" ref={heroRef} className={styles.hero}>
      <div className={shared.container}>
        <div ref={blobRef} className={styles.blob} />
        <div className={styles.gridBg} />
        <div className={styles.content}>
          <div className={styles.topTitle}>
            Full-Stack Developer · Novi Sad, Serbia
          </div>
          <h1 className={styles.name}>
            Danilo<span>Pavićević</span>
          </h1>
          <p className={styles.subtitle}>Engineer of Information Technology</p>
          <p className={styles.desc}>
            Full-stack developer with 4+ years of professional experience.
            Specialised in building complete web ecosystems — public websites,
            internal web apps, and the backend infrastructure that ties them
            together. Experienced in delivering interconnected suites of
            applications with shared APIs, component libraries, and real-time
            features, comfortable owning projects end to end from architecture
            to deployment. Hands-on across React, Next.js, Node.js, TypeScript,
            GraphQL, and multi-database and CI/CD environments, with a strong
            focus on code that holds up in production.
          </p>
          <div className={styles.contactLinks}>
            <a
              className={styles.contactLink}
              href="mailto:pavicevic.danilo103@gmail.com"
            >
              <EmailIcon />
              pavicevic.danilo103@gmail.com
            </a>
            <a
              className={styles.contactLink}
              href="https://linkedin.com/in/danilo-pavicevic-8a3a2215b"
              target="_blank"
              rel="noreferrer"
            >
              <LinkedInIcon />
              LinkedIn
            </a>
            <a
              className={styles.contactLink}
              href="https://github.com/DaniloPa8"
              target="_blank"
              rel="noreferrer"
            >
              <GitHubIcon />
              github.com/DaniloPa8
            </a>
          </div>
          <div className={styles.stats}>
            <div>
              <div className={styles.statNumber}>
                20<sup>+</sup>
              </div>
              <div className={styles.statLabel}>Applications deployed</div>
            </div>
            <div>
              <div className={styles.statNumber}>
                4<sup>+</sup>
              </div>
              <div className={styles.statLabel}>Years Experience</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
