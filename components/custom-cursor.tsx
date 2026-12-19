"use client";

import { useEffect, useRef } from "react";
import styles from "./custom-cursor.module.css";

const INTERACTIVE_SELECTOR =
  "a, button, input, textarea, select, label, [role='button'], [role='tab'], [data-cursor]";

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = cursorRef.current;
    if (
      !el ||
      typeof window === "undefined" ||
      !window.matchMedia("(pointer: fine)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    document.documentElement.classList.add("fb-custom-cursor");

    let lastGlove = false;
    let lastVisible = false;

    const onPointerMove = (event: PointerEvent) => {
      el.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;

      if (!lastVisible) {
        lastVisible = true;
        el.dataset.visible = "true";
      }

      const target = event.target as HTMLElement | null;
      const nextGlove = Boolean(target?.closest(INTERACTIVE_SELECTOR));
      if (nextGlove !== lastGlove) {
        lastGlove = nextGlove;
        el.dataset.glove = nextGlove ? "true" : "false";
      }
    };

    const onPointerDown = () => {
      el.dataset.pressed = "true";
    };

    const onPointerUp = () => {
      el.dataset.pressed = "false";
    };

    const onPointerLeave = () => {
      lastVisible = false;
      lastGlove = false;
      el.dataset.visible = "false";
      el.dataset.glove = "false";
      el.dataset.pressed = "false";
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    document.addEventListener("mouseleave", onPointerLeave);

    return () => {
      document.documentElement.classList.remove("fb-custom-cursor");
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      document.removeEventListener("mouseleave", onPointerLeave);
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      className={styles.cursor}
      data-visible="false"
      data-glove="false"
      data-pressed="false"
      aria-hidden="true"
    >
      <svg
        className={`${styles.svg} ${styles.arrowSvg}`}
        viewBox="0 0 44 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M9.5 7.5L36.5 22L24 25.7L20.3 38L9.5 7.5Z"
          fill="#40271D"
        />
        <path
          d="M7 5L34 19.5L21.5 23.2L17.8 35.5L7 5Z"
          fill="#F5D45B"
          stroke="#40271D"
          strokeWidth="3"
          strokeLinejoin="round"
        />
      </svg>

      <svg
        className={`${styles.svg} ${styles.gloveSvg}`}
        viewBox="0 0 50 50"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M19.5 8.5c-2.2 0-4 1.8-4 4V27l-3.4-3.4c-1.6-1.6-4.1-1.6-5.7 0-1.5 1.5-1.5 4 0 5.6l8.6 9.3c1.8 2 4.3 3 7 3h10.5c5.2 0 9.5-4.3 9.5-9.5v-8.5c0-2-1.6-3.6-3.6-3.6-.8 0-1.6.3-2.2.8-.4-1.8-2-3.2-3.9-3.2-.9 0-1.8.3-2.5.9-.5-1.7-2-2.9-3.8-2.9-1 0-1.9.4-2.5 1v-4c0-2.2-1.8-4-4-4Z"
          fill="#40271D"
        />
        <path
          d="M17 6c-2.2 0-4 1.8-4 4v14.5l-3.4-3.4c-1.6-1.6-4.1-1.6-5.7 0-1.5 1.5-1.5 4 0 5.6l8.6 9.3c1.8 2 4.3 3 7 3h10.5c5.2 0 9.5-4.3 9.5-9.5V21c0-2-1.6-3.6-3.6-3.6-.8 0-1.6.3-2.2.8-.4-1.8-2-3.2-3.9-3.2-.9 0-1.8.3-2.5.9-.5-1.7-2-2.9-3.8-2.9-1 0-1.9.4-2.5 1V10c0-2.2-1.8-4-4-4Z"
          fill="#FFF8E9"
          stroke="#40271D"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <rect
          x="14"
          y="38"
          width="20"
          height="6"
          rx="3"
          fill="#F47F70"
          stroke="#40271D"
          strokeWidth="2.6"
        />
        <path
          d="M21 25v6M26.5 24v7M32 25v5"
          stroke="#40271D"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
