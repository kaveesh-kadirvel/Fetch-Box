"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import styles from "./preloader.module.css";

const SESSION_KEY = "fetchbox-initial-loaded";

export default function Preloader() {
  const [phase, setPhase] = useState<"idle" | "showing" | "exiting" | "done">("idle");

  useEffect(() => {
    if (typeof window === "undefined") return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const alreadyLoaded = window.sessionStorage.getItem(SESSION_KEY) === "1";

    if (reduced || alreadyLoaded) {
      setPhase("done");
      return;
    }

    setPhase("showing");
    const exitTimer = window.setTimeout(() => setPhase("exiting"), 680);
    const doneTimer = window.setTimeout(() => {
      window.sessionStorage.setItem(SESSION_KEY, "1");
      setPhase("done");
    }, 1080);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
    };
  }, []);

  if (phase === "idle" || phase === "done") return null;

  return (
    <div
      className={`${styles.overlay} ${phase === "exiting" ? styles.exiting : ""}`}
      role="status"
      aria-label="Loading FetchBox"
    >
      <div className={styles.inner}>
        <div className={styles.logoWrap}>
          <Image
            src="/assets/logo/fetchbox-logo.jpg"
            alt="FetchBox"
            width={180}
            height={120}
            priority
            className={styles.logo}
          />
        </div>
        <div className={styles.pawRow} aria-hidden="true">
          <svg className={styles.paw} viewBox="0 0 64 64" fill="currentColor">
            <ellipse cx="32" cy="40" rx="13" ry="11" />
            <circle cx="17" cy="24" r="5" />
            <circle cx="27" cy="17" r="5" />
            <circle cx="39" cy="17" r="5" />
            <circle cx="48" cy="24" r="5" />
          </svg>
          <span className={styles.tagline}>A little treat, a lot of love.</span>
        </div>
        <div className={styles.track} aria-hidden="true">
          <div className={styles.bar} />
        </div>
      </div>
    </div>
  );
}
