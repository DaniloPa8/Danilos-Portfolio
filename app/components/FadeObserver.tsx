"use client";

import shared from "@/app/styles/shared.module.css";

import { useEffect } from "react";

export default function FadeObserver() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, i) => {
          if (entry.isIntersecting) {
            setTimeout(
              () => entry.target.classList.add(shared.visible),
              i * 80,
            );
          }
        });
      },
      { threshold: 0.1 },
    );

    document
      .querySelectorAll(`.${shared.fadeUp}`)
      .forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return null;
}
