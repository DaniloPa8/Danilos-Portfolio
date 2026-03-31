"use client";

import styles from "@/app/styles/Nav.module.css";
import Link from "next/link";
import { useState } from "react";
import HamburgerIcon from "@/app/icons/HamburgerIcon";

export default function Nav() {
  const [open, setOpen] = useState(false);

  const close = () => setOpen(false);

  return (
    <nav className={styles.nav}>
      <div className={styles.inner}>
        <div className={styles.logo}>Danilo Pavićević</div>
        <ul className={styles.links}>
          <li>
            <Link href="#about">About</Link>
          </li>
          <li>
            <Link href="#projects">Projects</Link>
          </li>
          <li>
            <Link href="#tech">Stack</Link>
          </li>
          <li>
            <Link href="#education">Education</Link>
          </li>
        </ul>
        <button
          className={styles.burger}
          onClick={() => setOpen((o) => !o)}
          aria-label="Hamburger menu"
          aria-expanded={open}
        >
          <HamburgerIcon open={open} />
        </button>
      </div>
      {open && (
        <div className={styles.dropdown}>
          <Link href="#about" onClick={close}>
            About
          </Link>
          <Link href="#projects" onClick={close}>
            Projects
          </Link>
          <Link href="#tech" onClick={close}>
            Stack
          </Link>
          <Link href="#education" onClick={close}>
            Education
          </Link>
        </div>
      )}
    </nav>
  );
}
