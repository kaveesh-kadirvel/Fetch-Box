"use client";

import Image from "next/image";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import styles from "./horizontal-story.module.css";

gsap.registerPlugin(ScrollTrigger);

export default function HorizontalStory() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = sectionRef.current;
      if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
      }

      const mm = gsap.matchMedia();
      mm.add("(min-width: 900px)", () => {
        const track = el.querySelector<HTMLElement>(".horiz-track");
        const cardLeft = el.querySelector<HTMLElement>(".horiz-card-left");
        const cardRight = el.querySelector<HTMLElement>(".horiz-card-right");
        const stickerOne = el.querySelector<HTMLElement>(".horiz-sticker-one");
        const stickerTwo = el.querySelector<HTMLElement>(".horiz-sticker-two");

        if (!track) return;

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: el,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.75,
            invalidateOnRefresh: true,
          },
        });

        tl.fromTo(track, { xPercent: 4 }, { xPercent: -36, ease: "none" }, 0);

        if (cardLeft) {
          tl.to(cardLeft, { y: -32, rotation: -5, ease: "none" }, 0);
        }
        if (cardRight) {
          tl.to(cardRight, { y: 28, rotation: 5, ease: "none" }, 0);
        }
        if (stickerOne) {
          tl.to(stickerOne, { x: 38, y: -22, rotation: 16, ease: "none" }, 0);
        }
        if (stickerTwo) {
          tl.to(stickerTwo, { x: -32, y: 20, rotation: -12, ease: "none" }, 0);
        }
      });

      return () => mm.revert();
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      className={styles.section}
      aria-label="FetchBox horizontal story"
    >
      <div className={`${styles.topMeta} section-wrap`}>
        <span className="eyebrow">The FetchBox rhythm</span>
        <span className={styles.tamilMeta} lang="ta">
          Anbu kaatta vaartha venam… oru treat podhum!
        </span>
      </div>

      <div className={styles.stage}>
        <div className={`${styles.photoCard} ${styles.cardLeft} horiz-card-left`}>
          <Image
            src="/assets/images/story-kitchen-dog.png"
            alt="Dog sitting beside a sunlit kitchen table"
            width={520}
            height={420}
            sizes="260px"
            className={styles.cardImg}
          />
          <span>01 · Freshly cooked</span>
        </div>

        <div className={`${styles.photoCard} ${styles.cardRight} horiz-card-right`}>
          <Image
            src="/assets/images/community-milo-beagle.png"
            alt="Dog enjoying treats from a bright yellow bowl"
            width={520}
            height={420}
            sizes="260px"
            className={styles.cardImg}
          />
          <span>02 · Dehydrated</span>
        </div>

        <span className={`${styles.sticker} ${styles.stickerOne} horiz-sticker-one`} aria-hidden="true">
          woof!
        </span>
        <span className={`${styles.sticker} ${styles.stickerTwo} horiz-sticker-two`} aria-hidden="true">
          no added
          <br />
          preservatives
        </span>

        <div className={styles.trackWrap}>
          <div className={`${styles.track} horiz-track`}>
            <span>A LITTLE TREAT</span>
            <i>✳</i>
            <span className={styles.outline}>A LOT OF LOVE</span>
            <i>✳</i>
            <span>CHICKEN STRIPS</span>
            <i>✳</i>
            <span className={styles.outline}>CHICKEN CUBES</span>
            <i>✳</i>
          </div>
        </div>
      </div>

      <div className={`${styles.bottomMeta} section-wrap`}>
        <span>Chicken Strips · Chicken Cubes</span>
        <span>Freshly cooked · Dehydrated · No added preservatives</span>
      </div>
    </section>
  );
}
