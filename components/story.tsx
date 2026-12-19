"use client";

import Image from "next/image";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Reveal from "@/components/reveal";
import { Magnet } from "@/components/reactbits";
import styles from "./story.module.css";

gsap.registerPlugin(ScrollTrigger);

export default function Story({
  treatsHref = "#treats",
  tone = "coral",
}: {
  treatsHref?: string;
  tone?: "coral" | "sky" | "sage";
}) {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = sectionRef.current;
      if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
      }

      gsap.to(".story-secondary-float", {
        y: -36,
        rotation: -2,
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to(".story-sticker-float", {
        y: -22,
        rotation: 10,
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
    <section ref={sectionRef} className={`${styles.section} ${styles[tone]}`} id="story">
      <div className={`${styles.inner} section-wrap`}>
        <div className={styles.mediaCollage}>
          <div className={styles.mainPhoto} data-cursor="STORY">
            <Image
              src="/assets/images/story-kitchen-dog.png"
              alt="Dog sitting happily in a sunlit kitchen next to a yellow ceramic bowl"
              width={1200}
              height={900}
              sizes="(max-width: 860px) 92vw, 560px"
              className={styles.photoImg}
            />
          </div>
          <div className={`${styles.secondaryPhoto} story-secondary-float`}>
            <Image
              src="/assets/images/community-milo-beagle.png"
              alt="Dog leaning into a yellow bowl at treat time"
              width={600}
              height={750}
              sizes="220px"
              className={styles.photoImg}
            />
          </div>
          <span className={`${styles.sticker} story-sticker-float`} aria-hidden="true">
            real kitchen
            <br />
            moments ✳
          </span>
        </div>

        <Reveal className={styles.copy}>
          <span className="eyebrow">A little FetchBox feeling</span>
          <h2 className="display-heading">
            For the love
            <br />
            <span>in the little things.</span>
          </h2>
          <p>
            The happy hello at the door. The favourite walking route. That
            familiar look that says, “is it treat time?” FetchBox is here for
            those everyday moments you share.
          </p>
          <blockquote className={styles.tamilQuote}>
            <p className={styles.tamil} lang="ta">
              Anbu kaatta vaartha venam… oru treat podhum!
            </p>
            <span className={styles.quoteCaption}>
              A little treat, a lot of love.
            </span>
          </blockquote>
          <Magnet padding={28} magnetStrength={1.4} maxOffset={8}>
            <a className={styles.link} href={treatsHref} data-cursor="TREATS">
              Find their little favourite <span aria-hidden="true">↗</span>
            </a>
          </Magnet>
        </Reveal>
      </div>
    </section>
  );
}
