"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Magnet, SplitText } from "@/components/reactbits";
import styles from "./cinematic-band.module.css";

gsap.registerPlugin(ScrollTrigger);

export default function CinematicBand() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = sectionRef.current;
      if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
      }

      gsap.to(".cinematic-photo", {
        y: -34,
        scale: 1.04,
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to(".cinematic-orbit", {
        rotation: 24,
        y: -26,
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      className={styles.section}
      aria-labelledby="cinematic-title"
    >
      <div className={styles.glowOne} aria-hidden="true" />
      <div className={styles.glowTwo} aria-hidden="true" />
      <span className={`${styles.starFloat} cinematic-orbit`} aria-hidden="true">
        ✳
      </span>

      <div className={`${styles.inner} section-wrap`}>
        <div className={styles.copy}>
          <span className={`eyebrow ${styles.eyebrow}`}>Pure &amp; unhurried</span>
          <h2 className="display-heading" id="cinematic-title">
            <SplitText
              text="Freshly cooked."
              tag="span"
              className={styles.whiteLine}
              splitType="words"
              effect="rise"
              trigger="view"
              duration={0.85}
            />
            <br />
            <SplitText
              text="Gently dehydrated."
              tag="span"
              className={styles.yellowLine}
              splitType="words"
              effect="rise"
              trigger="view"
              duration={0.85}
              delay={90}
            />
            <br />
            <SplitText
              text="Nothing artificial."
              tag="span"
              className={styles.coralLine}
              splitType="words"
              effect="rise"
              trigger="view"
              duration={0.85}
              delay={160}
            />
          </h2>
          <p className={styles.lead}>
            Every FetchBox treat starts simple: Chicken Strips and Chicken
            Cubes, freshly cooked and dehydrated, with no added preservatives.
          </p>
          <div className={styles.actions}>
            <Magnet padding={28} magnetStrength={1.5} maxOffset={8}>
              <Link
                href="/ingredients"
                data-cursor="PROCESS"
                className={styles.cta}
              >
                See our preparation <span aria-hidden="true">↗</span>
              </Link>
            </Magnet>
            <span className={styles.tamilNote} lang="ta">
              Anbu kaatta vaartha venam… oru treat podhum!
            </span>
          </div>
        </div>

        <div className={styles.mediaCol}>
          <div className={styles.photoFrame} data-cursor="PURE">
            <Image
              src="/assets/images/community-coco-golden.png"
              alt="Dog sitting calmly in golden-hour grass"
              width={1100}
              height={880}
              sizes="(max-width: 860px) 92vw, 480px"
              className={`${styles.photo} cinematic-photo`}
            />
          </div>
          <div className={styles.badgeFloating}>
            <span>0%</span>
            <small>Added preservatives</small>
          </div>
        </div>
      </div>
    </section>
  );
}
