"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import styles from "./preloader.module.css";

export default function Preloader() {
  const [phase, setPhase] = useState<"showing" | "exiting" | "done">("showing");
  const finishedRef = useRef(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      finishedRef.current = true;
      setPhase("done");
      return;
    }

    if (finishedRef.current) {
      setPhase("done");
      return;
    }

    let cancelled = false;
    let exitTimer = 0;
    let doneTimer = 0;

    const startExit = () => {
      if (cancelled || finishedRef.current) return;
      setPhase("exiting");
      doneTimer = window.setTimeout(() => {
        if (cancelled) return;
        finishedRef.current = true;
        setPhase("done");
      }, 360);
    };

    const minDelay = new Promise<void>((resolve) => {
      window.setTimeout(resolve, 560);
    });

    const fontsReady =
      document.fonts?.ready?.catch(() => undefined) ?? Promise.resolve();

    // Never wait longer than 1050ms even if fonts/network are slow
    const hardCap = new Promise<void>((resolve) => {
      exitTimer = window.setTimeout(resolve, 1050);
    });

    Promise.race([Promise.all([minDelay, fontsReady]), hardCap]).then(startExit);

    return () => {
      cancelled = true;
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
    };
  }, []);

  if (phase === "done") return null;

  return (
    <div
      className={`${styles.overlay} ${phase === "exiting" ? styles.exiting : ""}`}
      role="status"
      aria-label="Loading FetchBox"
    >
      <div className={styles.inner}>
        <div className={styles.logoWrap}>
          <Image
            src="/assets/logo/fetchbox-logo.png"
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
