"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import styles from "./page-transition.module.css";

const routeTones: Record<string, string> = {
  "/": "var(--yellow)",
  "/products": "var(--lavender)",
  "/products/chicken-strips": "var(--sky)",
  "/products/chicken-cubes": "var(--yellow)",
  "/products/whole-quail-treats": "var(--lavender)",
  "/products/quail-portions": "var(--coral)",
  "/story": "var(--coral)",
  "/why-fetchbox": "var(--sky)",
  "/ingredients": "var(--yellow)",
  "/contact": "var(--tangerine)",
  "/cart": "var(--lavender)",
};

export default function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const containerRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const firstRender = useRef(true);

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const el = containerRef.current;
    const bar = barRef.current;

    if (el) {
      gsap.fromTo(
        el,
        { opacity: 0.72, y: 14 },
        {
          opacity: 1,
          y: 0,
          duration: 0.42,
          ease: "power2.out",
          clearProps: "transform,opacity",
        },
      );
    }

    if (bar) {
      gsap.fromTo(
        bar,
        { scaleX: 0, opacity: 1 },
        {
          scaleX: 1,
          opacity: 0,
          duration: 0.55,
          ease: "power3.out",
          clearProps: "transform,opacity",
        },
      );
    }
  }, [pathname]);

  const tone = routeTones[pathname] ?? "var(--coral)";

  return (
    <>
      <div
        ref={barRef}
        className={styles.accentBar}
        style={{ background: tone }}
        aria-hidden="true"
      />
      <div ref={containerRef} className={styles.stage}>
        {children}
      </div>
    </>
  );
}
